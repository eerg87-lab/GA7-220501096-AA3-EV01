const express = require("express");

/**
 * Define las rutas REST del módulo web.
 * @param {{
 *   inmuebleControlador: import('../controllers/InmuebleControlador'),
 *   consultaControlador: import('../controllers/ConsultaControlador'),
 *   authControlador: import('../controllers/AuthControlador')
 * }} controladores
 * @returns {import('express').Router}
 */
function crearRutasApi(controladores) {
  const enrutador = express.Router();

  enrutador.get("/inmuebles", controladores.inmuebleControlador.listar);
  enrutador.get("/inmuebles/:id", controladores.inmuebleControlador.obtener);
  enrutador.get("/consultas", controladores.consultaControlador.listar);
  enrutador.post("/consultas", controladores.consultaControlador.crear);
  enrutador.post("/auth/login", controladores.authControlador.login);

  return enrutador;
}

module.exports = crearRutasApi;
