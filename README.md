# Seguimiento de Entrenamientos

Actividad sumativa "Desarrollando componentes frontend con calidad en el código", semana 8. Desarrollo Frontend II (PFY2202), Duoc UC.

Autor: Sergio Mascareño Luna.

Repositorio: https://github.com/Zersource/fitness-sergio-mascareno-pfy2202

## Descripción

Aplicación en React para registrar y seguir un plan de ejercicio:

- **Entrenamientos:** lista con título, duración y categoría (cardio, fuerza, flexibilidad), desde una API REST simulada.
- **Detalle:** ejercicios, series, repeticiones y calorías quemadas, desde una API GraphQL simulada.
- **Mi plan:** registrar un entrenamiento, marcarlo como completado, ver el avance y quitarlo. El plan se guarda en el navegador.

Los datos son simulados con MSW; no hay un servidor real.

Tecnologías: HTML, CSS, JavaScript, React 19, Vite, React Router 6 y Apollo Client.

## Cómo ejecutarlo

Requiere Node.js 20.19 o superior.

```bash
npm install               # instala las dependencias, incluido Cypress
npm start                 # abre la aplicación en http://localhost:5173
npm test                  # pruebas unitarias e integradas
npm run test:coverage     # las mismas pruebas, con la cobertura
npm run lint              # revisión del código con ESLint
npm run test:e2e          # levanta la aplicación y ejecuta las pruebas E2E
```

Si npm no ejecuta los scripts de instalación, instala Cypress con `npx cypress install`.

El puerto 5173 debe estar libre. Para ver las pruebas E2E en el navegador: `npm start` en una terminal y `npm run cy:open` en otra.

## Pruebas unitarias (Jest, React Testing Library y MSW)

Cada archivo `*.test.js(x)` está junto al código que prueba. MSW responde las dos integraciones (REST y GraphQL) y un pedido sin respuesta simulada hace fallar la prueba.

| Carpeta | Qué se comprueba |
|---|---|
| `src/api` | Respuestas correctas de REST y GraphQL, errores HTTP, de red, de formato, tiempo máximo y cancelación |
| `src/context` | Carga de entrenamientos; registrar, completar y quitar del plan |
| `src/components` | Menú, tarjetas, tabla de ejercicios, botón de registro, carga y errores |
| `src/pages` | Listado, detalle, seguimiento del plan, reintentos y página no encontrada |
| `src/utils`, `src/hooks` | Guardado del plan y título de la pestaña |
| `src/App.test.jsx` | Recorrido completo por la aplicación |

### Cobertura

17 archivos y 42 pruebas.

| Sentencias | Funciones | Líneas | Ramas |
|---|---|---|---|
| 99,38 % | 100 % | 100 % | 94,28 % |

Jest falla si sentencias, funciones o líneas bajan del 90 %. Quedan fuera de la medición `main.jsx` (arranque), los datos y el servidor simulado (`src/mocks/`) y los archivos de apoyo de las pruebas.

## Pruebas E2E (Cypress)

Están en `cypress/e2e/entrenamientos.cy.js`:

| Flujo | Qué hace la persona | Qué se comprueba |
|---|---|---|
| 1. Revisar la lista | Recorre el menú | Llegan los 6 entrenamientos con su duración |
| 2. Ver un detalle | Abre "Fuerza de tren inferior" y regresa | Ejercicios, repeticiones y calorías |
| 3. Seguir el plan | Registra, completa, recarga y quita | El avance cambia y se conserva al recargar |
| 4. Recuperarse de errores | Abre un entrenamiento y una dirección que no existen | Mensaje de error y salida hacia la lista |

## Linting (ESLint)

La configuración está en `eslint.config.mjs`: reglas recomendadas de JavaScript, reglas de los hooks de React, reglas de Cypress y `capitalized-comments` (los comentarios comienzan con mayúscula). `npm run lint` no admite errores ni advertencias.
