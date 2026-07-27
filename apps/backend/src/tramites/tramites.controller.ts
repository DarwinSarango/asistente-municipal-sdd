import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { TramiteInputDto } from './dto/tramite.dto';
import { TramitesService } from './tramites.service';

@ApiTags('tramites')
@Controller('tramites')
export class TramitesController {
  constructor(private readonly tramitesService: TramitesService) {}

  @Get()
  @ApiOperation({ summary: 'Lista trámites municipales registrados' })
  // RF-09: Actualización de base de conocimiento (consulta)
  list() {
    return this.tramitesService.list();
  }

  @Post()
  @ApiOperation({ summary: 'Crea un trámite municipal' })
  // RF-09: Actualización de base de conocimiento (creación)
  create(@Body() dto: TramiteInputDto) {
    return this.tramitesService.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualiza un trámite municipal existente' })
  @ApiParam({ name: 'id', example: 'pago-predial' })
  // RF-09: Actualización de base de conocimiento (edición)
  update(@Param('id') id: string, @Body() dto: TramiteInputDto) {
    return this.tramitesService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Desactiva un trámite municipal mediante borrado lógico' })
  @ApiParam({ name: 'id', example: 'pago-predial' })
  // RF-09: Actualización de base de conocimiento (eliminación lógica)
  delete(@Param('id') id: string) {
    return this.tramitesService.delete(id);
  }
}
