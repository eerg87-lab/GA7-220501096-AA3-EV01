/**
 * Punto de entrada del módulo web.
 * Framework: Express.js | Almacenamiento: SQLite (sql.js) | Estándar: JavaScript OOP.
 */
const crearAplicacion = require("./app");

/** Puerto HTTP del módulo. */
const PUERTO = Number(process.env.PORT || 3000);

crearAplicacion()
  .then((aplicacion) => {
    aplicacion.listen(PUERTO, () => {
      console.log(`Módulo Evafirst/OLDDEUS escuchando en http://localhost:${PUERTO}`);
      console.log("Evidencia: GA7-220501096-AA3-EV01");
    });
  })
  .catch((error) => {
    console.error("No se pudo iniciar el módulo:", error);
    process.exit(1);
  });
