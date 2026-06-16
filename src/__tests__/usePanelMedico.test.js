import { renderHook, act, waitFor } from '@testing-library/react';
import { usePanelMedico } from '../hooks/usePanelMedico';
import { api } from '../services/apiClient';

jest.mock('../services/apiClient');

describe('usePanelMedico', () => {
  afterEach(() => jest.clearAllMocks());

  test('carga el panel con estudios urgentes', async () => {
    api.panelMedico.mockResolvedValue({
      estudiosUrgentes: [{ id: 1, tipoEstudio: 'Hemograma', pacienteId: 1, estado: 'SOLICITADO' }],
      totalUrgentes: 1,
      requiereAtencion: true,
    });

    const { result } = renderHook(() => usePanelMedico());

    await act(async () => {
      await result.current.cargarPanel();
    });

    await waitFor(() => expect(result.current.panel).not.toBeNull());
    expect(result.current.panel.totalUrgentes).toBe(1);
    expect(result.current.panel.requiereAtencion).toBe(true);
  });
});
