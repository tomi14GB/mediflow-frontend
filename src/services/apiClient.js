// Cliente API del frontend. Apunta SIEMPRE al BFF, nunca a los
// microservicios directamente (esa es la funcion del patron BFF).
const BFF_URL = process.env.REACT_APP_BFF_URL || 'http://localhost:8080';

async function request(path, options = {}) {
  const res = await fetch(`${BFF_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.mensaje || `Error ${res.status}`);
  }
  return res.json();
}

export const api = {
  listarPacientes: () => request('/api/pacientes'),
  fichaPaciente: (id) => request(`/api/pacientes/${id}/ficha`),
  panelMedico: () => request('/api/laboratorio/panel-medico'),
  registrarSolicitud: (solicitud) =>
    request('/api/laboratorio/solicitudes', {
      method: 'POST',
      body: JSON.stringify(solicitud),
    }),
};
