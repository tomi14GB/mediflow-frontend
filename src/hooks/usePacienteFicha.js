import { useState, useCallback } from 'react';
import { api } from '../services/apiClient';

// Custom Hook que encapsula la logica de carga de la ficha integral
// de un paciente desde el BFF. Aisla la logica del componente de UI.
export function usePacienteFicha() {
  const [ficha, setFicha] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  const cargarFicha = useCallback(async (pacienteId) => {
    setCargando(true);
    setError(null);
    setFicha(null);
    try {
      const data = await api.fichaPaciente(pacienteId);
      setFicha(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setCargando(false);
    }
  }, []);

  return { ficha, cargando, error, cargarFicha };
}
