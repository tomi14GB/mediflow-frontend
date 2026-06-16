import React, { useState } from 'react';
import { MediFlowProvider } from './context/MediFlowContext';
import PacienteView from './components/PacienteView';
import MedicoView from './components/MedicoView';

// Componente raiz. Envuelve toda la app en el Provider y permite
// alternar entre la vista de paciente y la de medico.
export default function App() {
  const [vista, setVista] = useState('paciente');

  return (
    <MediFlowProvider>
      <header>
        <h1>Portal MediFlow</h1>
        <nav>
          <button onClick={() => setVista('paciente')}>Pacientes</button>
          <button onClick={() => setVista('medico')}>Medico</button>
        </nav>
      </header>
      <main>
        {vista === 'paciente' ? <PacienteView /> : <MedicoView />}
      </main>
    </MediFlowProvider>
  );
}
