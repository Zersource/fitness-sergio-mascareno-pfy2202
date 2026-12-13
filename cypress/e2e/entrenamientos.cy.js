// Pruebas E2E: cuatro flujos principales hechos como los haría una persona.
// Los datos llegan desde el backend simulado con MSW (REST para la lista, GraphQL para el detalle).

const menu = () => cy.get('nav[aria-label="Menú principal"]')
const tarjetas = () => cy.get('[data-testid="tarjeta-entrenamiento"]')

describe('Seguimiento de Entrenamientos - Pruebas E2E', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('Flujo 1: revisa los entrenamientos disponibles y recorre el menú', () => {
    cy.contains('h1', 'Entrenamientos disponibles').should('be.visible')
    tarjetas().should('have.length', 6)
    cy.contains('Caminata por intervalos').should('be.visible')
    cy.contains('Duración: 30 minutos').should('be.visible')

    menu().contains('a', 'Mi plan').click()
    cy.location('hash').should('eq', '#/mi-plan')
    cy.contains('Aún no registras entrenamientos').should('be.visible')

    menu().contains('a', 'Entrenamientos').click()
    tarjetas().should('have.length', 6)
  })

  it('Flujo 2: ve el detalle con ejercicios, repeticiones y calorías', () => {
    cy.get('a[aria-label="Ver detalle de Fuerza de tren inferior"]').click()

    cy.location('hash').should('eq', '#/entrenamientos/tren-inferior')
    cy.title().should('eq', 'Fuerza de tren inferior | Seguimiento de Entrenamientos')
    cy.contains('h1', 'Fuerza de tren inferior').should('be.visible')
    cy.contains('260 kcal').should('be.visible')
    cy.get('table tbody tr').should('have.length', 3)
    cy.contains('tr', 'Sentadillas').should('contain', '12 repeticiones')

    cy.contains('a', 'Todos los entrenamientos').click()
    cy.contains('h1', 'Entrenamientos disponibles').should('be.visible')
  })

  it('Flujo 3: registra un entrenamiento en el plan y hace el seguimiento', () => {
    cy.get('a[aria-label="Ver detalle de Movilidad general"]').click()
    cy.contains('button', 'Registrar en mi plan').click()
    cy.contains('Este entrenamiento está en tu plan.').should('be.visible')

    menu().contains('a', 'Mi plan (1)').click()
    cy.contains('Completados: 0 de 1').should('be.visible')
    cy.get('input[aria-label="Completado: Movilidad general"]').check()
    cy.contains('Completados: 1 de 1').should('be.visible')

    // El plan se conserva al recargar la página
    cy.reload()
    cy.contains('Completados: 1 de 1').should('be.visible')

    cy.get('button[aria-label="Quitar Movilidad general"]').click()
    cy.contains('Aún no registras entrenamientos').should('be.visible')
  })

  it('Flujo 4: se recupera de un entrenamiento y de una dirección que no existen', () => {
    cy.visit('/#/entrenamientos/nadar')
    cy.get('[role="alert"]').should('contain', 'Entrenamiento no encontrado').and('contain', 'nadar')
    cy.contains('a', 'Ver todos los entrenamientos').click()
    tarjetas().should('have.length', 6)

    cy.visit('/#/pagina-que-no-existe')
    cy.contains('h1', 'Página no encontrada').should('be.visible')
    cy.contains('a', 'Volver al inicio').click()
    cy.contains('h1', 'Entrenamientos disponibles').should('be.visible')
  })
})
