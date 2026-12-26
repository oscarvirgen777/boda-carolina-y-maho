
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
  const reproductor = document.getElementById("reproductorVinilo");
  const boton = document.getElementById("botonMusica");
  const estado = document.getElementById("estadoMusica");

  if (!musica || !reproductor || !boton || !estado) {
    console.warn("Faltan elementos del reproductor de música.");
    return;
  }

  musica.volume = 0.7;
  musica.loop = true;

  // Actualizar apariencia según el estado de la canción.
  function actualizarReproductor() {
    const reproduciendo = !musica.paused;

    reproductor.classList.toggle("reproduciendo", reproduciendo);

    estado.textContent = reproduciendo
      ? "REPRODUCIENDO"
      : "EN PAUSA";

    boton.textContent = reproduciendo ? "Ⅱ" : "▶";

    boton.setAttribute(
      "aria-label",
      reproduciendo ? "Pausar canción" : "Reproducir canción"
    );
  }

  // Reproducir la canción.
  async function reproducirMusica() {
    try {
      await musica.play();
    } catch (error) {
      console.log("El navegador bloqueó la reproducción automática.");
    }

    actualizarReproductor();
  }

  // Botón de reproducción y pausa.
  boton.addEventListener("click", async () => {
    if (musica.paused) {
      await reproducirMusica();
    } else {
      musica.pause();
    }
  });

  // Sincronizar los cambios del audio.
  musica.addEventListener("play", actualizarReproductor);
  musica.addEventListener("pause", actualizarReproductor);
  musica.addEventListener("ended", actualizarReproductor);

  // Intentar reproducir automáticamente.
  reproducirMusica();

  actualizarReproductor();
}


// ==========================================
// INICIAR LA INVITACIÓN
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  iniciarContador();
  iniciarReproductor();
});
