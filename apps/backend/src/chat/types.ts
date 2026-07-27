export type ResponseType = 'answer' | 'definition' | 'clarification' | 'out_of_domain' | 'not_found' | 'fallback' | 'escalation' | 'greeting';

export interface RequisitoDto {
  descripcion: string;
  obligatorio: boolean;
}

export interface TramiteDto {
  id: string;
  nombre: string;
  descripcion: string;
  costo: string | null;
  horario: string | null;
  tiempoEstimado: string | null;
  requisitos: RequisitoDto[];
}

export interface ChatResponse {
  type: ResponseType;
  message: string;
  tramite: TramiteDto | null;
  options: Array<{ id: string; nombre: string }>;
  trace: Record<string, unknown>;
}

export interface NlpMatch {
  tramiteId: string;
  nombre: string;
  score: number;
}

export interface NlpResult {
  status: 'empty' | 'greeting' | 'out_of_domain' | 'matched' | 'ambiguous' | 'not_found' | 'error';
  matches: NlpMatch[];
  normalizedText: string;
}
