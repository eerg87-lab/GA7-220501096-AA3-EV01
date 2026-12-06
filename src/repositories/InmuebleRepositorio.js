const Inmueble = require("../models/Inmueble");

/**
 * Acceso a datos de inmuebles en SQLite.
 * Separar el repositorio del servicio mantiene el estándar de capas.
 */
class InmuebleRepositorio {
  /**
   * @param {import('better-sqlite3').Database} baseDatos
   */
  constructor(baseDatos) {
    this.baseDatos = baseDatos;
  }

  /**
   * @returns {Inmueble[]}
   */
  listarTodos() {
    const filas = this.baseDatos.prepare("SELECT * FROM inmuebles ORDER BY nombre ASC").all();
    return filas.map((fila) => this.#mapear(fila));
  }

  /**
   * @param {string} id
   * @returns {Inmueble|null}
   */
  buscarPorId(id) {
    const fila = this.baseDatos.prepare("SELECT * FROM inmuebles WHERE id = ?").get(id);
    return fila ? this.#mapear(fila) : null;
  }

  /**
   * Convierte una fila SQL en una entidad Inmueble.
   * @param {object} fila
   * @returns {Inmueble}
   */
  #mapear(fila) {
    return new Inmueble({
      id: fila.id,
      nombre: fila.nombre,
      tipo: fila.tipo,
      operacion: fila.operacion,
      zona: fila.zona,
      precio: fila.precio,
      habitaciones: fila.habitaciones,
      banos: fila.banos,
      area: fila.area,
      parqueadero: fila.parqueadero,
      descripcion: fila.descripcion,
    });
  }
}

module.exports = InmuebleRepositorio;
