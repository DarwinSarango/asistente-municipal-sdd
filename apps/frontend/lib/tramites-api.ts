'use client';

export interface TramiteAdmin {
  id: string;
  nombre: string;
  descripcion: string;
  costo: string;
  horario: string;
  tiempoEstimado: string;
  activo: boolean;
  requisitos: Array<{ descripcion: string; obligatorio: boolean }>;
  keywords: Array<{ valor: string; peso: number }>;
}

export type TramiteInput = Omit<TramiteAdmin, 'id'>;

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers }
  });
  if (!response.ok) throw new Error(await response.text());
  return response.json() as Promise<T>;
}

export const tramitesApi = {
  list: () => request<TramiteAdmin[]>('/tramites'),
  create: (payload: TramiteInput) => request<TramiteAdmin>('/tramites', { method: 'POST', body: JSON.stringify(payload) }),
  update: (id: string, payload: TramiteInput) => request<TramiteAdmin>(`/tramites/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  remove: (id: string) => request<TramiteAdmin>(`/tramites/${id}`, { method: 'DELETE' })
};
