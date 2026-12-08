const NUMERO_WHATSAPP = "51900000000";
const CORREO_DESTINO = "contacto@hakproyectos360.pe";
const LIMITE_MENSAJE = 300;
const patronTelefono = /^\+?[0-9\s]{9,15}$/;
const patronCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

let nombreVisitante = "";
let videoActual = 0;
let marcadorFormulario = null;

const servicios = [
  { numero: "01", titulo: "Diseño", texto: "Planificación técnica y conceptual adaptada a los objetivos del cliente." },
  { numero: "02", titulo: "Gestión", texto: "Coordinación de recursos, tiempos y equipos para un desarrollo eficiente." },
  { numero: "03", titulo: "Ejecución", texto: "Puesta en marcha de obras y consultorías con estándares de calidad." },
  { numero: "04", titulo: "Supervisión", texto: "Control continuo que garantiza el cumplimiento técnico y normativo." }
];

const proyectos = [
  {
    titulo: "Complejo institucional",
    categoria: "diseno",
    etiqueta: "Diseño",
    imagen: "img/proyecto1.jpg",
    alt: "Diseño de proyecto con planos 3D en realidad virtual",
    texto: "Planificación técnica y conceptual del proyecto."
  },
  {
    titulo: "Obra corporativa",
    categoria: "ejecucion",
    etiqueta: "Ejecución",
    imagen: "img/proyecto2.jpg",
    alt: "Ingenieros con casco observando el avance de una obra con grúa",
    texto: "Desarrollo integral desde cimentación hasta acabados."
  },
  {
    titulo: "Control de calidad en obra",
    categoria: "supervision",
    etiqueta: "Supervisión",
    imagen: "img/proyecto3.jpg",
    alt: "Ingenieros con tablet supervisando el control de calidad de una obra",
    texto: "Seguimiento técnico y normativo durante la ejecución."
  }
];

const videos = [
  {
    titulo: "Registro audiovisual de obra",
    categoria: "Ejecución",
    archivo: "video/proyecto1.mp4",
    poster: "img/inicio.jpg",
    texto: "Avance documentado en video de principio a fin."
  },
  {
    titulo: "Recorrido de supervisión",
    categoria: "Supervisión",
    archivo: "video/proyecto2.mp4",
    poster: "img/poster-video2.jpg",
    texto: "Verificación técnica en campo, registrada en video."
  }
];

function crearElemento(etiqueta, clase, texto) {
  const elemento = document.createElement(etiqueta);
  if (clase) elemento.className = clase;
  if (texto !== undefined) elemento.textContent = texto;
  return elemento;
}

function obtenerSaludo(hora) {
  if (hora < 12) {
    return "Buenos días";
  } else if (hora < 19) {
    return "Buenas tardes";
  } else {
    return "Buenas noches";
  }
}

function mostrarSaludo() {
  const saludo = obtenerSaludo(new Date().getHours());
  const nombre = nombreVisitante !== "" ? `, ${nombreVisitante}` : "";
  document.getElementById("saludo").textContent = `${saludo}${nombre}, bienvenido a HAK PROYECTOS 360°`;
}

function personalizarSaludo() {
  const respuesta = prompt("¿Cómo te llamas?");

  if (respuesta === null) {
    console.log("Personalización cancelada por el visitante");
  } else if (respuesta.trim() === "") {
    alert("No ingresaste ningún nombre.");
  } else {
    nombreVisitante = respuesta.trim();
    mostrarSaludo();
    console.log("Visitante registrado:", nombreVisitante);
  }
}

function configurarWhatsApp() {
  const texto = encodeURIComponent("Hola, quisiera cotizar un proyecto");
  document.querySelectorAll(".enlace-wa, .whatsapp-flotante").forEach((a) => {
    a.href = `https://wa.me/${NUMERO_WHATSAPP}?text=${texto}`;
  });
}

function animarIndicadores() {
  const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".indicadores strong").forEach((elemento) => {
    const meta = parseInt(elemento.dataset.meta, 10);
    const sufijo = elemento.dataset.sufijo || "";
    let paso = 0;
    if (sinMovimiento) {
      elemento.textContent = meta + sufijo;
      return;
    }
    const temporizador = setInterval(() => {
      paso++;
      elemento.textContent = Math.round((meta * paso) / 30) + sufijo;
      if (paso >= 30) clearInterval(temporizador);
    }, 40);
  });
}

