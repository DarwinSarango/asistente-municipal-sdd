import { MunicipalResponseFactory } from './municipal-response.factory';

describe('MunicipalResponseFactory', () => {
  const factory = new MunicipalResponseFactory();

  it('crea respuesta fuera de dominio controlada', () => {
    const response = factory.outOfDomain();
    expect(response.message).toContain('No puedo ayudarte con eso');
    expect(response.tramite).toBeNull();
  });

  it('crea escalamiento sin datos personales', () => {
    const response = factory.escalation();
    expect(response.type).toBe('escalation');
    expect(response.message).toContain('3 intentos');
    expect(response.message).not.toContain('cédula');
  });

  it('crea saludo con orientacion a tramites municipales', () => {
    const response = factory.greeting([
      { id: 'pago-predial', nombre: 'Pago predial' },
      { id: 'patente-municipal', nombre: 'Patente municipal' },
      { id: 'certificado-no-adeudar', nombre: 'Certificado de no adeudar' }
    ]);
    expect(response.type).toBe('greeting');
    expect(response.message).toContain('Hola, ¿en qué trámite municipal puedo ayudarte?');
    expect(response.message).toContain('pago predial');
  });

  it('crea respuesta de definicion sin costo, horario, tiempo ni requisitos', () => {
    const tramite = {
      id: 'permiso-construccion',
      nombre: 'Permiso de construcción',
      descripcion: 'Autorización para obras de construcción dentro del cantón.',
      costo: null,
      horario: null,
      tiempoEstimado: null,
      requisitos: []
    };
    const response = factory.definition(tramite, 'Autorización para obras de construcción dentro del cantón.', { source: 'classifier' });
    expect(response.type).toBe('definition');
    expect(response.message).toBe('Autorización para obras de construcción dentro del cantón.');
    expect(response.tramite?.costo).toBeNull();
    expect(response.tramite?.requisitos).toEqual([]);
  });

  // RF-06: Consulta de costos y horarios
  it('incluye costo, horario y tiempo estimado en la respuesta de tipo answer', () => {
    const tramite = {
      id: 'pago-predial',
      nombre: 'Pago predial',
      descripcion: 'Pago anual del impuesto predial',
      costo: 'Según avalúo catastral',
      horario: 'Lunes a viernes, 08h00 a 17h00',
      tiempoEstimado: 'Inmediato',
      requisitos: [{ descripcion: 'Cédula', obligatorio: true }]
    };
    const response = factory.answer(tramite, '', { source: 'test' });
    expect(response.type).toBe('answer');
    expect(response.tramite).toBeDefined();
    expect(response.tramite?.costo).toBe('Según avalúo catastral');
    expect(response.tramite?.horario).toBe('Lunes a viernes, 08h00 a 17h00');
    expect(response.tramite?.tiempoEstimado).toBe('Inmediato');
  });
});
