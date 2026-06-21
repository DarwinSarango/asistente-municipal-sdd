'use client';

import { create } from 'zustand';
import { ChatMessage, ChatResponse } from './types';

interface ChatState {
  sessionId: string;
  messages: ChatMessage[];
  loading: boolean;
  error: string | null;
  sendMessage: (text: string) => Promise<void>;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

function createSessionId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return `session-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export const useChatStore = create<ChatState>((set, get) => ({
  sessionId: createSessionId(),
  messages: [],
  loading: false,
  error: null,
  async sendMessage(text: string) {
    const trimmed = text.trim();
    const citizenMessage: ChatMessage = { id: createSessionId(), role: 'citizen', text: trimmed };
    set((state) => ({ messages: [...state.messages, citizenMessage], loading: true, error: null }));

    try {
      const response = await fetch(`${API_URL}/chat/query`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId: get().sessionId, message: trimmed })
      });
      if (!response.ok) throw new Error('No se pudo consultar el servicio municipal.');
      const data = (await response.json()) as ChatResponse;
      const assistantMessage: ChatMessage = { id: createSessionId(), role: 'assistant', text: data.message, response: data };
      set((state) => ({ messages: [...state.messages, assistantMessage], loading: false }));
    } catch {
      set({ loading: false, error: 'No se pudo conectar con el asistente municipal. Intenta nuevamente.' });
    }
  }
}));
