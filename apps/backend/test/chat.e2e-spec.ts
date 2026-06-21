import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { MunicipalQueryService } from '../src/chat/municipal-query.service';

describe('ChatController (e2e)', () => {
  let app: INestApplication;
  const queryService = { process: jest.fn() };

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(MunicipalQueryService)
      .useValue(queryService)
      .compile();
    app = moduleRef.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }));
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('responde consulta valida en menos de 3 segundos', async () => {
    queryService.process.mockResolvedValue({ type: 'answer', message: 'ok', tramite: { nombre: 'Patente municipal', requisitos: [] }, options: [], trace: {} });
    const started = Date.now();
    await request(app.getHttpServer()).post('/chat/query').send({ sessionId: 'session-test', message: 'patente municipal' }).expect(201).expect(({ body }) => {
      expect(body.type).toBe('answer');
    });
    expect(Date.now() - started).toBeLessThan(3000);
  });

  it.each([
    ['consulta vacia', { type: 'fallback', message: 'Por favor reformula la consulta', tramite: null, options: [], trace: {} }],
    ['saludo', { type: 'greeting', message: 'Hola, ¿en qué trámite municipal puedo ayudarte?', tramite: null, options: [], trace: {} }],
    ['consulta ambigua', { type: 'clarification', message: 'Aclara el tramite', tramite: null, options: [{ id: 'a', nombre: 'A' }], trace: {} }],
    ['fuera de dominio', { type: 'out_of_domain', message: 'No puedo ayudarte con eso', tramite: null, options: [], trace: {} }],
    ['no encontrada', { type: 'not_found', message: 'No disponible', tramite: null, options: [], trace: {} }]
  ])('responde %s', async (_name, mockResponse) => {
    queryService.process.mockResolvedValue(mockResponse);
    await request(app.getHttpServer()).post('/chat/query').send({ sessionId: 'session-test', message: 'x' }).expect(201).expect(({ body }) => {
      expect(body.type).toBe(mockResponse.type);
    });
  });
});
