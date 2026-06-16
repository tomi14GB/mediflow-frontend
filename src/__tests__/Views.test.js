import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import PacienteView from '../components/PacienteView';
import MedicoView from '../components/MedicoView';
import { MediFlowProvider } from '../context/MediFlowContext';
import { api } from '../services/apiClient';

jest.mock('../services/apiClient');

describe('PacienteView', () => {
  afterEach(() => jest.clearAllMocks());

  test('lista pacientes y carga la ficha al hacer click', async () => {
    api.listarPacientes.mockResolvedValue([{ id: 1, nombre: 'Juan', rut: '1-9' }]);
    api.fichaPaciente.mockResolvedValue({
      paciente: { nombre: 'Juan' },
      resumen: { totalRegistrosClinicos: 2, totalSolicitudes: 1, solicitudesUrgentes: 1 },
    });

    render(
      <MediFlowProvider>
        <PacienteView />
      </MediFlowProvider>
    );

    await waitFor(() => screen.getByText(/Juan/));
    fireEvent.click(screen.getByText('Ver ficha'));
    await waitFor(() => screen.getByText(/Ficha de Juan/));
    expect(screen.getByText(/Registros clinicos: 2/)).toBeTruthy();
  });
});

describe('MedicoView', () => {
  afterEach(() => jest.clearAllMocks());

  test('muestra el panel de estudios urgentes', async () => {
    api.panelMedico.mockResolvedValue({
      estudiosUrgentes: [{ id: 1, tipoEstudio: 'Hemograma', pacienteId: 1, estado: 'SOLICITADO' }],
      totalUrgentes: 1,
      requiereAtencion: true,
    });

    render(<MedicoView />);

    await waitFor(() => screen.getByText(/Estudios urgentes pendientes: 1/));
    expect(screen.getByText(/Hemograma/)).toBeTruthy();
  });
});
