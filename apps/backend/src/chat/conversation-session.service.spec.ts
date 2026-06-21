import { ConversationSessionService } from './conversation-session.service';

describe('ConversationSessionService', () => {
  it('incrementa intentos y permite reiniciar al resolver aclaracion', async () => {
    const store = new Map<string, { sessionId: string; clarificationAttempts: number; pendingCandidateIds: string | null; lastTramiteId: string | null }>();
    const prisma = {
      conversationSession: {
        upsert: jest.fn(async ({ where, create, update }) => {
          if (!store.has(where.sessionId)) store.set(where.sessionId, { ...create, clarificationAttempts: create.clarificationAttempts ?? 0, pendingCandidateIds: null, lastTramiteId: null });
          else store.set(where.sessionId, { ...store.get(where.sessionId)!, ...update });
          return store.get(where.sessionId);
        }),
        update: jest.fn(async ({ where, data }) => {
          const current = store.get(where.sessionId)!;
          const next = { ...current, ...data };
          store.set(where.sessionId, next);
          return next;
        })
      }
    };
    const service = new ConversationSessionService(prisma as never);

    await service.markAmbiguous('session-1', ['a', 'b']);
    const second = await service.markAmbiguous('session-1', ['a', 'b']);
    expect(second.clarificationAttempts).toBe(2);

    const resolved = await service.resolve('session-1', 'a');
    expect(resolved.clarificationAttempts).toBe(0);
    expect(resolved.lastTramiteId).toBe('a');
  });
});
