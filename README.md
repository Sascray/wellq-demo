# WellQ · Demo clínica con wearables

Demo funcional de la plataforma WellQ: panel médico, perfil clínico del paciente y smartwatch con datos simulados en tiempo real.

## Estructura

- `dashboard.html` — Panel médico con métricas, alertas, búsqueda, filtros y acceso a cada paciente.
- `paciente.html` — Perfil dinámico del paciente (`?id=P-001`), gráfico de frecuencia cardíaca, historial, dispositivo y exportación de reportes.
- `smartwatch.html` — Demo interactiva del wearable (`?id=P-001`): pantallas de inicio, corazón y actividad, ECG animado y actualización en vivo.
- `assets/css/styles.css` — Sistema de diseño compartido (escritorio y móvil).
- `assets/js/data.js` — Datos de pacientes, métricas, series temporales y utilidades.
- `assets/js/app.js` — Interacciones compartidas: menú móvil, notificaciones, modales, toasts y descargas.

## Funcionalidades

- Navegación real entre las tres pantallas conservando el paciente seleccionado.
- Buscador y filtros por estado (todos, alertas, atención, estables).
- Alertas clínicas con acceso directo al perfil del paciente.
- Exportación de resumen y reportes clínicos en CSV.
- Pestañas de resumen, historial y dispositivo con preferencias persistentes.
- Smartwatch con selector de paciente, pausa de la simulación y datos actualizados cada 2 segundos.
- Diseño responsive con menú lateral en móvil y respeto por `prefers-reduced-motion`.

## Navegación

`Dashboard → Perfil del paciente → Smartwatch`

También se puede abrir directamente:

- `paciente.html?id=P-004`
- `smartwatch.html?id=P-008`

## Despliegue en Vercel

1. Sube los archivos a un repositorio de GitHub.
2. Importa el repositorio en Vercel.
3. No requiere build: es un sitio estático.
4. Deploy.

Los datos son simulados y solo tienen fines demostrativos. No sustituyen el criterio clínico.
