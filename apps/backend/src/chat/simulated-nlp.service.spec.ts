import { SimulatedNlpService } from './simulated-nlp.service';

const tramites = [
  { id: 'patente-municipal', nombre: 'Patente municipal', keywords: [{ valor: 'patente', peso: 3 }, { valor: 'negocio', peso: 2 }], requisitos: [] },
  { id: 'licencia-funcionamiento', nombre: 'Licencia de funcionamiento', keywords: [{ valor: 'licencia', peso: 3 }, { valor: 'funcionamiento', peso: 2 }, { valor: 'negocio', peso: 2 }], requisitos: [] },
  { id: 'pago-predial', nombre: 'Pago predial', keywords: [{ valor: 'pago', peso: 2 }, { valor: 'predial', peso: 3 }], requisitos: [] },
  { id: 'certificado-no-adeudar', nombre: 'Certificado de no adeudar', keywords: [{ valor: 'certificado', peso: 2 }, { valor: 'no adeudar', peso: 3 }], requisitos: [] },
  { id: 'uso-suelo', nombre: 'Certificado de uso de suelo', keywords: [{ valor: 'certificado', peso: 2 }, { valor: 'uso de suelo', peso: 3 }], requisitos: [] },
  { id: 'permiso-construccion', nombre: 'Permiso de construcción', keywords: [{ valor: 'permiso', peso: 2 }, { valor: 'construccion', peso: 3 }], requisitos: [] },
  { id: 'permiso-publicidad', nombre: 'Permiso de publicidad exterior', keywords: [{ valor: 'permiso', peso: 2 }, { valor: 'publicidad', peso: 3 }], requisitos: [] },
  { id: 'permiso-evento-publico', nombre: 'Permiso para evento público', keywords: [{ valor: 'permiso', peso: 2 }, { valor: 'evento', peso: 3 }], requisitos: [] }
];

describe('SimulatedNlpService', () => {
  function serviceWith(data = tramites) {
    return new SimulatedNlpService({ findActiveTramites: jest.fn().mockResolvedValue(data) } as never);
  }

  it('identifica un tramite por palabras clave', async () => {
    const result = await serviceWith().identify('Necesito sacar la patente para mi negocio');
    expect(result.status).toBe('matched');
    expect(result.matches[0].tramiteId).toBe('patente-municipal');
  });

  it('detecta consulta ambigua con multiples candidatos', async () => {
    const result = await serviceWith().identify('Necesito permiso para mi negocio municipal');
    expect(result.status).toBe('ambiguous');
    expect(result.matches.length).toBeGreaterThan(1);
  });

  it('detecta consulta fuera del dominio municipal', async () => {
    const result = await serviceWith().identify('Dame una receta de cocina');
    expect(result.status).toBe('out_of_domain');
  });

  it.each(['hola', 'buenos días'])('detecta saludo %s sin clasificarlo fuera de dominio', async (message) => {
    const result = await serviceWith().identify(message);
    expect(result.status).toBe('greeting');
  });

  it.each(['cómo renuevo mi cédula', 'requisitos para una cédula', 'pasaporte', 'matrícula vehicular'])('clasifica %s como fuera del dominio municipal', async (message) => {
    const result = await serviceWith().identify(message);
    expect(result.status).toBe('out_of_domain');
  });

  it.each([
    ['permiso', ['permiso-construccion', 'permiso-publicidad', 'permiso-evento-publico']],
    ['certificado', ['certificado-no-adeudar', 'uso-suelo']],
    ['pago', ['pago-predial']],
    ['licencia', ['licencia-funcionamiento']]
  ])('pide aclaracion para consulta generica %s', async (message, expectedIds) => {
    const result = await serviceWith().identify(message);
    expect(result.status).toBe('ambiguous');
    expect(result.matches.map((match) => match.tramiteId)).toEqual(expectedIds);
  });

  it('detecta tramite municipal no encontrado', async () => {
    const result = await serviceWith().identify('Quiero informacion de un tramite municipal de mascotas');
    expect(result.status).toBe('not_found');
  });

  it('maneja fallo NLP controlado sin informacion inventada', async () => {
    const result = await serviceWith().identify('forzar fallo nlp');
    expect(result.status).toBe('error');
    expect(result.matches).toEqual([]);
  });

  it('excluye tramites inactivos porque repository solo entrega activos', async () => {
    const result = await serviceWith([{ id: 'activo', nombre: 'Servicio vigente', keywords: [{ valor: 'vigente', peso: 3 }], requisitos: [] }]).identify('tramite municipal retirado');
    expect(result.status).not.toBe('matched');
  });
});
