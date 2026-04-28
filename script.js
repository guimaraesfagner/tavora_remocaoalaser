// ========== MENU HAMBURGUER ==========
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

// ========== PARALAXE SUAVE ==========
const parallaxImg = document.getElementById('parallaxImg');
if (parallaxImg) {
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const yPos = scrolled * 0.2;
    parallaxImg.style.transform = `translateY(${yPos}px)`;
  });
}

// ========== FADE-IN OBSERVER ==========
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));