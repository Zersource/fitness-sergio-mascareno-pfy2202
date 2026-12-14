// Error de la API con un mensaje pensado para mostrárselo a la persona.
export class ErrorApi extends Error {
  constructor(mensaje, { tipo = 'desconocido', estado = null } = {}) {
    super(mensaje)
    this.name = 'ErrorApi'
    this.tipo = tipo
    this.estado = estado
  }
}
