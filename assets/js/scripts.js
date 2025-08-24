// Seleccionamos los elementos del DOM que necesitamos
const botonMenu = document.getElementById("boton-menu");
const menuMovil = document.getElementById("menu-movil");
const iconoAbrir = document.getElementById("icono-abrir");
const iconoCerrar = document.getElementById("icono-cerrar");

// Añadimos un "escuchador" de eventos al botón para el clic
botonMenu.addEventListener("click", () => {
  // La función classList.toggle('hidden') añade la clase si no está, y la quita si ya está.
  // Esto es lo que crea el efecto de mostrar/ocultar.
  menuMovil.classList.toggle("hidden");

  // Intercambiamos los iconos de hamburguesa y 'X'
  iconoAbrir.classList.toggle("hidden");
  iconoCerrar.classList.toggle("hidden");
});