function resaltarMenuActivo() {
  if (!("IntersectionObserver" in window)) return;
  const enlaces = document.querySelectorAll(".menu a:not(.menu-cta)");
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        enlaces.forEach((enlace) => {
          enlace.classList.toggle("activo-menu", enlace.getAttribute("href") === `#${entrada.target.id}`);
        });
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll("section[id]").forEach((seccion) => observador.observe(seccion));
}

function cambiarMenu(abrir) {
  const menu = document.getElementById("menu");
  const menuBtn = document.getElementById("menuBtn");
  menu.classList.toggle("abierto", abrir);
  menuBtn.classList.toggle("abierto", abrir);
  menuBtn.setAttribute("aria-expanded", abrir ? "true" : "false");
  menuBtn.setAttribute("aria-label", abrir ? "Cerrar menú" : "Abrir menú");
}

function abrirVentana(titulo, nodos) {
  const ventanaCuerpo = document.getElementById("ventanaCuerpo");
  document.getElementById("ventanaTitulo").textContent = titulo;
  ventanaCuerpo.innerHTML = "";
  for (const nodo of nodos) {
    ventanaCuerpo.appendChild(nodo);
  }
  document.getElementById("ventana").showModal();
}

function servicioDesdeCategoria(categoria) {
  switch (categoria) {
    case "diseno":
      return "Diseño";
    case "ejecucion":
      return "Ejecución";
    case "supervision":
      return "Supervisión";
    default:
      return "Gestión";
  }
}

function mostrarDescripcionServicio(valor) {
  const servicio = servicios.find((elemento) => elemento.titulo === valor);
  document.getElementById("ayudaServicio").textContent = servicio ? servicio.texto : "";
  console.log("Servicio seleccionado:", valor);
}

function abrirDetalleProyecto(proyecto) {
  const imagen = document.createElement("img");
  imagen.className = "detalle-imagen";
  imagen.src = proyecto.imagen;
  imagen.alt = proyecto.alt;

  const etiqueta = crearElemento("span", "etiqueta", proyecto.etiqueta);
  const texto = crearElemento("p", "detalle-texto", proyecto.texto);
  const enlace = crearElemento("a", "boton boton-principal", "Solicitar una cotización similar");
  enlace.href = "#contacto";

  enlace.addEventListener("click", (evento) => {
    evento.preventDefault();
    document.getElementById("ventana").close();
    abrirFormulario(servicioDesdeCategoria(proyecto.categoria));
  });

  abrirVentana(proyecto.titulo, [imagen, etiqueta, texto, enlace]);
}

function crearTarjetaProyecto(proyecto) {
  const tarjeta = crearElemento("article", "proyecto");

  const imagen = document.createElement("img");
  imagen.src = proyecto.imagen;
  imagen.alt = proyecto.alt;
  imagen.loading = "lazy";

  const informacion = crearElemento("div", "proyecto-info");
  informacion.appendChild(crearElemento("span", "etiqueta", proyecto.etiqueta));
  informacion.appendChild(crearElemento("h3", "", proyecto.titulo));
  informacion.appendChild(crearElemento("p", "", proyecto.texto));

  const boton = crearElemento("button", "ver-detalle", "Ver detalle");
  boton.type = "button";
  informacion.appendChild(boton);

  tarjeta.appendChild(imagen);
  tarjeta.appendChild(informacion);
  tarjeta.addEventListener("click", () => abrirDetalleProyecto(proyecto));

  return tarjeta;
}

function mostrarProyectos(categoria) {
  const galeria = document.getElementById("galeria");
  const lista = categoria === "todos"
    ? proyectos
    : proyectos.filter((proyecto) => proyecto.categoria === categoria);

  galeria.innerHTML = "";

  for (let i = 0; i < lista.length; i++) {
    const tarjeta = crearTarjetaProyecto(lista[i]);
    tarjeta.style.animationDelay = `${i * 0.1}s`;
    galeria.appendChild(tarjeta);
  }

  const porcentaje = Math.round((lista.length / proyectos.length) * 100);
  document.getElementById("sinResultados").hidden = lista.length !== 0;
  document.getElementById("contadorProyectos").textContent =
    `Mostrando ${lista.length} de ${proyectos.length} proyectos (${porcentaje} %)`;

  console.log(`Filtro "${categoria}": ${lista.length} proyecto(s)`);
}

