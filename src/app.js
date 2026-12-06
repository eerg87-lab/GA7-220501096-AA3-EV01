/**
 * Ensambla la aplicación Express del módulo web Evafirst/OLDDEUS.
 */
const path = require("path");
const express = require("express");
const { obtenerBaseDatos } = require("./config/baseDatos");
const { inicializarBaseDatos } = require("./config/inicializarBaseDatos");
const InmuebleRepositorio = require("./repositories/InmuebleRepositorio");
const ConsultaRepositorio = require("./repositories/ConsultaRepositorio");
const AsesorRepositorio = require("./repositories/AsesorRepositorio");
const InmuebleServicio = require("./services/InmuebleServicio");
const ConsultaServicio = require("./services/ConsultaServicio");
const AuthServicio = require("./services/AuthServicio");
const InmuebleControlador = require("./controllers/InmuebleControlador");
const ConsultaControlador = require("./controllers/ConsultaControlador");
const AuthControlador = require("./controllers/AuthControlador");
const crearRutasApi = require("./routes/api");

/**
 * Crea la app lista para escuchar peticiones HTTP.
 * @returns {Promise<import('express').Express>}
 */
async function crearAplicacion() {
  // Garantiza esquema y datos de demostración en cada arranque académico.
  await inicializarBaseDatos();

  const baseDatos = await obtenerBaseDatos();
  const inmuebleRepositorio = new InmuebleRepositorio(baseDatos);
  const consultaRepositorio = new ConsultaRepositorio(baseDatos);
  const asesorRepositorio = new AsesorRepositorio(baseDatos);

  const inmuebleServicio = new InmuebleServicio(inmuebleRepositorio);
  const consultaServicio = new ConsultaServicio(consultaRepositorio, inmuebleRepositorio);
  const authServicio = new AuthServicio(asesorRepositorio);

  const inmuebleControlador = new InmuebleControlador(inmuebleServicio);
  const consultaControlador = new ConsultaControlador(consultaServicio);
  const authControlador = new AuthControlador(authServicio);

  const aplicacion = express();
  aplicacion.use(express.json());
  aplicacion.use(express.urlencoded({ extended: false }));
  aplicacion.use(express.static(path.join(__dirname, "..", "public")));

  aplicacion.get("/api/salud", (solicitud, respuesta) => {
    respuesta.json({
      estado: "ok",
      modulo: "Evafirst / OLDDEUS",
      evidencia: "GA7-220501096-AA3-EV01",
    });
  });

  aplicacion.use(
    "/api",
    crearRutasApi({
      inmuebleControlador,
      consultaControlador,
      authControlador,
    })
  );

  return aplicacion;
}

module.exports = crearAplicacion;
