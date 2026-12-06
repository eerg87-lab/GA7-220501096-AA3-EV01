/**
 * Cliente del módulo web.
 * Consume la API Express del proyecto Evafirst/OLDDEUS.
 */
(function () {
  const PESOS = new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  });

  /**
   * @param {string} ruta
   * @param {RequestInit} [opciones]
   */
  async function pedir(ruta, opciones) {
    const respuesta = await fetch(ruta, {
      headers: { "Content-Type": "application/json" },
      ...opciones,
    });
    const datos = await respuesta.json();
    if (!respuesta.ok) {
      throw new Error(datos.mensaje || "Error en la solicitud");
    }
    return datos;
  }

  /**
   * Pinta las tarjetas del inventario.
   * @param {object[]} inmuebles
   */
  function pintarInmuebles(inmuebles) {
    const cont = document.getElementById("listaInmuebles");
    const resumen = document.getElementById("resumenInmuebles");
    const select = document.getElementById("selectInmueble");

    resumen.textContent = inmuebles.length + " inmuebles encontrados";
    cont.replaceChildren();
    select.innerHTML = '<option value="">Sin inmueble específico</option>';

    inmuebles.forEach((item) => {
      const tarjeta = document.createElement("article");
      tarjeta.className = "tarjeta";
      tarjeta.innerHTML =
        "<p class=\"precio\">" + PESOS.format(item.precio) + "</p>" +
        "<h3>" + item.nombre + "</h3>" +
        "<p class=\"meta\">" + item.zona + " · " + item.operacion + "</p>" +
        "<p class=\"meta\">" + item.habitaciones + " hab. · " + item.banos + " baños · " + item.area + " m²</p>" +
        "<p class=\"meta\">" + item.descripcion + "</p>";
      cont.appendChild(tarjeta);

      const opcion = document.createElement("option");
      opcion.value = item.id;
      opcion.textContent = item.nombre;
      select.appendChild(opcion);
    });
  }

  /**
   * Pinta las consultas del panel OLDDEUS.
   * @param {object[]} consultas
   */
  function pintarConsultas(consultas) {
    const cont = document.getElementById("listaConsultas");
    cont.replaceChildren();
    if (!consultas.length) {
      cont.textContent = "Aún no hay consultas registradas.";
      return;
    }
    consultas.forEach((consulta) => {
      const fila = document.createElement("div");
      fila.className = "consulta-item";
      fila.innerHTML =
        "<strong>" + consulta.nombre + "</strong> · " + consulta.motivo +
        "<br><span class=\"meta\">" + consulta.correo + " · " + consulta.creadoEn + "</span>" +
        "<br>" + consulta.mensaje;
      cont.appendChild(fila);
    });
  }

  async function cargarInmuebles(filtros) {
    const params = new URLSearchParams();
    Object.entries(filtros || {}).forEach(([clave, valor]) => {
      if (valor) params.set(clave, valor);
    });
    const datos = await pedir("/api/inmuebles?" + params.toString());
    pintarInmuebles(datos.inmuebles);
  }

  document.getElementById("formFiltros").addEventListener("submit", async (evento) => {
    evento.preventDefault();
    const datos = new FormData(evento.target);
    await cargarInmuebles({
      zona: datos.get("zona"),
      tipo: datos.get("tipo"),
      operacion: datos.get("operacion"),
    });
  });

  document.getElementById("formConsulta").addEventListener("submit", async (evento) => {
    evento.preventDefault();
    const aviso = document.getElementById("avisoConsulta");
    const datos = Object.fromEntries(new FormData(evento.target).entries());
    try {
      const resultado = await pedir("/api/consultas", {
        method: "POST",
        body: JSON.stringify(datos),
      });
      aviso.hidden = false;
      aviso.className = "aviso";
      aviso.textContent = resultado.mensaje;
      evento.target.reset();
    } catch (error) {
      aviso.hidden = false;
      aviso.className = "aviso error";
      aviso.textContent = error.message;
    }
  });

  document.getElementById("formLogin").addEventListener("submit", async (evento) => {
    evento.preventDefault();
    const aviso = document.getElementById("avisoLogin");
    const datos = Object.fromEntries(new FormData(evento.target).entries());
    try {
      const resultado = await pedir("/api/auth/login", {
        method: "POST",
        body: JSON.stringify(datos),
      });
      aviso.hidden = false;
      aviso.className = "aviso";
      aviso.textContent = resultado.mensaje + " Bienvenido, " + resultado.asesor.nombre;
      document.getElementById("panelContenido").hidden = false;
      const consultas = await pedir("/api/consultas");
      pintarConsultas(consultas.consultas);
    } catch (error) {
      aviso.hidden = false;
      aviso.className = "aviso error";
      aviso.textContent = error.message;
    }
  });

  cargarInmuebles({}).catch((error) => {
    document.getElementById("resumenInmuebles").textContent = error.message;
  });
})();
