// Datos del backend simulado.

// Lo que entrega la API REST: el listado de entrenamientos.
export const entrenamientos = [
  { id: 'caminata-intervalos', titulo: 'Caminata por intervalos', duracion: 30, categoria: 'Cardio' },
  { id: 'bicicleta-estatica', titulo: 'Bicicleta estática', duracion: 40, categoria: 'Cardio' },
  { id: 'tren-superior', titulo: 'Fuerza de tren superior', duracion: 45, categoria: 'Fuerza' },
  { id: 'tren-inferior', titulo: 'Fuerza de tren inferior', duracion: 45, categoria: 'Fuerza' },
  { id: 'movilidad-general', titulo: 'Movilidad general', duracion: 20, categoria: 'Flexibilidad' },
  { id: 'estiramientos', titulo: 'Estiramientos guiados', duracion: 15, categoria: 'Flexibilidad' },
]

const ejercicio = (nombre, series, repeticiones) => ({ nombre, series, repeticiones })

// Lo que entrega la API GraphQL: el detalle de cada entrenamiento.
export const detalles = {
  'caminata-intervalos': {
    caloriasQuemadas: 180,
    ejercicios: [ejercicio('Caminata suave', 1, '5 minutos'), ejercicio('Caminata rápida', 6, '2 minutos'), ejercicio('Caminata de recuperación', 6, '2 minutos')],
  },
  'bicicleta-estatica': {
    caloriasQuemadas: 300,
    ejercicios: [ejercicio('Pedaleo suave', 1, '10 minutos'), ejercicio('Pedaleo con resistencia', 4, '5 minutos'), ejercicio('Vuelta a la calma', 1, '10 minutos')],
  },
  'tren-superior': {
    caloriasQuemadas: 220,
    ejercicios: [ejercicio('Flexiones de brazos', 3, '10 repeticiones'), ejercicio('Remo con mancuernas', 3, '12 repeticiones'), ejercicio('Press de hombros', 3, '10 repeticiones')],
  },
  'tren-inferior': {
    caloriasQuemadas: 260,
    ejercicios: [ejercicio('Sentadillas', 3, '12 repeticiones'), ejercicio('Estocadas', 3, '10 repeticiones'), ejercicio('Elevación de talones', 3, '15 repeticiones')],
  },
  'movilidad-general': {
    caloriasQuemadas: 70,
    ejercicios: [ejercicio('Círculos de hombros', 2, '10 repeticiones'), ejercicio('Rotación de tronco', 2, '10 repeticiones'), ejercicio('Movilidad de cadera', 2, '8 repeticiones')],
  },
  estiramientos: {
    caloriasQuemadas: 50,
    ejercicios: [ejercicio('Estiramiento de isquiotibiales', 2, '30 segundos'), ejercicio('Estiramiento de cuádriceps', 2, '30 segundos'), ejercicio('Estiramiento de pectorales', 2, '30 segundos')],
  },
}
