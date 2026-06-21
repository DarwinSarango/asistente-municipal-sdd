import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class KnowledgeBaseRepository {
  constructor(private readonly prisma: PrismaService) {}

  findActiveTramites() {
    return this.prisma.tramite.findMany({
      where: { activo: true },
      include: { keywords: true, requisitos: { orderBy: { orden: 'asc' } } },
      orderBy: { nombre: 'asc' }
    });
  }

  findTramiteById(id: string) {
    return this.prisma.tramite.findFirst({
      where: { id, activo: true },
      include: { requisitos: { orderBy: { orden: 'asc' } } }
    });
  }
}
