import { renderHook, act, waitFor } from '@testing-library/react';
import { usePacienteFicha } from '../hooks/usePacienteFicha';
import { api } from '../services/apiClient';

jest.mock('../services/apiClient');

describe('usePacienteFicha', () => {
  afterEach(() => jest.clearAllMocks());

  test('carga la ficha correctamente', async () => {
    api.fichaPaciente.mockResolvedValue({
      paciente: { nombre: 'Juan' },
      resumen: { totalRegistrosClinicos: 2, totalSolicitudes: 1, solicitudesUrgentes: 1 },
    });

    const { result } = renderHook(() => usePacienteFicha());

    await act(async () => {
      await result.current.cargarFicha(1);
    });

    await waitFor(() => expect(result.current.ficha).not.toBeNull());
    expect(result.current.ficha.paciente.nombre).toBe('Juan');
    expect(result.current.error).toBeNull();
  });

  test('captura el error cuando el BFF falla', async () => {
    api.fichaPaciente.mockRejectedValue(new Error('Paciente no encontrado'));

    const { result } = renderHook(() => usePacienteFicha());

    await act(async () => {
      await result.current.cargarFicha(99);
    });

    await waitFor(() => expect(result.current.error).not.toBeNull());
    expect(result.current.error).toBe('Paciente no encontrado');
    expect(result.current.ficha).toBeNull();
  });
});
