/**
 * Controlador HTTP del módulo de inmuebles.
 */
class InmuebleControlador {
  /**
   * @param {import('../services/InmuebleServicio')} inmuebleServicio
   */
  constructor(inmuebleServicio) {
    this.inmuebleServicio = inmuebleServicio;
  }

  /**
   * GET /api/inmuebles
   * @param {import('express').Request} solicitud
   * @param {import('express').Response} respuesta
   */
  listar = (solicitud, respuesta) => {
    const inmuebles = this.inmuebleServicio.listar({
      zona: solicitud.query.zona,
      tipo: solicitud.query.tipo,
      operacion: solicitud.query.operacion,
      precioMaximo: solicitud.query.precioMaximo,
    });
    respuesta.json({ total: inmuebles.length, inmuebles });
  };

  /**
   * GET /api/inmuebles/:id
   * @param {import('express').Request} solicitud
   * @param {import('express').Response} respuesta
   */
  obtener = (solicitud, respuesta) => {
    const inmueble = this.inmuebleServicio.obtenerPorId(solicitud.params.id);
    if (!inmueble) {
      respuesta.status(404).json({ mensaje: "Inmueble no encontrado." });
      return;
    }
    respuesta.json(inmueble);
  };
}

module.exports = InmuebleControlador;
