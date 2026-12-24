
// Cuenta regresiva únicamente para el día de la recepción.

function actualizarContador() {

  const contador = document.querySelector(".contador");

  if (!contador) return;

  const fechaRecepcion = new Date(contador.dataset.date).getTime();

  const ahora = Date.now();

  const diferencia = Math.max(0, fechaRecepcion - ahora);

  const dias = Math.floor(
    diferencia / (1000 * 60 * 60 * 24)
  );

  const horas = Math.floor(
    (diferencia / (1000 * 60 * 60)) % 24
  );

  const minutos = Math.floor(
    (diferencia / (1000 * 60)) % 60
  );

  const segundos = Math.floor(
    (diferencia / 1000) % 60
  );

  contador.querySelector("[data-days]").textContent =
    String(dias).padStart(2, "0");

  contador.querySelector("[data-hours]").textContent =
    String(horas).padStart(2, "0");

  contador.querySelector("[data-minutes]").textContent =
    String(minutos).padStart(2, "0");

  contador.querySelector("[data-seconds]").textContent =
    String(segundos).padStart(2, "0");
}

actualizarContador();

setInterval(actualizarContador, 1000);

// La música se reproduce cuando el invitado presiona Play.
// Los navegadores suelen bloquear la reproducción automática.
