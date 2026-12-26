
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
// REPRODUCTOR DE MÚSICA
// ==========================================


function iniciarReproductor() {
  const musica = document.getElementById("musicaBoda");
  const tocadiscos = document.getElementById("tocadiscos");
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

    estado.textContent = reproduciendo ? "Sonando" : "En pausa";

    tocadiscos.setAttribute(
      "aria-label",
      reproduciendo ? "Pausar música" : "Reproducir música"
    );
  }

  tocadiscos.addEventListener("click", async () => {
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
  });

  musica.addEventListener("play", actualizarEstado);
  musica.addEventListener("pause", actualizarEstado);
  musica.addEventListener("ended", actualizarEstado);

  actualizarEstado();
}

// ==========================================
// INICIAR LA INVITACIÓN
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  iniciarContador();
  iniciarReproductor();
});
