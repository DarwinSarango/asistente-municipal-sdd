import { Injectable } from '@nestjs/common';
import { ConversationSessionService } from './conversation-session.service';
import { KnowledgeBaseRepository } from './knowledge-base.repository';
import { MunicipalResponseFactory } from './municipal-response.factory';
import { SimulatedNlpService } from './simulated-nlp.service';
import { TramiteDto } from './types';

@Injectable()
export class MunicipalQueryService {
  constructor(
    private readonly nlp: SimulatedNlpService,
    private readonly sessions: ConversationSessionService,
    private readonly repository: KnowledgeBaseRepository,
    private readonly responses: MunicipalResponseFactory
  ) {}

  async process(sessionId: string, message: string) {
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
    return this.responses.answer(this.toDto(tramite), { score: match.score, normalizedText: result.normalizedText, source: 'simulated_knowledge_base' });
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
