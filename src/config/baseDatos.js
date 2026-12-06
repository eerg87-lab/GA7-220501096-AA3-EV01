/**
 * Configuración de la conexión SQLite del módulo Evafirst/OLDDEUS.
 * Usa sql.js (SQLite compilado a WebAssembly) para no depender de binarios nativos.
 */
const fs = require("fs");
const path = require("path");
const initSqlJs = require("sql.js");

/** Ruta absoluta del archivo SQLite usado como almacenamiento. */
const RUTA_BASE_DATOS = path.join(__dirname, "..", "..", "data", "evafirst_olddeus.db");

/**
 * Adaptador mínimo sobre sql.js para exponer prepare().all/get/run
 * con una API cercana a better-sqlite3, usada por los repositorios.
 */
class Sentencia {
  /**
   * @param {import('sql.js').Database} db
   * @param {string} sql
   */
  constructor(db, sql) {
    this.db = db;
    this.sql = sql;
  }

  /**
   * @param {...any} params
   * @returns {object[]}
   */
  all(...params) {
    const stmt = this.db.prepare(this.sql);
    stmt.bind(params);
    const filas = [];
    while (stmt.step()) {
      filas.push(stmt.getAsObject());
    }
    stmt.free();
    return filas;
  }

  /**
   * @param {...any} params
   * @returns {object|undefined}
   */
  get(...params) {
    return this.all(...params)[0];
  }

  /**
   * @param {...any} params
   * @returns {{ lastInsertRowid: number, changes: number }}
   */
  run(...params) {
    this.db.run(this.sql, params);
    const fila = this.db.exec("SELECT last_insert_rowid() AS id");
    const lastInsertRowid = fila.length ? Number(fila[0].values[0][0]) : 0;
    return { lastInsertRowid, changes: this.db.getRowsModified() };
  }
}

/**
 * Envoltorio de la base de datos con persistencia a disco.
 */
class BaseDatosSqlite {
  /**
   * @param {import('sql.js').Database} db
   */
  constructor(db) {
    this.db = db;
  }

  /**
   * @param {string} sql
   * @returns {Sentencia}
   */
  prepare(sql) {
    return new Sentencia(this.db, sql);
  }

  /**
   * Ejecuta uno o varios statements SQL (útil para el esquema).
   * @param {string} sql
   */
  exec(sql) {
    this.db.exec(sql);
  }

  /**
   * Guarda el archivo .db en la carpeta data/.
   */
  guardar() {
    const carpetaData = path.dirname(RUTA_BASE_DATOS);
    if (!fs.existsSync(carpetaData)) {
      fs.mkdirSync(carpetaData, { recursive: true });
    }
    const datos = this.db.export();
    fs.writeFileSync(RUTA_BASE_DATOS, Buffer.from(datos));
  }

  close() {
    this.guardar();
    this.db.close();
  }
}

/** Instancia compartida durante la vida del proceso. */
let instancia = null;

/**
 * Abre (o crea) la base de datos SQLite del módulo.
 * @returns {Promise<BaseDatosSqlite>}
 */
async function obtenerBaseDatos() {
  if (instancia) {
    return instancia;
  }

  const SQL = await initSqlJs();
  const carpetaData = path.dirname(RUTA_BASE_DATOS);
  if (!fs.existsSync(carpetaData)) {
    fs.mkdirSync(carpetaData, { recursive: true });
  }

  let db;
  if (fs.existsSync(RUTA_BASE_DATOS)) {
    const archivo = fs.readFileSync(RUTA_BASE_DATOS);
    db = new SQL.Database(archivo);
  } else {
    db = new SQL.Database();
  }

  db.run("PRAGMA foreign_keys = ON;");
  instancia = new BaseDatosSqlite(db);
  return instancia;
}

/**
 * Fuerza una nueva apertura (útil al reinicializar datos).
 */
function reiniciarInstancia() {
  if (instancia) {
    try {
      instancia.close();
    } catch (error) {
      // Si ya estaba cerrada, se continúa con una instancia nueva.
    }
  }
  instancia = null;
}

module.exports = {
  RUTA_BASE_DATOS,
  obtenerBaseDatos,
  reiniciarInstancia,
};
