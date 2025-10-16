document.addEventListener("DOMContentLoaded", () => {
  const headers = document.querySelectorAll(".accordion-header");

  headers.forEach(button => {
    button.addEventListener("click", () => {
      const item = button.parentElement;
      const wasActive = item.classList.contains("active");

      // Cierra todos los demás items
      document.querySelectorAll(".accordion-item").forEach(i => i.classList.remove("active"));

      // Si el actual no estaba abierto, lo abre
      if (!wasActive) item.classList.add("active");
    });
  });
});
