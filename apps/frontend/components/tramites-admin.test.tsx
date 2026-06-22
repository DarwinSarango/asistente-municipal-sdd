import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TramitesAdmin } from './tramites-admin';

const tramites = [
  {
    id: 'pago-predial',
    nombre: 'Pago predial',
    descripcion: 'Pago anual',
    costo: 'Según avalúo',
    horario: '08h00',
    tiempoEstimado: 'Inmediato',
    activo: true,
    requisitos: [{ descripcion: 'Número de predio', obligatorio: true }],
    keywords: [{ valor: 'predial', peso: 1 }]
  },
  {
    id: 'tramite-inactivo',
    nombre: 'Trámite inactivo',
    descripcion: 'No disponible',
    costo: 'N/A',
    horario: 'N/A',
    tiempoEstimado: 'N/A',
    activo: false,
    requisitos: [{ descripcion: 'Solicitud', obligatorio: true }],
    keywords: [{ valor: 'inactivo', peso: 1 }]
  }
];

describe('TramitesAdmin', () => {
  beforeEach(() => {
    jest.restoreAllMocks();
    global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => tramites });
  });

  it('renderiza la UI administrativa', async () => {
    render(<TramitesAdmin />);
    expect(screen.getByRole('heading', { name: 'Administración de trámites municipales' })).toBeInTheDocument();
    expect(await screen.findByText('Pago predial')).toBeInTheDocument();
  });

  it('lista tramites activos e inactivos', async () => {
    render(<TramitesAdmin />);
    expect(await screen.findByText('Trámite inactivo')).toBeInTheDocument();
    expect(screen.getAllByText('Activo').length).toBeGreaterThan(0);
    expect(screen.getByText('Inactivo')).toBeInTheDocument();
  });

  it('crea tramite desde formulario', async () => {
    mockSequence(tramites, { id: 'nuevo', ...tramites[0], nombre: 'Nuevo trámite' }, tramites);
    render(<TramitesAdmin />);
    await screen.findByText('Pago predial');
    await fillForm('Nuevo trámite');
    await userEvent.click(screen.getByRole('button', { name: 'Crear' }));
    await waitFor(() => expect(global.fetch).toHaveBeenCalledWith(expect.stringContaining('/tramites'), expect.objectContaining({ method: 'POST' })));
  });

  it('edita tramite existente', async () => {
    mockSequence(tramites, { ...tramites[0], nombre: 'Pago predial actualizado' }, tramites);
    render(<TramitesAdmin />);
    await screen.findByText('Pago predial');
    await userEvent.click(screen.getAllByRole('button', { name: 'Editar' })[0]);
    await userEvent.clear(screen.getByLabelText('Nombre'));
    await userEvent.type(screen.getByLabelText('Nombre'), 'Pago predial actualizado');
    await userEvent.click(screen.getByRole('button', { name: 'Actualizar' }));
    await waitFor(() => expect(global.fetch).toHaveBeenCalledWith(expect.stringContaining('/tramites/pago-predial'), expect.objectContaining({ method: 'PUT' })));
  });

  it('realiza borrado logico desde UI', async () => {
    mockSequence(tramites, { ...tramites[0], activo: false }, tramites);
    render(<TramitesAdmin />);
    await screen.findByText('Pago predial');
    await userEvent.click(screen.getAllByRole('button', { name: 'Eliminar' })[0]);
    await waitFor(() => expect(global.fetch).toHaveBeenCalledWith(expect.stringContaining('/tramites/pago-predial'), expect.objectContaining({ method: 'DELETE' })));
  });

  it('muestra error de validacion sin perder datos del formulario', async () => {
    (global.fetch as jest.Mock)
      .mockResolvedValueOnce({ ok: true, json: async () => tramites })
      .mockResolvedValueOnce({ ok: false, text: async () => 'Bad Request' });
    render(<TramitesAdmin />);
    await screen.findByText('Pago predial');
    await fillForm('Trámite con error');
    await userEvent.click(screen.getByRole('button', { name: 'Crear' }));
    expect(await screen.findByText(/No se pudo guardar/i)).toBeInTheDocument();
    expect(screen.getByLabelText('Nombre')).toHaveValue('Trámite con error');
  });
});

async function fillForm(nombre: string) {
  await userEvent.clear(screen.getByLabelText('Nombre'));
  await userEvent.type(screen.getByLabelText('Nombre'), nombre);
  await userEvent.type(screen.getByLabelText('Descripción'), 'Descripción municipal');
  await userEvent.type(screen.getByLabelText('Costo'), 'USD 10');
  await userEvent.type(screen.getByLabelText('Horario'), '08h00');
  await userEvent.type(screen.getByLabelText('Tiempo estimado'), '2 días');
  await userEvent.clear(screen.getByLabelText('Requisitos'));
  await userEvent.type(screen.getByLabelText('Requisitos'), 'Solicitud');
  await userEvent.clear(screen.getByLabelText('Palabras clave'));
  await userEvent.type(screen.getByLabelText('Palabras clave'), 'nuevo');
}

function mockSequence(...responses: unknown[]) {
  (global.fetch as jest.Mock).mockReset();
  for (const response of responses) {
    (global.fetch as jest.Mock).mockResolvedValueOnce({ ok: true, json: async () => response });
  }
}
