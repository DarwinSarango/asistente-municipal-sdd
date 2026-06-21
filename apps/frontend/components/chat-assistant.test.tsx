import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useChatStore } from '../lib/chat-store';
import { ChatAssistant } from './chat-assistant';

describe('ChatAssistant', () => {
  beforeEach(() => {
    jest.restoreAllMocks();
    global.fetch = jest.fn();
    useChatStore.setState({ messages: [], loading: false, error: null, sessionId: 'session-test' });
  });

  it('renderiza la interfaz conversacional inicial', () => {
    render(<ChatAssistant />);
    expect(screen.getByRole('heading', { name: /Asistente virtual/i })).toBeInTheDocument();
    expect(screen.getByLabelText('Consulta municipal')).toBeInTheDocument();
  });

  it('envia consulta valida y muestra requisitos', async () => {
    mockFetch({ type: 'answer', message: 'Para el trámite Patente municipal, los requisitos son:', tramite: { id: 'patente', nombre: 'Patente municipal', descripcion: 'Autorización', costo: 'USD 25', horario: '08h00', tiempoEstimado: '2 días', requisitos: [{ descripcion: 'Copia de cédula', obligatorio: true }] }, options: [], trace: {} });
    render(<ChatAssistant />);
    await userEvent.type(screen.getByLabelText('Consulta municipal'), 'patente municipal');
    await userEvent.click(screen.getByRole('button', { name: 'Enviar' }));
    expect(await screen.findByText('Patente municipal')).toBeInTheDocument();
    expect(screen.getByText('Copia de cédula')).toBeInTheDocument();
  });

  it('muestra saludo amable y orientacion a tramites', async () => {
    mockFetch({ type: 'greeting', message: 'Hola, ¿en qué trámite municipal puedo ayudarte? Puedes consultar sobre pago predial, patente municipal, certificado de no adeudar, permiso de construcción o licencia de funcionamiento.', tramite: null, options: [], trace: {} });
    render(<ChatAssistant />);
    await userEvent.type(screen.getByLabelText('Consulta municipal'), 'hola');
    await userEvent.click(screen.getByRole('button', { name: 'Enviar' }));
    expect(await screen.findByText(/Hola, ¿en qué trámite municipal puedo ayudarte/i)).toBeInTheDocument();
  });

  it('muestra opciones para consulta ambigua', async () => {
    mockFetch({ type: 'clarification', message: 'Aclara el trámite', tramite: null, options: [{ id: 'a', nombre: 'Patente municipal' }], trace: {} });
    render(<ChatAssistant />);
    await userEvent.type(screen.getByLabelText('Consulta municipal'), 'negocio');
    await userEvent.click(screen.getByRole('button', { name: 'Enviar' }));
    expect(await screen.findByText('Patente municipal')).toBeInTheDocument();
  });

  it('muestra mensaje fuera de dominio', async () => {
    mockFetch({ type: 'out_of_domain', message: 'No puedo ayudarte con eso. Solo respondo consultas sobre trámites municipales.', tramite: null, options: [], trace: {} });
    render(<ChatAssistant />);
    await userEvent.type(screen.getByLabelText('Consulta municipal'), 'receta');
    await userEvent.click(screen.getByRole('button', { name: 'Enviar' }));
    expect(await screen.findByText(/No puedo ayudarte con eso/i)).toBeInTheDocument();
  });

  it('muestra tramite no disponible con lista de tramites', async () => {
    mockFetch({
      type: 'not_found',
      message: 'El trámite municipal consultado no está disponible en la base de conocimiento simulada. Puedes consultar uno de los trámites disponibles o contactar atención municipal.',
      tramite: null,
      options: [
        { id: 'actualizacion-catastro', nombre: 'Actualización de catastro' },
        { id: 'certificado-no-adeudar', nombre: 'Certificado de no adeudar' }
      ],
      trace: {}
    });
    render(<ChatAssistant />);
    await userEvent.type(screen.getByLabelText('Consulta municipal'), 'cementerio municipal');
    await userEvent.click(screen.getByRole('button', { name: 'Enviar' }));
    expect(await screen.findByText(/no está disponible/i)).toBeInTheDocument();
    expect(screen.getByText('Actualización de catastro')).toBeInTheDocument();
  });

  it('mantiene el input acotado para evitar crecimiento indefinido', () => {
    render(<ChatAssistant />);
    const textarea = screen.getByLabelText('Consulta municipal');
    expect(textarea).toHaveAttribute('rows', '3');
  });

  it('muestra mensaje de escalamiento', async () => {
    mockFetch({ type: 'escalation', message: 'No fue posible aclarar el trámite después de 3 intentos.', tramite: null, options: [], trace: {} });
    render(<ChatAssistant />);
    await userEvent.type(screen.getByLabelText('Consulta municipal'), 'no entiendo');
    await userEvent.click(screen.getByRole('button', { name: 'Enviar' }));
    expect(await screen.findByText(/3 intentos/i)).toBeInTheDocument();
  });

  it('muestra carga y error de red controlado', async () => {
    (global.fetch as jest.Mock).mockRejectedValue(new Error('network'));
    render(<ChatAssistant />);
    await userEvent.type(screen.getByLabelText('Consulta municipal'), 'patente');
    await userEvent.click(screen.getByRole('button', { name: 'Enviar' }));
    await waitFor(() => expect(screen.getByText(/No se pudo conectar/i)).toBeInTheDocument());
  });
});

function mockFetch(body: unknown) {
  (global.fetch as jest.Mock).mockResolvedValue({ ok: true, json: async () => body });
}
