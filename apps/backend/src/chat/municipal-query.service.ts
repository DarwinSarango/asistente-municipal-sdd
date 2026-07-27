import { Inject, Injectable } from '@nestjs/common';
import { ConversationSessionService } from './conversation-session.service';
import { IntentClassifier } from './intent-classifier';
import { KnowledgeBaseRepository } from './knowledge-base.repository';
import { MunicipalResponseFactory } from './municipal-response.factory';
import { INlpService, NLP_SERVICE } from './interfaces/nlp-service.interface';
import { TramiteDto } from './types';

@Injectable()
export class MunicipalQueryService {
  private readonly classifier = new IntentClassifier();

  constructor(
    @Inject(NLP_SERVICE) private readonly nlp: INlpService,
    private readonly sessions: ConversationSessionService,
    private readonly repository: KnowledgeBaseRepository,
    private readonly responses: MunicipalResponseFactory
  ) {}

  async process(sessionId: string, message: string) {
    const normalizedText = this.classifier.normalize(message);
    if (!normalizedText) return this.responses.empty();

    const intention = this.classifier.classify(normalizedText);

    if (intention === 'greeting') return this.responses.greeting(await this.availableOptions());
    if (intention === 'out_of_scope') return this.responses.outOfDomain();

    if (intention === 'definition_request') {
      const tramite = await this.findTramiteForDefinition(normalizedText);
      if (!tramite) return this.responses.notFound(await this.availableOptions());
      const dto = this.toDto(tramite);
      const definition = await this.nlp.generateDefinition(dto.nombre, dto.descripcion);
      return this.responses.definition(dto, definition, { source: 'nlp_definition', normalizedText });
    }

    // municipal_query: use NLP service (Gemini or keyword fallback)
    const result = await this.nlp.identify(message);
    if (result.status === 'empty') return this.responses.empty();
    if (result.status === 'greeting') return this.responses.greeting(await this.availableOptions());
    if (result.status === 'out_of_domain') return this.responses.outOfDomain();
    if (result.status === 'error') return this.responses.fallback();
    if (result.status === 'not_found') return this.responses.notFound(await this.availableOptions());
    if (result.status === 'ambiguous') {
      const session = await this.sessions.markAmbiguous(sessionId, result.matches.map((match) => match.tramiteId));
      return session.clarificationAttempts >= 3 ? this.responses.escalation() : this.responses.clarification(result.matches, session.clarificationAttempts);
    }

    const match = result.matches[0];
    const tramite = await this.repository.findTramiteById(match.tramiteId);
    if (!tramite) return this.responses.notFound(await this.availableOptions());
    await this.sessions.resolve(sessionId, tramite.id);
    const dto = this.toDto(tramite);
    const responseText = await this.nlp.generateMunicipalResponse(dto);
    return this.responses.answer(dto, responseText, { score: match.score, normalizedText: result.normalizedText, source: 'gemini_nlp' });
  }

  private async findTramiteForDefinition(normalizedText: string) {
    const searchTerm = this.classifier.extractSearchTerm(normalizedText);
    if (!searchTerm) return null;

    const tramites = await this.repository.findActiveTramites();

    const matched = tramites.find((t) => {
      const nameNormalized = this.classifier.normalize(t.nombre);
      return nameNormalized.includes(searchTerm) || searchTerm.includes(nameNormalized);
    });

    if (matched) return matched;

    return tramites.find((t) =>
      t.keywords.some((k) => this.classifier.normalize(k.valor) === searchTerm)
    ) ?? null;
  }

  private async availableOptions() {
    const tramites = await this.repository.findActiveTramites();
    return tramites.map(({ id, nombre }) => ({ id, nombre })).slice(0, 10);
  }

  private toDto(tramite: Awaited<ReturnType<KnowledgeBaseRepository['findTramiteById']>>): TramiteDto {
    if (!tramite) throw new Error('Tramite is required');
    return {
      id: tramite.id,
      nombre: tramite.nombre,
      descripcion: tramite.descripcion,
      costo: tramite.costo,
      horario: tramite.horario,
      tiempoEstimado: tramite.tiempoEstimado,
      requisitos: tramite.requisitos.map(({ descripcion, obligatorio }) => ({ descripcion, obligatorio }))
    };
  }
}
