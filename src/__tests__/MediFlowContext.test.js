import React from 'react';
import { render, screen, waitFor, act } from '@testing-library/react';
import { renderHook } from '@testing-library/react';
import { MediFlowProvider, useMediFlow } from '../context/MediFlowContext';
import { api } from '../services/apiClient';

jest.mock('../services/apiClient');

describe('MediFlowContext', () => {
  afterEach(() => jest.clearAllMocks());

  test('useMediFlow lanza error fuera del Provider', () => {
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => renderHook(() => useMediFlow())).toThrow(
      'useMediFlow debe usarse dentro de un MediFlowProvider'
    );
    spy.mockRestore();
  });

  test('cargarPacientes actualiza el estado', async () => {
    api.listarPacientes.mockResolvedValue([{ id: 1, nombre: 'Juan', rut: '1-9' }]);
    const wrapper = ({ children }) => <MediFlowProvider>{children}</MediFlowProvider>;
    const { result } = renderHook(() => useMediFlow(), { wrapper });

    await act(async () => {
      await result.current.cargarPacientes();
    });

    await waitFor(() => expect(result.current.pacientes).toHaveLength(1));
    expect(result.current.pacientes[0].nombre).toBe('Juan');
  });

  test('cargarPacientes captura errores', async () => {
    api.listarPacientes.mockRejectedValue(new Error('falla red'));
    const wrapper = ({ children }) => <MediFlowProvider>{children}</MediFlowProvider>;
    const { result } = renderHook(() => useMediFlow(), { wrapper });

    await act(async () => {
      await result.current.cargarPacientes();
    });

    await waitFor(() => expect(result.current.error).toBe('falla red'));
  });
});
