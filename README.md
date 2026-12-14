# Seguimiento de Entrenamientos

Semana 8, actividad sumativa "Desarrollando componentes frontend con calidad en el código".
Desarrollo Frontend II (PFY2202), Duoc UC.

Autor: Sergio Mascareño Luna.

Repositorio: https://github.com/Zersource/fitness-sergio-mascareno-pfy2202

## Descripción

Es una aplicación en React para registrar y seguir un plan de ejercicio. Tiene tres partes:

- **Entrenamientos:** la lista con título, duración y categoría (cardio, fuerza, flexibilidad), desde una API REST simulada.
- **Detalle:** los ejercicios, series, repeticiones y calorías quemadas, desde una API GraphQL simulada.
- **Mi plan:** permite marcar como completado lo que registraste, ver el avance y quitar entrenamientos. El plan se guarda en el navegador.

No hay un servidor real: los datos son simulados con MSW.

Tecnologías: HTML, CSS, JavaScript, React 19, Vite, React Router 7 (paquete `react-router`) y Apollo Client.

## Decisiones que tomé

- **Registrar un plan:** se hace desde el detalle de cada entrenamiento, con el botón "Registrar en mi plan". La aplicación no crea entrenamientos nuevos: la lista viene de la API.
- **Vite:** mantengo la base de las entregas anteriores. Por eso ESLint se configura en `eslint.config.mjs` y no en `package.json`.
- **Errores:** si una API falla o demora más de 8 segundos, se muestra un mensaje y la opción de reintentar.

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

Cada archivo `*.test.js(x)` está junto al código que prueba. MSW responde las dos integraciones (REST y GraphQL) y en Jest un pedido sin respuesta simulada falla con error. En el navegador, MSW avisa en la consola.

| Carpeta o archivo | Qué se comprueba |
|---|---|
| `src/api` | Respuestas correctas de REST y GraphQL, errores HTTP, de red y de formato, tiempo máximo y cancelación |
| `src/context` | Carga de entrenamientos; registrar, completar y quitar del plan |
| `src/components` | Menú, tarjetas, tabla de ejercicios, botón de registro, carga y errores |
| `src/pages` | Listado, detalle, seguimiento del plan, reintentos y página no encontrada |
| `src/utils`, `src/hooks` | Guardado del plan y título de la pestaña |
| `src/arranque.test.js`, `src/main.test.jsx` | Activación de MSW, Service Worker, recarga única y punto de entrada |
| `src/App.test.jsx` | Recorrido completo por la aplicación |

### Cobertura

Son 20 archivos con 57 pruebas.

| Sentencias | Funciones | Líneas | Ramas |
|---|---|---|---|
| 99,55 % | 98,66 % | 99,45 % | 93,61 % |

Se mide todo el código de `src/`, incluidos `main.jsx` y el backend simulado. Solo quedan fuera las pruebas y sus dos archivos de apoyo (`setupTests.js` y `utilidadesPrueba.jsx`). Jest falla si sentencias, funciones o líneas bajan del 90 %.

## Pruebas E2E (Cypress)

Están en `cypress/e2e/entrenamientos.cy.js`. Los comandos reutilizables (`cypress/support/e2e.js`) buscan por atributos accesibles o `data-testid`, no por clases de estilo.

| Flujo | Qué hace la persona | Qué se comprueba |
|---|---|---|
| 1. Revisar la lista | Recorre el menú | Llegan los 6 entrenamientos con su duración |
| 2. Ver un detalle | Abre "Fuerza de tren inferior" y regresa | Ejercicios, repeticiones y calorías |
| 3. Seguir el plan | Registra, completa, recarga y quita | El avance cambia y se conserva al recargar |
| 4. Recuperarse de errores | Abre un entrenamiento y una dirección que no existen | Mensaje de error y salida hacia la lista |

## Linting (ESLint)

La configuración está en `eslint.config.mjs`: reglas recomendadas de JavaScript, reglas de React y de sus hooks, accesibilidad (`jsx-a11y`), reglas de Cypress y `capitalized-comments` (los comentarios comienzan con mayúscula). `npm run lint` no admite errores ni advertencias.
