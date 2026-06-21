import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class ConversationSessionService {
  constructor(private readonly prisma: PrismaService) {}

  async getOrCreate(sessionId: string) {
    return this.prisma.conversationSession.upsert({
      where: { sessionId },
      update: {},
      create: { sessionId, updatedAt: new Date() }
    });
  }

  async markAmbiguous(sessionId: string, candidateIds: string[]) {
    const session = await this.getOrCreate(sessionId);
    return this.prisma.conversationSession.update({
      where: { sessionId },
      data: {
        pendingCandidateIds: candidateIds.join(','),
        clarificationAttempts: session.clarificationAttempts + 1,
        updatedAt: new Date()
      }
    });
  }

  async resolve(sessionId: string, tramiteId: string) {
    return this.prisma.conversationSession.upsert({
      where: { sessionId },
      update: { lastTramiteId: tramiteId, pendingCandidateIds: null, clarificationAttempts: 0, updatedAt: new Date() },
      create: { sessionId, lastTramiteId: tramiteId, clarificationAttempts: 0, updatedAt: new Date() }
    });
  }
}
