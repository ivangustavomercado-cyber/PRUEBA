document.addEventListener("DOMContentLoaded", () => {
  console.log("Bienvenidos al Centro de Salud!");

  const nube = document.querySelector('.nubesita-flotante');
  const popup = document.getElementById('popup-imagen');
  const cerrar = document.getElementById('cerrar-popup');

  if (nube && popup && cerrar) {
    nube.addEventListener('click', function(e) {
      e.preventDefault();
      popup.style.display = 'block';
    });

    cerrar.addEventListener('click', function() {
      popup.style.display = 'none';
    });
  } else {
    console.error("Alguno de los elementos no fue encontrado.");
  }
});
// Scroll suave para los enlaces internos
document.querySelectorAll('a.nav-link[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});