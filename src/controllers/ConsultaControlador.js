/**
 * Controlador HTTP de consultas / leads.
 */
class ConsultaControlador {
  /**
   * @param {import('../services/ConsultaServicio')} consultaServicio
   */
  constructor(consultaServicio) {
    this.consultaServicio = consultaServicio;
  }

  /**
   * POST /api/consultas
   * @param {import('express').Request} solicitud
   * @param {import('express').Response} respuesta
   */
  crear = (solicitud, respuesta) => {
    const resultado = this.consultaServicio.registrar(solicitud.body || {});
    if (!resultado.ok) {
      respuesta.status(400).json({ mensaje: "No se pudo registrar la consulta.", errores: resultado.errores });
      return;
    }
    respuesta.status(201).json({
      mensaje: "Consulta registrada. El asesor la verá en OLDDEUS.",
      consulta: resultado.consulta,
    });
  };

  /**
   * GET /api/consultas
   * @param {import('express').Request} solicitud
   * @param {import('express').Response} respuesta
   */
  listar = (solicitud, respuesta) => {
    const consultas = this.consultaServicio.listar();
    respuesta.json({ total: consultas.length, consultas });
  };
}

module.exports = ConsultaControlador;
