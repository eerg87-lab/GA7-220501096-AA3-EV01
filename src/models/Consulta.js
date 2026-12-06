/**
 * Entidad Consulta: mensaje o pedido de visita que llega
 * desde el sitio público de Evafirst al panel OLDDEUS.
 */
class Consulta {
  /**
   * @param {object} datos
   * @param {number} [datos.id]
   * @param {string} datos.nombre
   * @param {string} datos.correo
   * @param {string} [datos.telefono]
   * @param {string} datos.motivo
   * @param {string} datos.mensaje
   * @param {string|null} [datos.inmuebleId]
   * @param {string} [datos.creadoEn]
   */
  constructor(datos) {
    this.id = datos.id || null;
    this.nombre = String(datos.nombre || "").trim();
    this.correo = String(datos.correo || "").trim().toLowerCase();
    this.telefono = String(datos.telefono || "").trim();
    this.motivo = String(datos.motivo || "").trim();
    this.mensaje = String(datos.mensaje || "").trim();
    this.inmuebleId = datos.inmuebleId || null;
    this.creadoEn = datos.creadoEn || new Date().toISOString();
  }

  /** @returns {string} */
  getNombre() {
    return this.nombre;
  }

  /** @returns {string} */
  getMotivo() {
    return this.motivo;
  }

  /**
   * Valida los campos mínimos antes de guardar la consulta.
   * @returns {{ valido: boolean, errores: string[] }}
   */
  validar() {
    const errores = [];
    if (!this.nombre) {
      errores.push("El nombre es obligatorio.");
    }
    if (!this.correo || !this.correo.includes("@")) {
      errores.push("El correo no es válido.");
    }
    if (!this.motivo) {
      errores.push("El motivo es obligatorio.");
    }
    if (!this.mensaje) {
      errores.push("El mensaje es obligatorio.");
    }
    return { valido: errores.length === 0, errores };
  }

  /** Serializa la consulta para respuestas JSON. */
  toJSON() {
    return {
      id: this.id,
      nombre: this.nombre,
      correo: this.correo,
      telefono: this.telefono,
      motivo: this.motivo,
      mensaje: this.mensaje,
      inmuebleId: this.inmuebleId,
      creadoEn: this.creadoEn,
    };
  }
}

module.exports = Consulta;
