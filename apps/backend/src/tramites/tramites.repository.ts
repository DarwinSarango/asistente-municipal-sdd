import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { TramiteInputDto } from './dto/tramite.dto';

@Injectable()
export class TramitesRepository {
  constructor(private readonly prisma: PrismaService) {}

  list() {
    return this.prisma.tramite.findMany({
      include: { requisitos: { orderBy: { orden: 'asc' } }, keywords: { orderBy: { valor: 'asc' } } },
      orderBy: { nombre: 'asc' }
    });
  }

  findById(id: string) {
    return this.prisma.tramite.findUnique({
      where: { id },
      include: { requisitos: { orderBy: { orden: 'asc' } }, keywords: { orderBy: { valor: 'asc' } } }
    });
  }

  async create(id: string, dto: TramiteInputDto) {
    return this.prisma.tramite.create({
      data: {
        id,
        nombre: dto.nombre,
        descripcion: dto.descripcion,
        costo: dto.costo,
        horario: dto.horario,
        tiempoEstimado: dto.tiempoEstimado,
        activo: dto.activo,
        requisitos: { create: dto.requisitos.map((req, index) => ({ id: `${id}-req-${index + 1}`, descripcion: req.descripcion, obligatorio: req.obligatorio, orden: index + 1 })) },
        keywords: { create: dto.keywords.map((keyword, index) => ({ id: `${id}-kw-${index + 1}`, valor: keyword.valor, peso: keyword.peso })) }
      },
      include: { requisitos: { orderBy: { orden: 'asc' } }, keywords: { orderBy: { valor: 'asc' } } }
    });
  }

  async update(id: string, dto: TramiteInputDto) {
    await this.prisma.requisito.deleteMany({ where: { tramiteId: id } });
    await this.prisma.keyword.deleteMany({ where: { tramiteId: id } });
    return this.prisma.tramite.update({
      where: { id },
      data: {
        nombre: dto.nombre,
        descripcion: dto.descripcion,
        costo: dto.costo,
        horario: dto.horario,
        tiempoEstimado: dto.tiempoEstimado,
        activo: dto.activo,
        requisitos: { create: dto.requisitos.map((req, index) => ({ id: `${id}-req-${Date.now()}-${index + 1}`, descripcion: req.descripcion, obligatorio: req.obligatorio, orden: index + 1 })) },
        keywords: { create: dto.keywords.map((keyword, index) => ({ id: `${id}-kw-${Date.now()}-${index + 1}`, valor: keyword.valor, peso: keyword.peso })) }
      },
      include: { requisitos: { orderBy: { orden: 'asc' } }, keywords: { orderBy: { valor: 'asc' } } }
    });
  }

  deactivate(id: string) {
    return this.prisma.tramite.update({
      where: { id },
      data: { activo: false },
      include: { requisitos: { orderBy: { orden: 'asc' } }, keywords: { orderBy: { valor: 'asc' } } }
    });
  }
}
