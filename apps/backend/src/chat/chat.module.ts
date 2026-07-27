import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { ChatController } from './chat.controller';
import { ConversationSessionService } from './conversation-session.service';
import { GeminiNlpService } from './gemini-nlp.service';
import { NLP_SERVICE } from './interfaces/nlp-service.interface';
import { KnowledgeBaseRepository } from './knowledge-base.repository';
import { MunicipalQueryService } from './municipal-query.service';
import { MunicipalResponseFactory } from './municipal-response.factory';
import { SimulatedNlpService } from './simulated-nlp.service';

@Module({
  controllers: [ChatController],
  providers: [
    PrismaService,
    KnowledgeBaseRepository,
    ConversationSessionService,
    MunicipalResponseFactory,
    MunicipalQueryService,
    SimulatedNlpService,
    { provide: NLP_SERVICE, useClass: GeminiNlpService }
  ],
  exports: [MunicipalQueryService]
})
export class ChatModule {}
