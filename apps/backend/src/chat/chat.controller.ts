import { Body, Controller, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { QueryDto } from './dto/query.dto';
import { MunicipalQueryService } from './municipal-query.service';

@ApiTags('chat')
@Controller('chat')
export class ChatController {
  constructor(private readonly queryService: MunicipalQueryService) {}

  @Post('query')
  @ApiOperation({ summary: 'Procesa una consulta ciudadana sobre trámites municipales' })
  // RF-01: Consulta de trámites municipales
  // RF-02: Visualización de requisitos oficiales
  // RF-03: Identificación automática del trámite
  // RF-04: Solicitud de aclaraciones
  // RF-06: Consulta de costos y horarios
  // RF-11: Manejo de fallos NLP
  // CU-01: Consultar Trámite Municipal
  query(@Body() dto: QueryDto) {
    return this.queryService.process(dto.sessionId, dto.message);
  }
}
