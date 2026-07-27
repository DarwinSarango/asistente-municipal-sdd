import { Injectable } from '@nestjs/common';
import { KnowledgeBaseRepository } from './knowledge-base.repository';
import { INlpService } from './interfaces/nlp-service.interface';
import { NlpResult } from './types';

const MUNICIPAL_TERMS = ['tramite', 'trámite', 'municipal', 'municipio', 'gad', 'permiso', 'licencia', 'patente', 'predial', 'construccion', 'construcción', 'requisito', 'requisitos', 'costo', 'horario', 'tiempo', 'certificado', 'catastro', 'uso', 'suelo', 'funcionamiento', 'evento', 'publicidad', 'agua', 'alcantarillado', 'tasa', 'ordenanza'];
const GENERIC_NAME_TOKENS = new Set(['de', 'del', 'la', 'el', 'para', 'municipal', 'municipales', 'solicitud', 'certificado', 'permiso']);
const GREETINGS = ['hola', 'buenos dias', 'buen dia', 'buenas tardes', 'buenas noches', 'que tal', 'saludos'];
const NON_MUNICIPAL_TERMS = ['cedula', 'cédula', 'pasaporte', 'matricula vehicular', 'matrícula vehicular', 'registro civil', 'licencia de conducir', 'hackeo', 'hackear', 'fraude', 'estafa', 'denuncia', 'denunciar'];
const MUNICIPAL_UNAVAILABLE_TERMS = ['alcabala', 'plusvalia', 'plusvalía', 'linea de fabrica', 'línea de fábrica', 'permiso sanitario municipal', 'cementerio municipal'];
const GENERIC_AMBIGUOUS_QUERIES = ['certificado', 'permiso', 'pago', 'licencia'];

@Injectable()
export class SimulatedNlpService implements INlpService {
  constructor(private readonly repository: KnowledgeBaseRepository) {}

  async identify(message: string): Promise<NlpResult> {
    try {
      const normalizedText = this.normalize(message);
      if (!normalizedText) return { status: 'empty', matches: [], normalizedText };
      if (normalizedText.includes('forzar fallo nlp')) return { status: 'error', matches: [], normalizedText };
      if (GREETINGS.some((greeting) => normalizedText === this.normalize(greeting))) return { status: 'greeting', matches: [], normalizedText };
      if (NON_MUNICIPAL_TERMS.some((term) => normalizedText.includes(this.normalize(term)))) return { status: 'out_of_domain', matches: [], normalizedText };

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
      return { status: 'error', matches: [], normalizedText: this.normalize(message) };
    }
  }

  async generateDefinition(_nombre: string, descripcion: string): Promise<string> {
    return descripcion;
  }

  async generateMunicipalResponse(_tramite: import('./types').TramiteDto): Promise<string> {
    return '';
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
