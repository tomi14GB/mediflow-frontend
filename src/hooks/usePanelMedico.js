import { useState, useCallback } from 'react';
import { api } from '../services/apiClient';

// Custom Hook para el panel del medico (estudios urgentes).
export function usePanelMedico() {
  const [panel, setPanel] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  const cargarPanel = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      setPanel(await api.panelMedico());
    } catch (e) {
      setError(e.message);
    } finally {
      setCargando(false);
    }
  }, []);

  return { panel, cargando, error, cargarPanel };
}
