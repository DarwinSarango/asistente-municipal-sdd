import { TramitesController } from './tramites.controller';
import { TramitesService } from './tramites.service';

describe('TramitesController', () => {
  function createController() {
    const service = {
      list: jest.fn().mockResolvedValue([]),
      create: jest.fn().mockResolvedValue({ id: 'test', nombre: 'Test' }),
      update: jest.fn().mockResolvedValue({ id: 'test', nombre: 'Test Updated' }),
      delete: jest.fn().mockResolvedValue({ id: 'test', activo: false })
    } as unknown as TramitesService;
    return { controller: new TramitesController(service), service };
  }

  it('GET /tramites devuelve lista', async () => {
    const { controller, service } = createController();
    const result = await controller.list();
    expect(service.list).toHaveBeenCalled();
    expect(result).toEqual([]);
  });

  it('POST /tramites crea tramite', async () => {
    const { controller, service } = createController();
    const dto = { nombre: 'Test', descripcion: 'Desc', costo: '10', horario: '08-17', tiempoEstimado: '1d', activo: true, requisitos: [{ descripcion: 'Req1', obligatorio: true }], keywords: [{ valor: 'test', peso: 1 }] };
    const result = await controller.create(dto);
    expect(service.create).toHaveBeenCalledWith(dto);
    expect(result.id).toBe('test');
  });

  it('PUT /tramites/:id actualiza tramite', async () => {
    const { controller, service } = createController();
    const dto = { nombre: 'Test Updated', descripcion: 'Desc', costo: '20', horario: '09-18', tiempoEstimado: '2d', activo: true, requisitos: [{ descripcion: 'Req1', obligatorio: true }], keywords: [{ valor: 'test', peso: 1 }] };
    const result = await controller.update('test', dto);
    expect(service.update).toHaveBeenCalledWith('test', dto);
    expect(result.nombre).toBe('Test Updated');
  });

  it('DELETE /tramites/:id desactiva tramite', async () => {
    const { controller, service } = createController();
    const result = await controller.delete('test');
    expect(service.delete).toHaveBeenCalledWith('test');
    expect(result.activo).toBe(false);
  });
});
