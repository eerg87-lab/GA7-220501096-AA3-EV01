/**
 * Controlador HTTP de autenticación del asesor.
 */
class AuthControlador {
  /**
   * @param {import('../services/AuthServicio')} authServicio
   */
  constructor(authServicio) {
    this.authServicio = authServicio;
  }

  /**
   * POST /api/auth/login
   * @param {import('express').Request} solicitud
   * @param {import('express').Response} respuesta
   */
  login = (solicitud, respuesta) => {
    const { correo, clave } = solicitud.body || {};
    const resultado = this.authServicio.iniciarSesion(correo, clave);
    if (!resultado.ok) {
      respuesta.status(401).json({ mensaje: resultado.mensaje });
      return;
    }
    respuesta.json({
      mensaje: "Sesión iniciada en el panel OLDDEUS.",
      asesor: resultado.asesor,
    });
  };
}

module.exports = AuthControlador;
