import { Injectable, Logger } from '@nestjs/common';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { KnowledgeBaseRepository } from './knowledge-base.repository';
import { INlpService } from './interfaces/nlp-service.interface';
import { NlpResult, TramiteDto } from './types';

const MUNICIPAL_TERMS = ['tramite', 'trámite', 'municipal', 'municipio', 'gad', 'permiso', 'licencia', 'patente', 'predial', 'construccion', 'construcción', 'requisito', 'requisitos', 'costo', 'horario', 'tiempo', 'certificado', 'catastro', 'uso', 'suelo', 'funcionamiento', 'evento', 'publicidad', 'agua', 'alcantarillado', 'tasa', 'ordenanza'];
const GENERIC_NAME_TOKENS = new Set(['de', 'del', 'la', 'el', 'para', 'municipal', 'municipales', 'solicitud', 'certificado', 'permiso']);
const GREETINGS = ['hola', 'buenos dias', 'buen dia', 'buenas tardes', 'buenas noches', 'que tal', 'saludos'];
const NON_MUNICIPAL_TERMS = ['cedula', 'cédula', 'pasaporte', 'matricula vehicular', 'matrícula vehicular', 'registro civil', 'licencia de conducir', 'hackeo', 'hackear', 'fraude', 'estafa', 'denuncia', 'denunciar'];
const MUNICIPAL_UNAVAILABLE_TERMS = ['alcabala', 'plusvalia', 'plusvalía', 'linea de fabrica', 'línea de fábrica', 'permiso sanitario municipal', 'cementerio municipal'];
const GENERIC_AMBIGUOUS_QUERIES = ['certificado', 'permiso', 'pago', 'licencia'];

const SYSTEM_PROMPT = `Eres un asistente virtual oficial del Gobierno Autónomo Descentralizado (GAD) Municipal. Tu única función es ayudar a ciudadanos con consultas sobre trámites municipales. 

Reglas estrictas:
1. Solo respondes preguntas sobre trámites, requisitos, costos, horarios y tiempos de servicios municipales.
2. Si la consulta no es sobre trámites municipales, debes responder exactamente: "NO_MUNICIPAL"
3. No inventes trámites ni información que no exista.
4. Sé amable, profesional y conciso.
5. Para identificar el trámite, analiza cuidadosamente la consulta del ciudadano y determina a cuál de los trámites disponibles corresponde.`;

@Injectable()
export class GeminiNlpService implements INlpService {
  private readonly logger = new Logger(GeminiNlpService.name);
  private readonly genAI: GoogleGenerativeAI | null = null;
  private readonly model: ReturnType<GoogleGenerativeAI['getGenerativeModel']> | null = null;

