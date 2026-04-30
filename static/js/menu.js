// Menú desplegable
const menuBtn = document.getElementById('menuBtn');
const dropdownMenu = document.getElementById('dropdownMenu');

if (menuBtn && dropdownMenu) {
  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdownMenu.classList.toggle('active');
  });

  // Cerrar al hacer clic fuera del menú
  document.addEventListener('click', () => {
    dropdownMenu.classList.remove('active');
  });

  // Cerrar al hacer clic en un enlace
  document.querySelectorAll('.dropdown-menu a').forEach((link) => {
    link.addEventListener('click', () => {
      dropdownMenu.classList.remove('active');
    });
  });

  // Evita que el menú móvil quede visible al volver a escritorio.
  window.addEventListener('resize', () => {
    if (window.innerWidth > 992) {
      dropdownMenu.classList.remove('active');
    }
  });
}

