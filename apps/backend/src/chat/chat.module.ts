import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { ChatController } from './chat.controller';
import { ConversationSessionService } from './conversation-session.service';
import { KnowledgeBaseRepository } from './knowledge-base.repository';
import { MunicipalQueryService } from './municipal-query.service';
import { MunicipalResponseFactory } from './municipal-response.factory';
import { SimulatedNlpService } from './simulated-nlp.service';

@Module({
  controllers: [ChatController],
  providers: [
    PrismaService,
    KnowledgeBaseRepository,
    SimulatedNlpService,
    ConversationSessionService,
    MunicipalResponseFactory,
    MunicipalQueryService
  ],
  exports: [MunicipalQueryService]
})
export class ChatModule {}
