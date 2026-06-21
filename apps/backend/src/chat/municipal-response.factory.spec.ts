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
});
