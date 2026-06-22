import { BadRequestException, NotFoundException } from '@nestjs/common';
import { TramitesRepository } from './tramites.repository';
import { TramitesService } from './tramites.service';

const input = {
  nombre: 'Permiso ambiental municipal',
  descripcion: 'Autorización ambiental municipal simulada',
  costo: 'USD 15',
  horario: '08h00 a 17h00',
  tiempoEstimado: '3 días',
  activo: true,
  requisitos: [{ descripcion: 'Solicitud', obligatorio: true }],
  keywords: [{ valor: 'ambiental', peso: 1 }]
};

describe('TramitesService', () => {
  function createSubject() {
    const repository = {
      list: jest.fn().mockResolvedValue([]),
      findById: jest.fn().mockResolvedValue(null),
      create: jest.fn(async (id, dto) => ({ id, ...dto })),
      update: jest.fn(async (id, dto) => ({ id, ...dto })),
      deactivate: jest.fn(async (id) => ({ id, activo: false }))
    } as unknown as jest.Mocked<TramitesRepository>;
    return { repository, service: new TramitesService(repository) };
  }

  it('crea tramite valido', async () => {
    const { repository, service } = createSubject();
    const result = await service.create(input);
    expect(result.id).toBe('permiso-ambiental-municipal');
    expect(repository.create).toHaveBeenCalledWith('permiso-ambiental-municipal', input);
  });

  it('rechaza datos incompletos sin requisitos', async () => {
    const { service } = createSubject();
    await expect(service.create({ ...input, requisitos: [] })).rejects.toBeInstanceOf(BadRequestException);
  });

  it('actualiza tramite y reemplaza requisitos y keywords mediante repository', async () => {
    const { repository, service } = createSubject();
    repository.findById.mockResolvedValue({ id: 'tramite-1' } as never);
    await service.update('tramite-1', input);
    expect(repository.update).toHaveBeenCalledWith('tramite-1', input);
  });

  it('marca tramite como inactivo en borrado logico', async () => {
    const { repository, service } = createSubject();
    repository.findById.mockResolvedValue({ id: 'tramite-1' } as never);
    const result = await service.delete('tramite-1');
    expect(result.activo).toBe(false);
    expect(repository.deactivate).toHaveBeenCalledWith('tramite-1');
  });

  it('responde no encontrado al actualizar o eliminar inexistente', async () => {
    const { service } = createSubject();
    await expect(service.update('missing', input)).rejects.toBeInstanceOf(NotFoundException);
    await expect(service.delete('missing')).rejects.toBeInstanceOf(NotFoundException);
  });
});
