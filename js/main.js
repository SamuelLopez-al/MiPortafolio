(function () {
  const raiz = document.documentElement;

  function crear(etiqueta, clase, texto) {
    const el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (texto !== undefined) el.textContent = texto;
    return el;
  }

  function enlaceExterno(texto, url, clase) {
    const a = crear("a", clase, texto);
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    return a;
  }

  function marcador(titulo) {
    const letras = titulo
      .split(/\s+/)
      .slice(0, 2)
      .map(function (p) { return p.charAt(0); })
      .join("")
      .toUpperCase()
      .replace(/[^A-Z0-9ÁÉÍÓÚÑ]/g, "");
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">' +
      '<rect width="800" height="500" fill="#E4E8EF"/>' +
      '<path d="M0 250H800M400 0V500" stroke="#D0D6E2" stroke-width="2"/>' +
      '<text x="400" y="290" font-family="Arial,sans-serif" font-size="120" font-weight="700" text-anchor="middle" fill="#8A94A8">' +
      letras +
      "</text></svg>";
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function tarjeta(p) {
    const art = crear("article", "tarjeta");

    const figura = crear("div", "tarjeta-imagen");
    const fotos = p.imagenes || [];
    const portada = p.imagen || (fotos[0] && fotos[0].src) || "";
    const img = document.createElement("img");
    img.width = 800;
    img.height = 500;
    img.loading = "lazy";
    img.alt = "Captura del proyecto " + p.titulo;
    img.src = portada || marcador(p.titulo);
    img.addEventListener("error", function () { img.src = marcador(p.titulo); }, { once: true });
    if (fotos.length > 1) {
      const boton = crear("button", "tarjeta-imagen-boton");
      boton.type = "button";
      boton.setAttribute("aria-label", "Ver las " + fotos.length + " capturas de " + p.titulo);
      boton.appendChild(img);
      boton.appendChild(crear("span", "insignia", fotos.length + " capturas"));
      boton.addEventListener("click", function () { abrirVisor(p, 0); });
      figura.appendChild(boton);
    } else {
      figura.appendChild(img);
    }

    const cuerpo = crear("div", "tarjeta-cuerpo");
    cuerpo.appendChild(crear("p", "tarjeta-meta", [p.curso, p.anio].filter(Boolean).join(", ")));
    cuerpo.appendChild(crear("h3", "tarjeta-titulo", p.titulo));
    cuerpo.appendChild(crear("p", "tarjeta-texto", p.descripcion));

    const etiquetas = crear("ul", "etiquetas");
    (p.tecnologias || []).forEach(function (t) {
      etiquetas.appendChild(crear("li", "etiqueta", t));
    });
    cuerpo.appendChild(etiquetas);

    const acciones = crear("div", "tarjeta-acciones");
    if (p.demo) acciones.appendChild(enlaceExterno("Ver demo", p.demo, "enlace-fuerte"));
    if (p.codigo) acciones.appendChild(enlaceExterno("Ver código", p.codigo, "enlace-suave"));
    cuerpo.appendChild(acciones);

    art.appendChild(figura);
    art.appendChild(cuerpo);
    return art;
  }

  const visor = document.getElementById("visor");
  const visorImagen = document.getElementById("visor-imagen");
  const visorTitulo = document.getElementById("visor-titulo");
  const visorTexto = document.getElementById("visor-texto");
  const visorContador = document.getElementById("visor-contador");
  let galeria = [];
  let indice = 0;

  function mostrarFoto() {
    const foto = galeria[indice];
    visorImagen.src = foto.src;
    visorImagen.alt = foto.texto || visorTitulo.textContent;
    visorTexto.textContent = foto.texto || "";
    visorContador.textContent = indice + 1 + " de " + galeria.length;
  }

  function moverFoto(paso) {
    indice = (indice + paso + galeria.length) % galeria.length;
    mostrarFoto();
  }

  function abrirVisor(p, inicio) {
    galeria = p.imagenes;
    indice = inicio || 0;
    visorTitulo.textContent = p.titulo;
    mostrarFoto();
    visor.showModal();
  }

  document.getElementById("visor-anterior").addEventListener("click", function () { moverFoto(-1); });
  document.getElementById("visor-siguiente").addEventListener("click", function () { moverFoto(1); });
  document.getElementById("visor-cerrar").addEventListener("click", function () { visor.close(); });
  visor.addEventListener("click", function (e) { if (e.target === visor) visor.close(); });
  visor.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") moverFoto(-1);
    if (e.key === "ArrowRight") moverFoto(1);
  });

  const lista = document.getElementById("lista-proyectos");
  const filtros = document.getElementById("filtros");
  const vacio = document.getElementById("sin-resultados");
  let activo = "Todos";

  function pintarProyectos() {
    lista.replaceChildren();
    const visibles = PROYECTOS.filter(function (p) {
      return activo === "Todos" || (p.tecnologias || []).indexOf(activo) !== -1;
    });
    visibles.forEach(function (p) { lista.appendChild(tarjeta(p)); });
    vacio.hidden = visibles.length > 0;
  }

  function pintarFiltros() {
    const unicas = [];
    PROYECTOS.forEach(function (p) {
      (p.tecnologias || []).forEach(function (t) {
        if (unicas.indexOf(t) === -1) unicas.push(t);
      });
    });
    ["Todos"].concat(unicas).forEach(function (nombre) {
      const b = crear("button", "filtro", nombre);
      b.type = "button";
      b.setAttribute("aria-pressed", String(nombre === activo));
      b.addEventListener("click", function () {
        activo = nombre;
        filtros.querySelectorAll(".filtro").forEach(function (x) {
          x.setAttribute("aria-pressed", String(x === b));
        });
        pintarProyectos();
      });
      filtros.appendChild(b);
    });
  }

  function pintarPerfil() {
    document.title = PERFIL.nombre + " | Portafolio web";
    document.getElementById("marca-nombre").textContent = PERFIL.nombre;
    document.getElementById("hero-foto").alt = "Foto de " + PERFIL.nombre;
    document.getElementById("hero-rol").textContent = PERFIL.rol;
    document.getElementById("hero-titular").textContent = PERFIL.titular;
    document.getElementById("hero-resumen").textContent = PERFIL.resumen;

    const tec = document.getElementById("hero-tecnologias");
    PERFIL.tecnologias.forEach(function (t) { tec.appendChild(crear("li", "etiqueta", t)); });

    const sobre = document.getElementById("sobre-mi-texto");
    PERFIL.sobreMi.forEach(function (parrafo) { sobre.appendChild(crear("p", "", parrafo)); });

    const contacto = document.getElementById("lista-contacto");
    function item(texto, url, externo) {
      const li = crear("li");
      li.appendChild(enlaceExterno(texto, url, "enlace-contacto"));
      contacto.appendChild(li);
    }
    if (PERFIL.email) {
      const li = crear("li");
      li.appendChild(crear("span", "enlace-contacto", PERFIL.email));
      contacto.appendChild(li);
    }
    if (PERFIL.github) item("GitHub", PERFIL.github, true);
    if (PERFIL.linkedin) item("LinkedIn", PERFIL.linkedin, true);
    if (PERFIL.cv) item("Descargar CV", PERFIL.cv, true);

    document.getElementById("pie-texto").textContent =
      "© " + new Date().getFullYear() + " " + PERFIL.nombre + ". Hecho con HTML, CSS y JavaScript.";
  }

  document.getElementById("boton-tema").addEventListener("click", function () {
    const siguiente = raiz.getAttribute("data-tema") === "oscuro" ? "claro" : "oscuro";
    raiz.setAttribute("data-tema", siguiente);
    try { localStorage.setItem("tema", siguiente); } catch (e) {}
  });

  pintarPerfil();
  pintarFiltros();
  pintarProyectos();
})();
