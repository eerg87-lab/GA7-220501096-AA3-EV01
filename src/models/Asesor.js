/**
 * Entidad Asesor: usuario que inicia sesión en el panel OLDDEUS
 * para atender las consultas del sitio Evafirst.
 */
class Asesor {
  /**
   * @param {object} datos
   * @param {number} [datos.id]
   * @param {string} datos.nombre
   * @param {string} datos.correo
   * @param {string} datos.clave
   */
  constructor(datos) {
    this.id = datos.id || null;
    this.nombre = datos.nombre;
    this.correo = String(datos.correo || "").trim().toLowerCase();
    this.clave = datos.clave;
  }

  /** @returns {string} */
  getNombre() {
    return this.nombre;
  }

  /** @returns {string} */
  getCorreo() {
    return this.correo;
  }

  /**
   * Compara la clave recibida con la almacenada (demostración académica).
   * @param {string} claveIngresada
   * @returns {boolean}
   */
  validarClave(claveIngresada) {
    return this.clave === String(claveIngresada || "");
  }

  /** Datos seguros para devolver al cliente (sin la clave). */
  toJSON() {
    return {
      id: this.id,
      nombre: this.nombre,
      correo: this.correo,
    };
  }
}

module.exports = Asesor;
