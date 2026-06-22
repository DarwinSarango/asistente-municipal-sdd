import { Module } from '@nestjs/common';
import { ChatModule } from './chat/chat.module';
import { PrismaService } from './prisma.service';
import { TramitesModule } from './tramites/tramites.module';

@Module({
  imports: [ChatModule, TramitesModule],
  providers: [PrismaService]
})
export class AppModule {}
