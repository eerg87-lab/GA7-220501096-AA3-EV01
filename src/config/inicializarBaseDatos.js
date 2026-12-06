/**
 * Crea el esquema SQLite y carga datos de demostración
 * del inventario Evafirst / panel OLDDEUS.
 */
const fs = require("fs");
const path = require("path");
const { obtenerBaseDatos, reiniciarInstancia, RUTA_BASE_DATOS } = require("./baseDatos");

/** Inventario de muestra alineado con la oferta publicada de Evafirst. */
const INMUEBLES_DEMO = [
  {
    id: "cv-301",
    nombre: "Apartamento en Ciudad Verde",
    tipo: "apartamento",
    operacion: "venta",
    zona: "Ciudad Verde, Soacha",
    precio: 285000000,
    habitaciones: 3,
    banos: 2,
    area: 68,
    parqueadero: 1,
    descripcion: "Apartamento iluminado en conjunto cerrado. Publicado desde el inventario de OLDDEUS.",
  },
  {
    id: "ken-214",
    nombre: "Apartamento en Kennedy",
    tipo: "apartamento",
    operacion: "arriendo",
    zona: "Kennedy, Bogotá",
    precio: 1450000,
    habitaciones: 2,
    banos: 2,
    area: 54,
    parqueadero: 0,
    descripcion: "Apartamento cerca de la Diagonal 52C Sur, segundo piso con balcón.",
  },
  {
    id: "bosa-118",
    nombre: "Casa en Bosa La Esperanza",
    tipo: "casa",
    operacion: "venta",
    zona: "Bosa, Bogotá",
    precio: 420000000,
    habitaciones: 4,
    banos: 3,
    area: 120,
    parqueadero: 1,
    descripcion: "Casa de dos niveles con patio y parqueadero cubierto.",
  },
  {
    id: "suba-077",
    nombre: "Apartamento en Suba",
    tipo: "apartamento",
    operacion: "venta",
    zona: "Suba, Bogotá",
    precio: 310000000,
    habitaciones: 3,
    banos: 2,
    area: 72,
    parqueadero: 1,
    descripcion: "Apartamento en conjunto con portería y zonas verdes.",
  },
];

/**
 * Ejecuta el script SQL de esquema y siembra datos iniciales.
 * @returns {Promise<string>}
 */
async function inicializarBaseDatos() {
  reiniciarInstancia();
  if (fs.existsSync(RUTA_BASE_DATOS)) {
    fs.unlinkSync(RUTA_BASE_DATOS);
  }

  const esquema = fs.readFileSync(path.join(__dirname, "..", "..", "sql", "esquema.sql"), "utf8");
  const baseDatos = await obtenerBaseDatos();
  baseDatos.exec(esquema);

  const insertarInmueble = baseDatos.prepare(`
    INSERT OR REPLACE INTO inmuebles
    (id, nombre, tipo, operacion, zona, precio, habitaciones, banos, area, parqueadero, descripcion)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  INMUEBLES_DEMO.forEach((inmueble) => {
    insertarInmueble.run(
      inmueble.id,
      inmueble.nombre,
      inmueble.tipo,
      inmueble.operacion,
      inmueble.zona,
      inmueble.precio,
      inmueble.habitaciones,
      inmueble.banos,
      inmueble.area,
      inmueble.parqueadero,
      inmueble.descripcion
    );
  });

  // Acceso de demostración del asesor Evafirst en OLDDEUS.
  baseDatos
    .prepare(
      `INSERT OR REPLACE INTO asesores (id, nombre, correo, clave)
       VALUES (?, ?, ?, ?)`
    )
    .run(1, "Asesor Evafirst", "asesor@evafirst.com.co", "Evafirst2026");

  baseDatos.guardar();
  return RUTA_BASE_DATOS;
}

if (require.main === module) {
  inicializarBaseDatos()
    .then((ruta) => {
      console.log("Base de datos lista en:", ruta);
      process.exit(0);
    })
    .catch((error) => {
      console.error(error);
      process.exit(1);
    });
}

module.exports = { inicializarBaseDatos, INMUEBLES_DEMO };
