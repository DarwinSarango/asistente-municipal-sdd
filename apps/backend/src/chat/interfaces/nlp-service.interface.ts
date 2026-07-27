import { NlpResult, TramiteDto } from '../types';

export const NLP_SERVICE = 'NLP_SERVICE';

export interface INlpService {
  identify(message: string): Promise<NlpResult>;
  generateDefinition(nombre: string, descripcion: string): Promise<string>;
  generateMunicipalResponse(tramite: TramiteDto): Promise<string>;
}
