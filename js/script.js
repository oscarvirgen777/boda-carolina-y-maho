"use strict";

// ==========================================
// CUENTA REGRESIVA DE LA RECEPCIÓN
// ==========================================

function iniciarContador() {
  const contador = document.querySelector(".contador");

  if (!contador) return;

  const fechaRecepcion = new Date(contador.dataset.date).getTime();

  if (Number.isNaN(fechaRecepcion)) {
    console.error("La fecha de recepción no es válida.");
    return;
  }

  function actualizarContador() {
    const diferencia = Math.max(0, fechaRecepcion - Date.now());

    const dias = Math.floor(diferencia / 86400000);
    const horas = Math.floor((diferencia / 3600000) % 24);
    const minutos = Math.floor((diferencia / 60000) % 60);
    const segundos = Math.floor((diferencia / 1000) % 60);

    const valores = {
      "[data-days]": dias,
      "[data-hours]": horas,
      "[data-minutes]": minutos,
      "[data-seconds]": segundos
    };

    Object.entries(valores).forEach(([selector, valor]) => {
      const elemento = contador.querySelector(selector);

      if (elemento) {
        elemento.textContent = String(valor).padStart(2, "0");
      }
    });
  }

  actualizarContador();
  setInterval(actualizarContador, 1000);
}


// ==========================================
// SOBRE DE BIENVENIDA
// ==========================================

function iniciarSobre() {
  const sobre = document.getElementById("sobreInicial");
  const boton = document.getElementById("abrirInvitacion");
  const musica = document.getElementById("musicaBoda");

  if (!sobre || !boton) return;

  document.body.classList.add("sobre-bloqueado");

  boton.addEventListener("click", () => {
    if (boton.disabled) return;

    boton.disabled = true;

    // Iniciar la animación del sobre.
    sobre.classList.add("sobre-inicial--abriendo");

    // Intentar reproducir la música con el toque del usuario.
    if (musica) {
      musica.volume = 0.7;
      musica.loop = true;

      const reproduccion = musica.play();

      if (reproduccion) {
        reproduccion.catch((error) => {
          console.warn(
            "No se pudo iniciar la música automáticamente:",
            error
          );
        });
      }
    }

    // Cerrar visualmente la pantalla del sobre.
    setTimeout(() => {
      sobre.classList.add("sobre-inicial--cerrado");
      document.body.classList.remove("sobre-bloqueado");
    }, 1000);
  });
}


// ==========================================
// REPRODUCTOR DE MÚSICA
// ==========================================

function iniciarReproductor() {
  const musica = document.getElementById("musicaBoda");
  const tocadiscos = document.getElementById("tocadiscos");
  const discoMini = document.getElementById("discoMini");
  const estado = document.getElementById("estadoMusica");

  if (!musica || !tocadiscos || !estado) {
    console.warn("No se encontró el reproductor de música.");
    return;
  }

  musica.volume = 0.7;
  musica.loop = true;

  function actualizarEstado() {
    const reproduciendo = !musica.paused;

    tocadiscos.classList.toggle("reproduciendo", reproduciendo);
    tocadiscos.setAttribute("aria-pressed", String(reproduciendo));
    tocadiscos.setAttribute(
      "aria-label",
      reproduciendo ? "Pausar música" : "Reproducir música"
    );

    estado.textContent = reproduciendo ? "Sonando" : "En pausa";

    if (discoMini) {
      discoMini.classList.toggle("reproduciendo", reproduciendo);
      discoMini.setAttribute("aria-pressed", String(reproduciendo));
      discoMini.setAttribute(
        "aria-label",
        reproduciendo ? "Pausar música" : "Reproducir música"
      );
    }
  }

  async function cambiarMusica() {
    if (musica.paused) {
      try {
        await musica.play();
      } catch (error) {
        console.warn("El navegador bloqueó la reproducción:", error);
      }
    } else {
      musica.pause();
    }

    actualizarEstado();
  }

  tocadiscos.addEventListener("click", cambiarMusica);

  if (discoMini) {
    discoMini.addEventListener("click", cambiarMusica);

    function controlarDiscoFlotante() {
      discoMini.classList.toggle("visible", window.scrollY > 350);
    }

    window.addEventListener("scroll", controlarDiscoFlotante, {
      passive: true
    });

    controlarDiscoFlotante();
  }

  musica.addEventListener("play", actualizarEstado);
  musica.addEventListener("pause", actualizarEstado);
  musica.addEventListener("ended", actualizarEstado);

  actualizarEstado();
}



// ==========================================
// ANIMACIONES AL DESPLAZARSE
// ==========================================

function iniciarAnimacionesScroll() {
const elementos = document.querySelectorAll(
  ".seccion, .ubicaciones, .cierre, .portada__contenido, .pie__contenido"
);

  // Mostrar todo si el navegador no admite IntersectionObserver
  // o si el usuario prefiere movimiento reducido.
  const movimientoReducido = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (
    !("IntersectionObserver" in window) ||
    movimientoReducido
  ) {
    elementos.forEach((elemento) => {
      elemento.classList.add("visible");
    });
    return;
  }

  const observador = new IntersectionObserver(
    (entradas, observer) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          observer.unobserve(entrada.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  elementos.forEach((elemento) => {
    elemento.classList.add("aparecer");
    observador.observe(elemento);
  });
}


// ==========================================
// INICIAR LA INVITACIÓN
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  iniciarContador();
  iniciarReproductor();
  iniciarSobre();
  iniciarAnimacionesScroll();
});
