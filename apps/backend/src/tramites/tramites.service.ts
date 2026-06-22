import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { TramiteInputDto } from './dto/tramite.dto';
import { TramitesRepository } from './tramites.repository';

@Injectable()
export class TramitesService {
  constructor(private readonly repository: TramitesRepository) {}

  list() {
    return this.repository.list();
  }

  async create(dto: TramiteInputDto) {
    this.validate(dto);
    return this.repository.create(await this.nextId(dto.nombre), dto);
  }

  async update(id: string, dto: TramiteInputDto) {
    this.validate(dto);
    if (!(await this.repository.findById(id))) throw new NotFoundException('Trámite no encontrado');
    return this.repository.update(id, dto);
  }

  async delete(id: string) {
    if (!(await this.repository.findById(id))) throw new NotFoundException('Trámite no encontrado');
    return this.repository.deactivate(id);
  }

  private validate(dto: TramiteInputDto) {
    if (!dto.requisitos?.length) throw new BadRequestException('Debe registrar al menos un requisito');
    if (!dto.keywords?.length) throw new BadRequestException('Debe registrar al menos una palabra clave');
  }

  private async nextId(nombre: string) {
    const base = this.slug(nombre);
    if (!(await this.repository.findById(base))) return base;
    return `${base}-${Date.now()}`;
  }

  private slug(value: string) {
    return value
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }
}
