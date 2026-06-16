import React, { createContext, useContext, useState, useCallback } from 'react';
import { api } from '../services/apiClient';

// Patron Provider: centraliza el estado global del portal y aisla
// el acceso al BFF del resto de los componentes.
const MediFlowContext = createContext(null);

export function MediFlowProvider({ children }) {
  const [pacientes, setPacientes] = useState([]);
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(false);

  const cargarPacientes = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      setPacientes(await api.listarPacientes());
    } catch (e) {
      setError(e.message);
    } finally {
      setCargando(false);
    }
  }, []);

  const valor = { pacientes, cargarPacientes, cargando, error, setError };

  return (
    <MediFlowContext.Provider value={valor}>
      {children}
    </MediFlowContext.Provider>
  );
}

// Hook de acceso al contexto (lanza error si se usa fuera del Provider).
export function useMediFlow() {
  const ctx = useContext(MediFlowContext);
  if (!ctx) {
    throw new Error('useMediFlow debe usarse dentro de un MediFlowProvider');
  }
  return ctx;
}
