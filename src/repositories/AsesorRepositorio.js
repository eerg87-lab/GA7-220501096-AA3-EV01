const Asesor = require("../models/Asesor");

/**
 * Acceso a los asesores que usan el panel OLDDEUS.
 */
class AsesorRepositorio {
  /**
   * @param {import('better-sqlite3').Database} baseDatos
   */
  constructor(baseDatos) {
    this.baseDatos = baseDatos;
  }

  /**
   * @param {string} correo
   * @returns {Asesor|null}
   */
  buscarPorCorreo(correo) {
    const fila = this.baseDatos
      .prepare("SELECT * FROM asesores WHERE correo = ?")
      .get(String(correo || "").trim().toLowerCase());
    return fila ? this.#mapear(fila) : null;
  }

  /**
   * @param {object} fila
   * @returns {Asesor}
   */
  #mapear(fila) {
    return new Asesor({
      id: fila.id,
      nombre: fila.nombre,
      correo: fila.correo,
      clave: fila.clave,
    });
  }
}

module.exports = AsesorRepositorio;
