document.addEventListener("DOMContentLoaded", () => {

  // === 1. MODO CLARO / OSCURO ===
  const themeToggle = document.getElementById("theme-toggle");
  const htmlElement = document.documentElement;

  // El tema guardado se aplica siempre, aunque la página no tenga botón
  const savedTheme = localStorage.getItem("theme") || "light";
  htmlElement.setAttribute("data-bs-theme", savedTheme);

  // Solo si esta página tiene el botón (el login no lo tiene)
  if (themeToggle) {
    themeToggle.textContent = savedTheme === "dark" ? "Modo claro" : "Modo oscuro";

    themeToggle.addEventListener("click", () => {
      const currentTheme = htmlElement.getAttribute("data-bs-theme");
      const newTheme = currentTheme === "dark" ? "light" : "dark";

      htmlElement.setAttribute("data-bs-theme", newTheme);
      localStorage.setItem("theme", newTheme);
      themeToggle.textContent = newTheme === "dark" ? "Modo claro" : "Modo oscuro";
    });
  }

  // === 2. VALIDACIÓN DEL FORMULARIO DE LOGIN ===
  const form = document.getElementById("login-form");

  // Solo si esta página tiene formulario (el index no lo tiene)
  if (form) {
    form.addEventListener("submit", (e) => {
      // Si fallan los required, minlength, type="email"...
      if (!form.checkValidity()) {
        e.preventDefault();
        e.stopPropagation();
      } else {
        alert("¡Formulario enviado con éxito!");
      }

      // Bootstrap pinta los campos en rojo o verde con esta clase
      form.classList.add("was-validated");
    }, false);
  }

  // === 3. SONIDO DE ESTRELLAS AL PULSAR "VER CATÁLOGO" ===
  const botonCatalogo = document.getElementById("ver-catalogo");
  const sonidoEstrellas = document.getElementById("sonido-estrellas");

  // Solo si esta página tiene el botón y el sonido (el login no los tiene)
  if (botonCatalogo && sonidoEstrellas) {
    sonidoEstrellas.volume = 0.6;

    botonCatalogo.addEventListener("click", () => {
      // Vuelvo al principio por si se pulsa varias veces seguidas
      sonidoEstrellas.currentTime = 0;

      // Si el navegador no puede reproducirlo, no pasa nada
      sonidoEstrellas.play().catch(() => {});
    });
  }
});