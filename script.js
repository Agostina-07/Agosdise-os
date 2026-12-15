
document.addEventListener("DOMContentLoaded", () => {

  /* =====================================
     CIRCUITO INTERACTIVO
  ===================================== */

  const pista = document.querySelector(".pista");
  const botones = document.querySelectorAll(".curva");
  const tarjeta = document.querySelector("#info-curva");

  const numero = document.querySelector("#info-numero");
  const etiqueta = document.querySelector("#info-etiqueta");
  const titulo = document.querySelector("#info-titulo");
  const texto = document.querySelector("#info-texto");
  const codigo = document.querySelector("#info-codigo");

  const radioMensaje = document.querySelector("#radio-mensaje");
  const radioSector = document.querySelector("#radio-sector");

  const curvas = [
    {
      numero: "CURVA 01",
      etiqueta: "PRESENTACIÓN DEL PILOTO",
      titulo: "¿Quién soy?",
      texto: "Soy Agostina, estudiante de Diseño Gráfico en UADE. Curiosa, organizada y detallista, disfruto explorar nuevas formas de crear y comunicar ideas. Combino lo analógico y lo digital para encontrar mi propia manera de diseñar.",
      codigo: "AM / PROFILE",
      radio: "Bienvenida a pista, Agostina. Estamos listos para comenzar la vuelta."
    },
    {
      numero: "CURVA 02",
      etiqueta: "FORMACIÓN",
      titulo: "Mi recorrido académico",
      texto: "2022 – Actualidad: Licenciatura en Diseño Gráfico, UADE. 2021: Curso de Marketing Digital en Capacitarte. 2020: Bachillerato con orientación en Economía y Gestión de las Organizaciones.",
      codigo: "AM / EDUCATION",
      radio: "Formación confirmada. Seguimos trabajando en la preparación de la piloto."
    },
    {
      numero: "CURVA 03",
      etiqueta: "EQUIPAMIENTO DE FÁBRICA",
      titulo: "Mis herramientas",
      texto: "Trabajo con Illustrator, Photoshop, InDesign, Fresco y Figma. Me interesan la ilustración, la composición, la tipografía, la edición de imagen y la creación de contenido para redes sociales.",
      codigo: "AM / TOOLKIT",
      radio: "Todo el equipamiento está listo. Tenemos las herramientas necesarias para salir a pista."
    },
    {
      numero: "CURVA 04",
      etiqueta: "EXPERIENCIA EN PISTA",
      titulo: "Mi experiencia",
      texto: "Trabajé en identidad visual, branding y gestión de redes para Lei Kawsay y Tina Cosmetics. También desarrollé contenido y piezas gráficas para Librería Oeste y Librería Atalaya.",
      codigo: "AM / EXPERIENCE",
      radio: "Buen ritmo en pista. Experiencia acumulada en distintos proyectos y equipos."
    },
    {
      numero: "CURVA 05",
      etiqueta: "MÉTODO DE CONDUCCIÓN",
      titulo: "Cómo trabajo",
      texto: "Investigo, organizo, experimento y ajusto. Me gusta cuidar los detalles y trabajar con método, pero dejando espacio para probar nuevos caminos. Cada proyecto necesita encontrar su propia trazada.",
      codigo: "AM / SETUP",
      radio: "Mantenemos la estrategia. Precisión en el proceso y libertad para experimentar."
    },
    {
      numero: "CURVA 06",
      etiqueta: "PODIO / PROYECTOS DESTACADOS",
      titulo: "Mis mejores vueltas",
      texto: "Una selección de proyectos donde exploro identidad visual, diseño editorial, ilustración y comunicación. Cada trabajo representa un desafío y una nueva oportunidad para experimentar.",
      codigo: "AM / HIGHLIGHTS",
      radio: "¡Estamos en la recta final! Podés encontrar los proyectos destacados en la sección de trabajos."
    },
    {
      numero: "CURVA 07",
      etiqueta: "ÚLTIMA VUELTA / CONTACTO",
      titulo: "¿Hacemos equipo?",
      texto: "Estoy abierta a nuevos desafíos y oportunidades para trabajar en proyectos creativos. Podés contactarme por email o encontrarme en mis redes profesionales.",
      codigo: "AM / CONTACT",
      radio: "Bandera a cuadros. Gracias por acompañarme en esta vuelta. ¡Nos vemos en la próxima!"
    }
  ];

  if (pista && tarjeta && botones.length > 0) {

    function posicionarTarjeta(boton, indice) {

      const esMovil = window.matchMedia("(max-width: 700px)").matches;

      if (esMovil) {
        tarjeta.style.left = "";
        tarjeta.style.top = "";
        return;
      }

      const pistaRect = pista.getBoundingClientRect();
      const botonRect = boton.getBoundingClientRect();

      const centroX =
        botonRect.left - pistaRect.left + botonRect.width / 2;

      const centroY =
        botonRect.top - pistaRect.top + botonRect.height / 2;

      const anchoPista = pista.clientWidth;
      const altoPista = pista.clientHeight;

      const anchoTarjeta = tarjeta.offsetWidth;
      const altoTarjeta = tarjeta.offsetHeight;

      let izquierda;
      let arriba;

      // Ubicación de cada tarjeta:
      // 0 = derecha / 1 = izquierda / etc.
      const lados = [
        "derecha",   // Curva 01
        "izquierda", // Curva 02
        "izquierda", // Curva 03
        "derecha",   // Curva 04
        "izquierda", // Curva 05
        "izquierda", // Curva 06
        "izquierda"  // Curva 07
      ];

      const lado = lados[indice] || "derecha";

      if (lado === "derecha") {
        izquierda = centroX + 32;

        if (izquierda + anchoTarjeta > anchoPista - 12) {
          izquierda = centroX - anchoTarjeta - 32;
        }

      } else {
        izquierda = centroX - anchoTarjeta - 32;

        if (izquierda < 12) {
          izquierda = centroX + 32;
        }
      }

      izquierda = Math.max(
        12,
        Math.min(izquierda, anchoPista - anchoTarjeta - 12)
      );

      arriba = centroY - altoTarjeta / 2;

      arriba = Math.max(
        12,
        Math.min(arriba, altoPista - altoTarjeta - 12)
      );

      tarjeta.style.left = `${izquierda}px`;
      tarjeta.style.top = `${arriba}px`;
    }


    function seleccionarCurva(boton) {

      const indice = Number(boton.dataset.curva);
      const datos = curvas[indice];

      if (!datos) return;

      numero.textContent = datos.numero;
      etiqueta.textContent = datos.etiqueta;
      titulo.textContent = datos.titulo;
      texto.textContent = datos.texto;
      codigo.textContent = datos.codigo;

      // Actualizar TEAM RADIO
      if (radioMensaje) {
        radioMensaje.textContent = `«${datos.radio}»`;
      }

      if (radioSector) {
        radioSector.textContent = `SECTOR 0${indice + 1} / ACTIVE`;
      }

      // Actualizar botones activos
      botones.forEach((otroBoton) => {

        const seleccionado = otroBoton === boton;

        otroBoton.classList.toggle("activa", seleccionado);

        otroBoton.setAttribute(
          "aria-pressed",
          String(seleccionado)
        );
      });

      requestAnimationFrame(() => {
        posicionarTarjeta(boton, indice);
      });
    }


    // Activar botones de las curvas
    botones.forEach((boton) => {
      boton.addEventListener("click", () => {
        seleccionarCurva(boton);
      });
    });


    // Recalcular posición al cambiar el tamaño
    window.addEventListener("resize", () => {

      const botonActivo = document.querySelector(".curva.activa");

      if (botonActivo) {
        requestAnimationFrame(() => {
          posicionarTarjeta(
            botonActivo,
            Number(botonActivo.dataset.curva)
          );
        });
      }
    });


    // Seleccionar primera curva al cargar
    const primeraCurva =
      document.querySelector('.curva[data-curva="0"]') || botones[0];

    seleccionarCurva(primeraCurva);

  } else {
    console.warn("No se encontraron los elementos del circuito interactivo.");
  }


  /* =====================================
     MENÚ HAMBURGUESA
  ===================================== */

  const btnMenu = document.querySelector("#btnMenu");
  const mainNav = document.querySelector("#mainNav");
  const scrim = document.querySelector("#scrim");

  if (btnMenu && mainNav) {

    function cerrarMenu() {

      mainNav.classList.remove("is-open");

      btnMenu.setAttribute("aria-expanded", "false");
      btnMenu.setAttribute("aria-label", "Abrir menú");

      if (scrim) scrim.hidden = true;
    }

    function abrirMenu() {

      mainNav.classList.add("is-open");

      btnMenu.setAttribute("aria-expanded", "true");
      btnMenu.setAttribute("aria-label", "Cerrar menú");

      if (scrim) scrim.hidden = false;
    }

    btnMenu.addEventListener("click", () => {

      const menuAbierto = mainNav.classList.contains("is-open");

      if (menuAbierto) {
        cerrarMenu();
      } else {
        abrirMenu();
      }
    });

    if (scrim) {
      scrim.addEventListener("click", cerrarMenu);
    }

    mainNav.querySelectorAll("a").forEach((enlace) => {
      enlace.addEventListener("click", cerrarMenu);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 700) cerrarMenu();
    });
  }


  /* =====================================
     SCROLL SUAVE
  ===================================== */

  document.querySelectorAll('a[href^="#"]').forEach((enlace) => {

    enlace.addEventListener("click", (evento) => {

      const href = enlace.getAttribute("href");
      const destino = document.querySelector(href);

      if (!destino) return;

      evento.preventDefault();

      destino.scrollIntoView({
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches ? "auto" : "smooth",
        block: "start"
      });
    });
  });

});


/* =========================================
   LICENCIA DE CONTACTO — GIRAR TARJETA
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  const licenciaFlip = document.querySelector(".licencia-flip");
  const licenciaGirar = document.querySelector(".licencia-girar");

  if (licenciaFlip && licenciaGirar) {

    licenciaGirar.addEventListener("click", () => {

      const estaGirado = licenciaFlip.classList.toggle("girada");

      licenciaGirar.setAttribute("aria-pressed", estaGirado);

      licenciaGirar.setAttribute(
        "aria-label",
        estaGirado
          ? "Volver al frente de la licencia"
          : "Dar vuelta la licencia para ver los datos de contacto"
      );

      const icono = licenciaGirar.querySelector(".licencia-girar-icono");

      if (icono) {
        icono.textContent = estaGirado ? "↶" : "↻";
      }
    });
  }

});
