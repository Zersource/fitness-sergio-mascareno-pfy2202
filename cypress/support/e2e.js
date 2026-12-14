// Comandos reutilizables de las pruebas E2E. Buscan por atributos accesibles o data-testid,
// así un cambio de estilos no rompe las pruebas.
// Las respuestas del backend no se definen aquí: las entrega MSW desde la aplicación (src/mocks/).

Cypress.Commands.add('tarjetas', () => cy.get('[data-testid="tarjeta-entrenamiento"]'))

Cypress.Commands.add('irDesdeElMenu', (nombre) => {
  cy.get('nav[aria-label="Menú principal"]').contains('a', nombre).click()
})

Cypress.Commands.add('verDetalle', (titulo) => {
  cy.get(`a[aria-label="Ver detalle de ${titulo}"]`).click()
})
