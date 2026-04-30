const botones = document.querySelectorAll(".filtro-btn");
const productos = document.querySelectorAll(".product-card");

let filtroActual = "all";
const MAX_VISIBLE = 9;

// Render con límite de 9 productos visibles
function renderProductos() {
  let contador = 0;

  productos.forEach(producto => {
    const categoria = producto.dataset.category;
    const coincide = (filtroActual === "all" || categoria === filtroActual);

    if (coincide && contador < MAX_VISIBLE) {
      producto.style.display = "block";
      contador++;
    } else {
      producto.style.display = "none";
    }
  });
}

// Eventos de filtros
botones.forEach(boton => {
  boton.addEventListener("click", () => {

    botones.forEach(btn => btn.classList.remove("active"));
    boton.classList.add("active");

    filtroActual = boton.dataset.filter;

    renderProductos();
  });
});

// Inicial
renderProductos();