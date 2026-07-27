import { ChatController } from './chat.controller';
import { MunicipalQueryService } from './municipal-query.service';
import { QueryDto } from './dto/query.dto';

describe('ChatController', () => {
  function createController(mockResponse: unknown) {
    const service = { process: jest.fn().mockResolvedValue(mockResponse) } as unknown as MunicipalQueryService;
    return { controller: new ChatController(service), service };
  }

  it('POST /chat/query delega al servicio de consulta', async () => {
    const { controller, service } = createController({ type: 'answer', message: 'test' });
    const dto: QueryDto = { sessionId: 's-1', message: 'pago predial' };
    const result = await controller.query(dto);
    expect(service.process).toHaveBeenCalledWith('s-1', 'pago predial');
    expect(result).toEqual({ type: 'answer', message: 'test' });
  });

  it('POST /chat/query maneja sesion y mensaje vacio', async () => {
    const { controller, service } = createController({ type: 'fallback', message: 'vacio' });
    const dto: QueryDto = { sessionId: 's-2', message: '' };
    const result = await controller.query(dto);
    expect(service.process).toHaveBeenCalledWith('s-2', '');
    expect(result.type).toBe('fallback');
  });
});
