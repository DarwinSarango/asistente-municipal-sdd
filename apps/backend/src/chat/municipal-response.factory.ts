import { Injectable } from '@nestjs/common';
import { ChatResponse, NlpMatch, TramiteDto } from './types';

@Injectable()
export class MunicipalResponseFactory {
  answer(tramite: TramiteDto, message: string, trace: Record<string, unknown>): ChatResponse {
    return {
      type: 'answer',
      message,
      tramite,
      options: [],
      trace
    };
  }

  definition(tramite: TramiteDto, message: string, trace: Record<string, unknown>): ChatResponse {
    return {
      type: 'definition',
      message,
      tramite: { ...tramite, costo: null, horario: null, tiempoEstimado: null, requisitos: [] },
      options: [],
      trace
    };
  }

  clarification(matches: NlpMatch[], attempts: number): ChatResponse {
    return {
      type: 'clarification',
      message: 'Tu consulta es un poco general. ¿Te refieres a alguno de estos trámites municipales?',
      tramite: null,
      options: matches.map(({ tramiteId, nombre }) => ({ id: tramiteId, nombre })),
      trace: { attempts }
    };
  }

  escalation(): ChatResponse {
    return {
      type: 'escalation',
      message: 'No fue posible aclarar el trámite después de 3 intentos. Te recomendamos contactar la ventanilla municipal al correo atencion@gad.local o al teléfono 1800-MUNICIPIO.',
      tramite: null,
      options: [],
      trace: { reason: 'clarification_attempts_exceeded' }
    };
  }

  outOfDomain(): ChatResponse {
    return { type: 'out_of_domain', message: 'No puedo ayudarte con eso. Solo respondo consultas sobre trámites municipales.', tramite: null, options: [], trace: { reason: 'out_of_domain' } };
  }

  greeting(options: Array<{ id: string; nombre: string }>): ChatResponse {
    const suggested = options
      .filter((option) => ['pago-predial', 'patente-municipal', 'certificado-no-adeudar', 'permiso-construccion', 'licencia-funcionamiento'].includes(option.id))
      .map((option) => option.nombre.toLowerCase())
      .join(', ');
    return {
      type: 'greeting',
      message: `Hola, ¿en qué trámite municipal puedo ayudarte? Puedes consultar sobre ${suggested}.`,
      tramite: null,
      options: [],
      trace: { reason: 'greeting' }
    };
  }

  notFound(options: Array<{ id: string; nombre: string }>): ChatResponse {
    return { type: 'not_found', message: 'El trámite municipal consultado no está disponible actualmente. Puedes consultar uno de los trámites disponibles o contactar atención municipal.', tramite: null, options, trace: { reason: 'not_found' } };
  }

  empty(): ChatResponse {
    return { type: 'fallback', message: 'Por favor reformula la consulta indicando el trámite municipal que deseas consultar.', tramite: null, options: [], trace: { reason: 'empty_message' } };
  }

  fallback(): ChatResponse {
    return { type: 'fallback', message: 'No pude procesar la consulta en este momento. Intenta nuevamente con el nombre del trámite municipal.', tramite: null, options: [], trace: { reason: 'nlp_error' } };
  }
}
