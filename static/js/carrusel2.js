document.addEventListener("DOMContentLoaded", () => {

  const track = document.getElementById("related");
  const nextBtn = document.querySelector(".next");
  const prevBtn = document.querySelector(".prev");

  let scroll = 0;

  const items = Object.values(productos);

  // 🔥 cortar texto sin romper palabras
  function cortarTexto(texto, limite) {
    if (texto.length <= limite) return texto;
    return texto.substr(0, texto.lastIndexOf(' ', limite)) + '...';
  }

  // renderizar
  track.innerHTML = items.map(item => `
    <div class="product-card">
      <img src="${item.imagen}" alt="${item.nombre}">
      <h3>${item.nombre}</h3>
      <p>${cortarTexto(item.descripcion, 100)}</p>
      <a href="/detalles?p=${item.id}">Ver detalles</a>
    </div>
  `).join("");

  // ancho dinámico
  function getCardWidth() {
    const card = document.querySelector(".product-card");
    const gap = 20;
    return card.offsetWidth + gap;
  }

  function move() {
    track.style.transform = `translateX(-${scroll}px)`;
  }

  nextBtn.addEventListener("click", () => {
    scroll += getCardWidth();

    if (scroll >= track.scrollWidth - track.clientWidth) {
      scroll = 0;
    }

    move();
  });

  prevBtn.addEventListener("click", () => {
    scroll -= getCardWidth();

    if (scroll < 0) {
      scroll = track.scrollWidth - track.clientWidth;
    }

    move();
  });

  // autoplay
  setInterval(() => {
    nextBtn.click();
  }, 4000);

});