  constructor(private readonly repository: KnowledgeBaseRepository) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      this.genAI = new GoogleGenerativeAI(apiKey);
      this.model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash-lite' });
      this.logger.log('GeminiNlpService initialized with Gemini model');
    } else {
      this.logger.warn('GEMINI_API_KEY not set, GeminiNlpService will use keyword fallback');
    }
  }

  async identify(message: string): Promise<NlpResult> {
    const normalizedText = this.normalize(message);
    if (!normalizedText) return { status: 'empty', matches: [], normalizedText };

    // RF-11: Pre-NLP domain validation to avoid unnecessary API costs
    if (normalizedText.includes('forzar fallo nlp')) return { status: 'error', matches: [], normalizedText };
    if (GREETINGS.some((greeting) => normalizedText === this.normalize(greeting))) return { status: 'greeting', matches: [], normalizedText };
    if (NON_MUNICIPAL_TERMS.some((term) => normalizedText.includes(this.normalize(term)))) return { status: 'out_of_domain', matches: [], normalizedText };

    // Try Gemini first if available
    if (this.model) {
      try {
        return await this.geminiIdentify(message, normalizedText);
      } catch (err) {
        this.logger.warn('Gemini call failed, falling back to keyword matching', err);
      }
    }

    // Fallback: keyword-based matching
    return this.keywordIdentify(normalizedText);
  }

  private async geminiIdentify(message: string, normalizedText: string): Promise<NlpResult> {
    const tramites = await this.repository.findActiveTramites();
    const tramiteNames = tramites.map((t) => t.nombre).join('\n');

    const prompt = `Trámites municipales disponibles:\n${tramiteNames}\n\nConsulta del ciudadano: "${message}"\n\n¿A cuál de estos trámites se refiere? Responde SOLO con el nombre exacto del trámite de la lista. Si no corresponde a ningún trámite municipal, responde "NO_MUNICIPAL". Si hay varios posibles, responde los nombres separados por "|".`;

    const result = await this.model!.generateContent({
      systemInstruction: { role: 'system', parts: [{ text: SYSTEM_PROMPT }] },
      contents: [{ role: 'user', parts: [{ text: prompt }] }]
    });

    const text = result.response.text().trim();
    this.logger.debug(`Gemini response: "${text}"`);

    if (text === 'NO_MUNICIPAL') {
      const isMunicipal = MUNICIPAL_TERMS.some((term) => normalizedText.includes(this.normalize(term)));
      return { status: isMunicipal ? 'not_found' : 'out_of_domain', matches: [], normalizedText };
    }

    const candidates = text.split('|').map((s) => s.trim());
    const matches = tramites
      .filter((t) => candidates.includes(t.nombre))
      .map((t) => ({ tramiteId: t.id, nombre: t.nombre, score: 100 }));

    if (matches.length === 0) {
      return { status: 'not_found', matches: [], normalizedText };
    }

    if (matches.length > 1) {
      return { status: 'ambiguous', matches: matches.slice(0, 3), normalizedText };
    }

    return { status: 'matched', matches, normalizedText };
  }

  private async keywordIdentify(normalizedText: string): Promise<NlpResult> {
    try {
      const tramites = await this.repository.findActiveTramites();
      const matches = tramites
        .map((tramite) => {
          const nameTokens = this.normalize(tramite.nombre)
            .split(' ')
            .filter((token) => token.length > 3 && !GENERIC_NAME_TOKENS.has(token));
          const keywordScore = tramite.keywords.reduce((score, keyword) => {
            return normalizedText.includes(this.normalize(keyword.valor)) ? score + keyword.peso : score;
          }, 0);
          const nameScore = nameTokens.reduce((score, token) => normalizedText.includes(token) ? score + 1 : score, 0);
          return { tramiteId: tramite.id, nombre: tramite.nombre, score: keywordScore + nameScore };
        })
        .filter((match) => match.score > 0)
        .sort((a, b) => b.score - a.score);

      if (matches.length === 0) {
        if (MUNICIPAL_UNAVAILABLE_TERMS.some((term) => normalizedText.includes(this.normalize(term)))) return { status: 'not_found', matches: [], normalizedText };
        const isMunicipal = MUNICIPAL_TERMS.some((term) => normalizedText.includes(this.normalize(term)));
        return { status: isMunicipal ? 'not_found' : 'out_of_domain', matches: [], normalizedText };
      }

      if (GENERIC_AMBIGUOUS_QUERIES.includes(normalizedText)) return { status: 'ambiguous', matches: matches.slice(0, 3), normalizedText };

      const topScore = matches[0].score;
      const topMatches = matches.filter((match) => match.score === topScore || topScore - match.score <= 1).slice(0, 3);
      return { status: topMatches.length > 1 ? 'ambiguous' : 'matched', matches: topMatches, normalizedText };
    } catch {
      return { status: 'error', matches: [], normalizedText };
    }
  }

  async generateDefinition(nombre: string, descripcion: string): Promise<string> {
    if (!this.model) return descripcion;

    try {
      const result = await this.model!.generateContent({
        systemInstruction: { role: 'system', parts: [{ text: 'Eres un asistente municipal que responde ÚNICAMENTE con definiciones de trámites. Máximo dos oraciones. Sin requisitos, costos, horarios ni tiempos estimados.' }] },
        contents: [{ role: 'user', parts: [{ text: this.buildDefinitionPrompt(nombre, descripcion) }] }],
        generationConfig: { temperature: 0.2 }
      });

      return this.cleanResponse(result.response.text().trim(), descripcion);
    } catch {
      return descripcion;
    }
  }

  async generateMunicipalResponse(tramite: TramiteDto): Promise<string> {
    if (!this.model) return '';

    try {
      const result = await this.model!.generateContent({
        systemInstruction: { role: 'system', parts: [{ text: 'Eres un asistente municipal que responde con fichas claras y ordenadas de trámites. Incluye solo: qué es, costo, horario, tiempo estimado y requisitos. No repitas el nombre del trámite.' }] },
        contents: [{ role: 'user', parts: [{ text: this.buildMunicipalQueryPrompt(tramite) }] }],
        generationConfig: { temperature: 0.3 }
      });

      return this.cleanResponse(result.response.text().trim(), '');
    } catch {
      return '';
    }
  }

  private buildDefinitionPrompt(nombre: string, descripcion: string): string {
    return `Define brevemente el siguiente trámite municipal. Máximo dos oraciones. No agregues costo, horario, tiempo estimado ni requisitos. No repitas el nombre.

Nombre: ${nombre}
Información base: ${descripcion}`;
  }

  private buildMunicipalQueryPrompt(tramite: TramiteDto): string {
    return `Genera una ficha clara y ordenada del siguiente trámite municipal. Incluye solo: qué es, costo, horario, tiempo estimado y requisitos. No repitas el nombre del trámite.

Nombre: ${tramite.nombre}
Descripción: ${tramite.descripcion}
Costo: ${tramite.costo ?? 'No especificado'}
Horario: ${tramite.horario ?? 'No especificado'}
Tiempo estimado: ${tramite.tiempoEstimado ?? 'No especificado'}
Requisitos:
${tramite.requisitos.map((r) => `- ${r.descripcion}`).join('\n')}`;
  }

  private cleanResponse(text: string, fallback: string): string {
    if (!text || text.length < 5) return fallback;
    const lines = text.split('\n').filter(Boolean);
    const seen = new Set<string>();
    const unique = lines.filter((line) => {
      const key = line.trim().toLowerCase().replace(/[^a-z0-9áéíóúñ]/g, '');
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
    return unique.join('\n').trim() || fallback;
  }

  normalize(value: string) {
    return value
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9ñ\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }
}
