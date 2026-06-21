import { ConversationSessionService } from './conversation-session.service';
import { KnowledgeBaseRepository } from './knowledge-base.repository';
import { MunicipalQueryService } from './municipal-query.service';
import { MunicipalResponseFactory } from './municipal-response.factory';
import { SimulatedNlpService } from './simulated-nlp.service';

const tramites = [
  tramite('actualizacion-catastro', 'Actualización de catastro', ['catastro', 'actualizacion'], ['Escritura inscrita']),
  tramite('certificado-no-adeudar', 'Certificado de no adeudar', ['certificado', 'no adeudar'], ['Cédula']),
  tramite('uso-suelo', 'Certificado de uso de suelo', ['certificado', 'uso de suelo'], ['Solicitud']),
  tramite('licencia-funcionamiento', 'Licencia de funcionamiento', ['licencia', 'funcionamiento'], ['Patente municipal vigente']),
  tramite('pago-predial', 'Pago predial', ['pago', 'predial'], ['Número de predio', 'Cédula del propietario']),
  tramite('patente-municipal', 'Patente municipal', ['patente', 'negocio'], ['RUC o RIMPE']),
  tramite('permiso-construccion', 'Permiso de construcción', ['permiso', 'construccion'], ['Planos aprobados']),
  tramite('permiso-publicidad', 'Permiso de publicidad exterior', ['permiso', 'publicidad'], ['Diseño del rótulo']),
  tramite('permiso-evento-publico', 'Permiso para evento público', ['permiso', 'evento'], ['Plan de contingencia']),
  tramite('conexion-agua', 'Solicitud de conexión de agua potable', ['agua', 'conexion'], ['Documento del predio'])
];

describe('MunicipalQueryService', () => {
  function createService() {
    const repository = {
      findActiveTramites: jest.fn().mockResolvedValue(tramites),
      findTramiteById: jest.fn(async (id: string) => tramites.find((item) => item.id === id) ?? null)
    } as unknown as KnowledgeBaseRepository;
    const nlp = new SimulatedNlpService(repository);
    const sessions = { markAmbiguous: jest.fn(async (_sessionId, ids) => ({ clarificationAttempts: 1, pendingCandidateIds: ids.join(',') })), resolve: jest.fn() } as unknown as ConversationSessionService;
    return new MunicipalQueryService(nlp, sessions, repository, new MunicipalResponseFactory());
  }

  it('responde saludo con orientacion a tramites municipales', async () => {
    const response = await createService().process('session-1', 'hola');
    expect(response.type).toBe('greeting');
    expect(response.message).toContain('Hola, ¿en qué trámite municipal puedo ayudarte?');
  });

  it('responde cedula como fuera de dominio municipal', async () => {
    const response = await createService().process('session-1', 'requisitos para una cédula');
    expect(response.type).toBe('out_of_domain');
    expect(response.message).toBe('No puedo ayudarte con eso. Solo respondo consultas sobre trámites municipales.');
  });

  it('devuelve requisitos para pago predial disponible', async () => {
    const response = await createService().process('session-1', 'pago predial');
    expect(response.type).toBe('answer');
    expect(response.message).toBe('Para el trámite Pago predial, los requisitos son:');
    expect(response.tramite?.requisitos.map((req) => req.descripcion)).toContain('Número de predio');
  });

  it('pide aclaracion para permiso y muestra opciones relacionadas', async () => {
    const response = await createService().process('session-1', 'permiso');
    expect(response.type).toBe('clarification');
    expect(response.options.map((option) => option.nombre)).toEqual(['Permiso de construcción', 'Permiso de publicidad exterior', 'Permiso para evento público']);
  });

  it('muestra tramites disponibles cuando un tramite municipal no esta registrado', async () => {
    const response = await createService().process('session-1', 'cementerio municipal');
    expect(response.type).toBe('not_found');
    expect(response.options.map((option) => option.nombre)).toEqual([
      'Actualización de catastro',
      'Certificado de no adeudar',
      'Certificado de uso de suelo',
      'Licencia de funcionamiento',
      'Pago predial',
      'Patente municipal',
      'Permiso de construcción',
      'Permiso de publicidad exterior',
      'Permiso para evento público',
      'Solicitud de conexión de agua potable'
    ]);
  });
});

function tramite(id: string, nombre: string, keywords: string[], requisitos: string[]) {
  return {
    id,
    nombre,
    descripcion: `Descripción de ${nombre}`,
    costo: 'Referencial',
    horario: '08h00 a 17h00',
    tiempoEstimado: '2 días',
    activo: true,
    keywords: keywords.map((valor, index) => ({ id: `${id}-kw-${index}`, tramiteId: id, valor, peso: index === 0 ? 2 : 3 })),
    requisitos: requisitos.map((descripcion, index) => ({ id: `${id}-req-${index}`, tramiteId: id, descripcion, obligatorio: true, orden: index + 1 }))
  };
}
