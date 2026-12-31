document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("carouselContainer");
  const cards = document.querySelectorAll(".service-card");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  let currentIndex = 0; // Inicia con la primera tarjeta seleccionada

  function updateCarousel() {
    cards.forEach((card, index) => {
      if (index === currentIndex) {
        card.classList.add("active");
      } else {
        card.classList.remove("active");
      }
    });

    // 2. Calcular el desplazamiento para centrar la tarjeta activa
    const activeCard = cards[currentIndex];

    // Obtener la posición central de la tarjeta respecto a su contenedor
    const cardCenter = activeCard.offsetLeft + activeCard.offsetWidth / 2;
    // Obtener el centro visible del contenedor
    const containerCenter = container.offsetWidth / 2;

    // Realizar el scroll exactamente hacia el punto calculado
    container.scrollTo({
      left: cardCenter - containerCenter,
      behavior: "smooth",
    });

    // 3. Activar / Desactivar botones si llegamos a los extremos (no infinito)
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === cards.length - 1;
  }

  // Evento Botón Siguiente
  nextBtn.addEventListener("click", () => {
    if (currentIndex < cards.length - 1) {
      currentIndex++;
      updateCarousel();
    }
  });

  prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateCarousel();
    }
  });

  window.addEventListener("resize", updateCarousel);

  setTimeout(updateCarousel, 100);
});

// Botón flotante: aparece cuando no hay otro botón de agendar a la vista
document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector("header");
  const flotante = document.querySelector(".boton-flotante");
  const objetivos = document.querySelectorAll(".agendar-inicio, #agendar");
  const enPantalla = new Set();

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          enPantalla.add(entrada.target);
        } else {
          enPantalla.delete(entrada.target);
        }
      });

      flotante.classList.toggle("visible", enPantalla.size === 0);
    },
    { rootMargin: `-${header.offsetHeight}px 0px 0px 0px` }
  );

  objetivos.forEach((objetivo) => observador.observe(objetivo));
});
