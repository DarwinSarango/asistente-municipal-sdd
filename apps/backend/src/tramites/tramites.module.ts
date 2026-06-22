import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { TramitesController } from './tramites.controller';
import { TramitesRepository } from './tramites.repository';
import { TramitesService } from './tramites.service';

@Module({
  controllers: [TramitesController],
  providers: [PrismaService, TramitesRepository, TramitesService],
  exports: [TramitesService]
})
export class TramitesModule {}