function filtrarProyectos(categoria, boton) {
  document.querySelectorAll(".filtro-btn").forEach((otro) => otro.classList.remove("activo"));
  boton.classList.add("activo");
  mostrarProyectos(categoria);
}

function cargarVideo(indice, reproducir) {
  const reproductor = document.getElementById("reproductor");
  const video = videos[indice];
  videoActual = indice;

  reproductor.poster = video.poster;
  reproductor.src = video.archivo;
  document.getElementById("tituloVideo").textContent = video.titulo;
  document.getElementById("categoriaVideo").textContent = video.categoria;
  document.getElementById("textoVideo").textContent = video.texto;

  document.querySelectorAll("#listaVideos .video-item").forEach((item, i) => {
    item.classList.toggle("activo", i === indice);
  });

  console.log("Video cargado:", video.archivo);

  if (reproducir) {
    const intento = reproductor.play();
    if (intento !== undefined) intento.catch(() => {});
  }
}

function actualizarContador() {
  const largo = document.getElementById("mensaje").value.length;
  const contador = document.getElementById("contadorMensaje");
  contador.textContent = `${largo} / ${LIMITE_MENSAJE}`;
  contador.classList.toggle("limite", largo >= LIMITE_MENSAJE - 30);
}

function mostrarError(idCampo, texto) {
  const campo = document.getElementById(idCampo);
  campo.parentElement.querySelector(".error").textContent = texto;
  return texto === "";
}

function validarCampo(idCampo) {
  const valor = document.getElementById(idCampo).value.trim();
  let mensaje = "";

  if (idCampo === "nombre") {
    if (valor.length < 2) mensaje = "Ingresa tu nombre completo.";
  } else if (idCampo === "correo") {
    if (!patronCorreo.test(valor)) mensaje = "Ingresa un correo válido.";
  } else if (idCampo === "telefono") {
    if (valor !== "" && !patronTelefono.test(valor)) mensaje = "Ingresa un teléfono válido (solo números).";
  } else if (idCampo === "mensaje") {
    if (valor.length < 10) mensaje = "Cuéntanos un poco más (mínimo 10 caracteres).";
  }

  return mostrarError(idCampo, mensaje);
}

function validarCampos() {
  const nombreValido = validarCampo("nombre");
  const correoValido = validarCampo("correo");
  const telefonoValido = validarCampo("telefono");
  const mensajeValido = validarCampo("mensaje");
  return nombreValido && correoValido && telefonoValido && mensajeValido;
}

function abrirFormulario(servicio) {
  const formulario = document.getElementById("formContacto");
  document.getElementById("cuerpoFormulario").appendChild(formulario);
  formulario.classList.add("en-ventana");

  if (servicio) {
    document.getElementById("servicio").value = servicio;
    mostrarDescripcionServicio(servicio);
  }
  document.getElementById("estadoEnvio").textContent = "";
  document.getElementById("ventanaFormulario").showModal();
}

async function enviarDatos(solicitud) {
  const respuesta = await fetch(`https://formsubmit.co/ajax/${CORREO_DESTINO}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify({
      _subject: `Nueva solicitud de cotización: ${solicitud.servicio}`,
      Nombre: solicitud.nombre,
      Correo: solicitud.correo,
      Teléfono: solicitud.telefono,
      Servicio: solicitud.servicio,
      Mensaje: solicitud.mensaje
    })
  });
  if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`);
  return respuesta.json();
}

