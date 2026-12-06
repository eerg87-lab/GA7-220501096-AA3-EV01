-- Esquema del módulo Evafirst / OLDDEUS
-- Almacena inmuebles publicados y consultas del sitio web.

CREATE TABLE IF NOT EXISTS inmuebles (
  id TEXT PRIMARY KEY,
  nombre TEXT NOT NULL,
  tipo TEXT NOT NULL,
  operacion TEXT NOT NULL,
  zona TEXT NOT NULL,
  precio INTEGER NOT NULL,
  habitaciones INTEGER NOT NULL DEFAULT 0,
  banos INTEGER NOT NULL DEFAULT 0,
  area REAL NOT NULL DEFAULT 0,
  parqueadero INTEGER NOT NULL DEFAULT 0,
  descripcion TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS consultas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL,
  correo TEXT NOT NULL,
  telefono TEXT,
  motivo TEXT NOT NULL,
  mensaje TEXT NOT NULL,
  inmueble_id TEXT,
  creado_en TEXT NOT NULL,
  FOREIGN KEY (inmueble_id) REFERENCES inmuebles(id)
);

CREATE TABLE IF NOT EXISTS asesores (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL,
  correo TEXT NOT NULL UNIQUE,
  clave TEXT NOT NULL
);
