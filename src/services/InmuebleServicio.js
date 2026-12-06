/**
 * Reglas de negocio del listado y detalle de inmuebles.
 */
class InmuebleServicio {
  /**
   * @param {import('../repositories/InmuebleRepositorio')} inmuebleRepositorio
   */
  constructor(inmuebleRepositorio) {
    this.inmuebleRepositorio = inmuebleRepositorio;
  }

  /**
   * Lista inmuebles aplicando filtros de búsqueda.
   * @param {{ zona?: string, tipo?: string, operacion?: string, precioMaximo?: string|number }} filtros
   * @returns {object[]}
   */
  listar(filtros = {}) {
    const precioMaximo = filtros.precioMaximo ? Number(filtros.precioMaximo) : null;
    return this.inmuebleRepositorio
      .listarTodos()
      .filter((inmueble) =>
        inmueble.cumpleFiltros({
          zona: filtros.zona,
          tipo: filtros.tipo,
          operacion: filtros.operacion,
          precioMaximo,
        })
      )
      .map((inmueble) => inmueble.toJSON());
  }

  /**
   * @param {string} id
   * @returns {object|null}
   */
  obtenerPorId(id) {
    const inmueble = this.inmuebleRepositorio.buscarPorId(id);
    return inmueble ? inmueble.toJSON() : null;
  }
}

module.exports = InmuebleServicio;
