import { Body, Controller, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { QueryDto } from './dto/query.dto';
import { MunicipalQueryService } from './municipal-query.service';

@ApiTags('chat')
@Controller('chat')
export class ChatController {
  constructor(private readonly queryService: MunicipalQueryService) {}

  @Post('query')
  @ApiOperation({ summary: 'Procesa una consulta ciudadana mediante NLP simulado' })
  query(@Body() dto: QueryDto) {
    return this.queryService.process(dto.sessionId, dto.message);
  }
}
