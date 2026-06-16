# Portal MediFlow (Frontend)

SPA en React 18. Estructura la lógica con **Custom Hooks** (`usePacienteFicha`,
`usePanelMedico`) y el **patrón Provider** (`MediFlowContext`) para aislar el
consumo del BFF. Nunca consulta los microservicios directamente.

## Instalación y ejecución

```bash
npm install
npm start          # http://localhost:3000 (proxy al BFF en :8080)
```

## Pruebas

```bash
npm test           # React Testing Library + Jest con cobertura
```

## Estructura
- `src/context/` — Provider y estado global
- `src/hooks/` — Custom Hooks de acceso a datos
- `src/components/` — Vistas (paciente y médico)
- `src/services/apiClient.js` — Cliente HTTP hacia el BFF