function mostrarResumen(solicitud, enviado) {
  const lista = crearElemento("dl", "resumen");

  const filas = [
    ["Nombre", solicitud.nombre],
    ["Correo", solicitud.correo],
    ["Teléfono", solicitud.telefono],
    ["Servicio", solicitud.servicio],
    ["Mensaje", solicitud.mensaje]
  ];

  for (const [etiqueta, valor] of filas) {
    const fila = crearElemento("div", "resumen-fila");
    fila.appendChild(crearElemento("dt", "", etiqueta));
    fila.appendChild(crearElemento("dd", "", valor));
    lista.appendChild(fila);
  }

  const servicioElegido = servicios.find((servicio) => servicio.titulo === solicitud.servicio);
  const descripcion = crearElemento("p", "detalle-texto", servicioElegido ? servicioElegido.texto : "");
  const introduccion = crearElemento("p", "detalle-texto", enviado
    ? "Recibimos tu solicitud por correo. Si quieres una respuesta más rápida, envíala también por WhatsApp."
    : "No pudimos enviarla por correo. Envíala por WhatsApp para que te atendamos.");

  const textoWhatsApp = `Hola, soy ${solicitud.nombre}. Me interesa el servicio de ${solicitud.servicio}. ${solicitud.mensaje}`;
  const enlace = crearElemento("a", "boton boton-principal", "Enviar por WhatsApp");
  enlace.href = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(textoWhatsApp)}`;
  enlace.target = "_blank";
  enlace.rel = "noopener";

  abrirVentana("Resumen de tu solicitud", [introduccion, lista, descripcion, enlace]);
}

async function enviarSolicitud(evento) {
  evento.preventDefault();

  if (!validarCampos()) {
    console.warn("Formulario con campos inválidos");
    alert("Revisa los campos marcados antes de enviar.");
    return;
  }

  const solicitud = {
    nombre: document.getElementById("nombre").value.trim(),
    correo: document.getElementById("correo").value.trim(),
    telefono: document.getElementById("telefono").value.trim() || "No indicado",
    servicio: document.getElementById("servicio").value,
    mensaje: document.getElementById("mensaje").value.trim()
  };

  if (!confirm(`¿Deseas continuar con el envío de la solicitud de ${solicitud.nombre}?`)) {
    alert("Envío cancelado.");
    return;
  }

  const boton = document.getElementById("botonEnviar");
  const estado = document.getElementById("estadoEnvio");
  boton.disabled = true;
  boton.textContent = "Enviando...";
  estado.textContent = "";

  let enviado = false;
  try {
    await enviarDatos(solicitud);
    enviado = true;
    console.log("Solicitud enviada:", solicitud);
  } catch (error) {
    console.warn("No se pudo enviar por correo:", error.message);
  }

  boton.disabled = false;
  boton.textContent = "Enviar solicitud";

  document.getElementById("ventanaFormulario").close();
  mostrarResumen(solicitud, enviado);

  if (enviado) {
    document.getElementById("formContacto").reset();
    actualizarContador();
    mostrarDescripcionServicio(document.getElementById("servicio").value);
  }
}

document.addEventListener("DOMContentLoaded", () => {

  console.log("Sitio cargado: HAK PROYECTOS 360°");
  console.table(servicios);

  mostrarSaludo();
  configurarWhatsApp();
  animarIndicadores();
  resaltarMenuActivo();

  const menuBtn = document.getElementById("menuBtn");
  const menu = document.getElementById("menu");

  menuBtn.addEventListener("click", (evento) => {
    evento.stopPropagation();
    cambiarMenu(!menu.classList.contains("abierto"));
  });

  menu.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", () => cambiarMenu(false));
  });

  document.addEventListener("click", (evento) => {
    if (!menu.contains(evento.target)) cambiarMenu(false);
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") cambiarMenu(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 600) cambiarMenu(false);
  });

  const ventana = document.getElementById("ventana");

  document.getElementById("ventanaCerrar").addEventListener("click", () => ventana.close());

  ventana.addEventListener("click", (evento) => {
    if (evento.target === ventana) ventana.close();
  });

  ventana.addEventListener("close", () => {
    document.getElementById("ventanaCuerpo").innerHTML = "";
  });

  const formularioContacto = document.getElementById("formContacto");
  marcadorFormulario = document.createComment("formulario");
  formularioContacto.before(marcadorFormulario);

  const ventanaFormulario = document.getElementById("ventanaFormulario");

  if (ventanaFormulario) {
    ventanaFormulario.addEventListener("close", () => {
      marcadorFormulario.after(formularioContacto);
      formularioContacto.classList.remove("en-ventana");
    });

    document.getElementById("formularioCerrar")?.addEventListener("click", () => ventanaFormulario.close());

    ventanaFormulario.addEventListener("click", (evento) => {
      if (evento.target === ventanaFormulario) ventanaFormulario.close();
    });

    document.querySelectorAll('.hero-botones a[href="#contacto"], .aside-proyectos a[href="#contacto"]').forEach((enlace) => {
      enlace.addEventListener("click", (evento) => {
        evento.preventDefault();
        cambiarMenu(false);
        abrirFormulario();
      });
    });
  }

  const botonArriba = document.getElementById("volverArriba");

  if (botonArriba) {
    window.addEventListener("scroll", () => {
      botonArriba.hidden = window.scrollY < 600;
    });

    botonArriba.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const listaServicios = document.getElementById("listaServicios");

  for (const servicio of servicios) {
    const tarjeta = crearElemento("article", "tarjeta");
    tarjeta.appendChild(crearElemento("span", "numero", servicio.numero));
    tarjeta.appendChild(crearElemento("h3", "", servicio.titulo));
    tarjeta.appendChild(crearElemento("p", "", servicio.texto));
    listaServicios.appendChild(tarjeta);
  }

  mostrarProyectos("todos");
  mostrarDescripcionServicio(document.getElementById("servicio").value);

  const reproductor = document.getElementById("reproductor");
  const listaVideos = document.getElementById("listaVideos");

  videos.forEach((video, indice) => {
    const item = crearElemento("li");
    const boton = crearElemento("button", "video-item");
    boton.type = "button";

    const miniatura = document.createElement("img");
    miniatura.src = video.poster;
    miniatura.alt = "";

    const datos = crearElemento("span", "video-item-datos");
    datos.appendChild(crearElemento("strong", "", video.titulo));
    datos.appendChild(crearElemento("small", "", video.categoria));

    boton.appendChild(miniatura);
    boton.appendChild(datos);
    boton.addEventListener("click", () => cargarVideo(indice, true));

    item.appendChild(boton);
    listaVideos.appendChild(item);
  });

  reproductor.addEventListener("ended", () => {
    const siguiente = videoActual + 1;
    if (siguiente < videos.length) {
      cargarVideo(siguiente, true);
    } else {
      cargarVideo(0, false);
    }
  });

  cargarVideo(0, false);

  const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll(".slider").forEach((slider) => {
    const slides = slider.querySelectorAll(".slide");
    const contenedorPuntos = slider.querySelector(".slider-puntos");

    if (slides.length < 2) return;

    const intervalo = parseInt(slider.dataset.intervalo, 10) || 3000;
    const puntos = [];
    let actual = 0;
    let temporizador = null;

    function mostrar(indice) {
      slides[actual].classList.remove("activa");
      puntos[actual].classList.remove("activo");
      actual = (indice + slides.length) % slides.length;
      slides[actual].classList.add("activa");
      puntos[actual].classList.add("activo");
    }

    function iniciar() {
      if (reducirMovimiento) return;
      temporizador = setInterval(() => mostrar(actual + 1), intervalo);
    }

    function detener() {
      clearInterval(temporizador);
    }

    let i = 0;
    while (i < slides.length) {
      const indice = i;
      const punto = crearElemento("button", "punto");
      punto.type = "button";
      punto.setAttribute("aria-label", `Ver imagen ${indice + 1}`);
      punto.addEventListener("click", () => {
        mostrar(indice);
        detener();
        iniciar();
      });
      contenedorPuntos.appendChild(punto);
      puntos.push(punto);
      i++;
    }

    puntos[0].classList.add("activo");

    slider.addEventListener("mouseenter", detener);
    slider.addEventListener("mouseleave", iniciar);
    slider.addEventListener("focusin", detener);
    slider.addEventListener("focusout", iniciar);

    iniciar();
  });

  ["nombre", "correo", "telefono", "mensaje"].forEach((idCampo) => {
    document.getElementById(idCampo)?.addEventListener("blur", () => validarCampo(idCampo));
  });

  document.getElementById("formContacto")?.addEventListener("submit", enviarSolicitud);

  document.getElementById("anio").textContent = new Date().getFullYear();

});
