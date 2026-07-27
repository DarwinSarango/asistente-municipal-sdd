export type ResponseType = 'answer' | 'definition' | 'clarification' | 'out_of_domain' | 'not_found' | 'fallback' | 'escalation' | 'greeting';

export interface TramiteResponse {
  id: string;
  nombre: string;
  descripcion: string;
  costo: string | null;
  horario: string | null;
  tiempoEstimado: string | null;
  requisitos: Array<{ descripcion: string; obligatorio: boolean }>;
}

export interface ChatResponse {
  type: ResponseType;
  message: string;
  tramite: TramiteResponse | null;
  options: Array<{ id: string; nombre: string }>;
  trace: Record<string, unknown>;
}

export interface ChatMessage {
  id: string;
  role: 'citizen' | 'assistant';
  text: string;
  response?: ChatResponse;
}
