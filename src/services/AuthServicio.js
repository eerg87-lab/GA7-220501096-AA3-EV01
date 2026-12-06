/**
 * Autenticación básica del asesor para el panel OLDDEUS.
 */
class AuthServicio {
  /**
   * @param {import('../repositories/AsesorRepositorio')} asesorRepositorio
   */
  constructor(asesorRepositorio) {
    this.asesorRepositorio = asesorRepositorio;
  }

  /**
   * Valida correo y clave del asesor de demostración.
   * @param {string} correo
   * @param {string} clave
   * @returns {{ ok: boolean, asesor?: object, mensaje?: string }}
   */
  iniciarSesion(correo, clave) {
    const asesor = this.asesorRepositorio.buscarPorCorreo(correo);
    if (!asesor || !asesor.validarClave(clave)) {
      return { ok: false, mensaje: "Correo o contraseña incorrectos." };
    }
    return { ok: true, asesor: asesor.toJSON() };
  }
}

module.exports = AuthServicio;
