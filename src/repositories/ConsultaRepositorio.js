const Consulta = require("../models/Consulta");

/**
 * Persistencia de consultas/leads del sitio Evafirst.
 */
class ConsultaRepositorio {
  /**
   * @param {import('../config/baseDatos').BaseDatosSqlite} baseDatos
   */
  constructor(baseDatos) {
    this.baseDatos = baseDatos;
  }

  /**
   * @returns {Consulta[]}
   */
  listarTodas() {
    const filas = this.baseDatos
      .prepare("SELECT * FROM consultas ORDER BY id DESC")
      .all();
    return filas.map((fila) => this.#mapear(fila));
  }

  /**
   * Inserta una consulta nueva y persiste el archivo SQLite.
   * @param {Consulta} consulta
   * @returns {Consulta}
   */
  guardar(consulta) {
    const resultado = this.baseDatos
      .prepare(
        `INSERT INTO consultas (nombre, correo, telefono, motivo, mensaje, inmueble_id, creado_en)
         VALUES (?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        consulta.nombre,
        consulta.correo,
        consulta.telefono,
        consulta.motivo,
        consulta.mensaje,
        consulta.inmuebleId,
        consulta.creadoEn
      );

    this.baseDatos.guardar();

    return new Consulta({
      ...consulta.toJSON(),
      id: Number(resultado.lastInsertRowid),
    });
  }

  /**
   * @param {object} fila
   * @returns {Consulta}
   */
  #mapear(fila) {
    return new Consulta({
      id: fila.id,
      nombre: fila.nombre,
      correo: fila.correo,
      telefono: fila.telefono,
      motivo: fila.motivo,
      mensaje: fila.mensaje,
      inmuebleId: fila.inmueble_id,
      creadoEn: fila.creado_en,
    });
  }
}

module.exports = ConsultaRepositorio;
