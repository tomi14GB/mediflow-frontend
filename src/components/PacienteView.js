import React, { useEffect } from 'react';
import { useMediFlow } from '../context/MediFlowContext';
import { usePacienteFicha } from '../hooks/usePacienteFicha';

// Vista del Portal del paciente: lista pacientes y muestra su ficha integral.
export default function PacienteView() {
  const { pacientes, cargarPacientes, cargando, error } = useMediFlow();
  const { ficha, cargarFicha, cargando: cargandoFicha } = usePacienteFicha();

  useEffect(() => {
    cargarPacientes();
  }, [cargarPacientes]);

  return (
    <section>
      <h2>Portal del paciente</h2>
      {cargando && <p>Cargando pacientes...</p>}
      {error && <p className="error">Error: {error}</p>}

      <ul>
        {pacientes.map((p) => (
          <li key={p.id}>
            {p.nombre} ({p.rut}){' '}
            <button onClick={() => cargarFicha(p.id)}>Ver ficha</button>
          </li>
        ))}
      </ul>

      {cargandoFicha && <p>Cargando ficha...</p>}
      {ficha && (
        <div className="ficha">
          <h3>Ficha de {ficha.paciente.nombre}</h3>
          <p>Registros clinicos: {ficha.resumen.totalRegistrosClinicos}</p>
          <p>Solicitudes de laboratorio: {ficha.resumen.totalSolicitudes}</p>
          <p>Estudios urgentes: {ficha.resumen.solicitudesUrgentes}</p>
        </div>
      )}
    </section>
  );
}
