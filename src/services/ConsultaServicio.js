const Consulta = require("../models/Consulta");

/**
 * Registra y consulta los leads del sitio Evafirst.
 */
class ConsultaServicio {
  /**
   * @param {import('../repositories/ConsultaRepositorio')} consultaRepositorio
   * @param {import('../repositories/InmuebleRepositorio')} inmuebleRepositorio
   */
  constructor(consultaRepositorio, inmuebleRepositorio) {
    this.consultaRepositorio = consultaRepositorio;
    this.inmuebleRepositorio = inmuebleRepositorio;
  }

  /**
   * Crea una consulta validada y la guarda en SQLite.
   * @param {object} datos
   * @returns {{ ok: boolean, consulta?: object, errores?: string[] }}
   */
  registrar(datos) {
    const consulta = new Consulta({
      nombre: datos.nombre,
      correo: datos.correo,
      telefono: datos.telefono,
      motivo: datos.motivo,
      mensaje: datos.mensaje,
      inmuebleId: datos.inmuebleId || null,
    });

    const validacion = consulta.validar();
    if (!validacion.valido) {
      return { ok: false, errores: validacion.errores };
    }

    if (consulta.inmuebleId) {
      const inmueble = this.inmuebleRepositorio.buscarPorId(consulta.inmuebleId);
      if (!inmueble) {
        return { ok: false, errores: ["El inmueble indicado no existe."] };
      }
    }

    const guardada = this.consultaRepositorio.guardar(consulta);
    return { ok: true, consulta: guardada.toJSON() };
  }

  /**
   * @returns {object[]}
   */
  listar() {
    return this.consultaRepositorio.listarTodas().map((consulta) => consulta.toJSON());
  }
}

module.exports = ConsultaServicio;
