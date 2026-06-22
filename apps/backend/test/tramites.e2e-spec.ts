import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { TramitesService } from '../src/tramites/tramites.service';

const payload = {
  nombre: 'Permiso ambiental municipal',
  descripcion: 'Autorización ambiental municipal simulada',
  costo: 'USD 15',
  horario: '08h00 a 17h00',
  tiempoEstimado: '3 días',
  activo: true,
  requisitos: [{ descripcion: 'Solicitud', obligatorio: true }],
  keywords: [{ valor: 'ambiental', peso: 1 }]
};

describe('TramitesController (e2e)', () => {
  let app: INestApplication;
  const tramitesService = { list: jest.fn(), create: jest.fn(), update: jest.fn(), delete: jest.fn() };

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(TramitesService)
      .useValue(tramitesService)
      .compile();
    app = moduleRef.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }));
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /tramites lista tramites', async () => {
    tramitesService.list.mockResolvedValue([{ id: 'pago-predial', nombre: 'Pago predial', activo: true }]);
    await request(app.getHttpServer()).get('/tramites').expect(200).expect(({ body }) => {
      expect(body[0].nombre).toBe('Pago predial');
    });
  });

  it('POST /tramites crea tramite', async () => {
    tramitesService.create.mockResolvedValue({ id: 'permiso-ambiental-municipal', ...payload });
    await request(app.getHttpServer()).post('/tramites').send(payload).expect(201).expect(({ body }) => {
      expect(body.id).toBe('permiso-ambiental-municipal');
    });
  });

  it('PUT /tramites/:id actualiza tramite', async () => {
    tramitesService.update.mockResolvedValue({ id: 'tramite-1', ...payload, nombre: 'Actualizado' });
    await request(app.getHttpServer()).put('/tramites/tramite-1').send({ ...payload, nombre: 'Actualizado' }).expect(200).expect(({ body }) => {
      expect(body.nombre).toBe('Actualizado');
    });
  });

  it('DELETE /tramites/:id desactiva tramite', async () => {
    tramitesService.delete.mockResolvedValue({ id: 'tramite-1', activo: false });
    await request(app.getHttpServer()).delete('/tramites/tramite-1').expect(200).expect(({ body }) => {
      expect(body.activo).toBe(false);
    });
  });
});
