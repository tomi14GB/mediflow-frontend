import React, { useEffect } from 'react';
import { usePanelMedico } from '../hooks/usePanelMedico';

// Vista del medico: muestra el panel de estudios urgentes pendientes.
export default function MedicoView() {
  const { panel, cargarPanel, cargando, error } = usePanelMedico();

  useEffect(() => {
    cargarPanel();
  }, [cargarPanel]);

  return (
    <section>
      <h2>Panel del medico</h2>
      {cargando && <p>Cargando panel...</p>}
      {error && <p className="error">Error: {error}</p>}

      {panel && (
        <div className={panel.requiereAtencion ? 'alerta' : ''}>
          <p>Estudios urgentes pendientes: {panel.totalUrgentes}</p>
          <ul>
            {panel.estudiosUrgentes.map((e) => (
              <li key={e.id}>
                {e.tipoEstudio} — paciente {e.pacienteId} ({e.estado})
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
