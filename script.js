/* NAVBAR JS - Funções simples e reutilizáveis */

// Elementos
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Função: Toggle Menu
function toggleMenu() {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
}

// Função: Fechar Menu
function closeMenu() {
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
}

// Evento: Click no hamburguer
navToggle.addEventListener('click', toggleMenu);

// Evento: Click nos links (fecha menu no mobile)
navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
});

// Evento: Click fora do menu (fecha menu)
document.addEventListener('click', (e) => {
    if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
        closeMenu();
    }
});

// Opcional: Navbar muda ao fazer scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.nav');
    if (window.scrollY > 100) {
        nav.style.background = '#222'; // cor ao scroll - EDITE AQUI
    } else {
        nav.style.background = 'var(--nav-bg)';
    }
});