/**
 * Entidad Inmueble del inventario publicado por Evafirst
 * y administrado desde OLDDEUS.
 */
class Inmueble {
  /**
   * @param {object} datos
   * @param {string} datos.id
   * @param {string} datos.nombre
   * @param {string} datos.tipo
   * @param {string} datos.operacion
   * @param {string} datos.zona
   * @param {number} datos.precio
   * @param {number} datos.habitaciones
   * @param {number} datos.banos
   * @param {number} datos.area
   * @param {number} datos.parqueadero
   * @param {string} datos.descripcion
   */
  constructor(datos) {
    this.id = datos.id;
    this.nombre = datos.nombre;
    this.tipo = datos.tipo;
    this.operacion = datos.operacion;
    this.zona = datos.zona;
    this.precio = Number(datos.precio);
    this.habitaciones = Number(datos.habitaciones);
    this.banos = Number(datos.banos);
    this.area = Number(datos.area);
    this.parqueadero = Number(datos.parqueadero);
    this.descripcion = datos.descripcion;
  }

  /** @returns {string} */
  getId() {
    return this.id;
  }

  /** @returns {string} */
  getNombre() {
    return this.nombre;
  }

  /** @returns {number} */
  getPrecio() {
    return this.precio;
  }

  /**
   * Indica si el inmueble cumple los filtros del listado público.
   * @param {{ zona?: string, tipo?: string, operacion?: string, precioMaximo?: number }} filtros
   * @returns {boolean}
   */
  cumpleFiltros(filtros) {
    const zona = String(filtros.zona || "").trim().toLowerCase();
    if (zona && !(this.zona + " " + this.nombre).toLowerCase().includes(zona)) {
      return false;
    }
    if (filtros.tipo && this.tipo !== filtros.tipo) {
      return false;
    }
    if (filtros.operacion && this.operacion !== filtros.operacion) {
      return false;
    }
    if (filtros.precioMaximo && this.precio > Number(filtros.precioMaximo)) {
      return false;
    }
    return true;
  }

  /** Serializa el inmueble para respuestas JSON. */
  toJSON() {
    return {
      id: this.id,
      nombre: this.nombre,
      tipo: this.tipo,
      operacion: this.operacion,
      zona: this.zona,
      precio: this.precio,
      habitaciones: this.habitaciones,
      banos: this.banos,
      area: this.area,
      parqueadero: this.parqueadero,
      descripcion: this.descripcion,
    };
  }
}

module.exports = Inmueble;
