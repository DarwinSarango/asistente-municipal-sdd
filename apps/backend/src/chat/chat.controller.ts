import { Body, Controller, Post } from '@nestjs/common';
import { QueryDto } from './dto/query.dto';
import { MunicipalQueryService } from './municipal-query.service';

@Controller('chat')
export class ChatController {
  constructor(private readonly queryService: MunicipalQueryService) {}

  @Post('query')
  query(@Body() dto: QueryDto) {
    return this.queryService.process(dto.sessionId, dto.message);
  }
}
