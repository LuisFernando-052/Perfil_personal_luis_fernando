// Perfil Personal/assets/js/scripts.js

document.addEventListener('DOMContentLoaded', () => {

    // ----------------------------------------------------
    // 1. GESTIÓN DEL FOOTER: Actualización Automática del Año
    // ----------------------------------------------------
    const yearElement = document.getElementById('year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // ----------------------------------------------------
    // 2. GESTIÓN DEL MENÚ MÓVIL: Toggle (☰)
    // ----------------------------------------------------
    const navToggle = document.getElementById('navToggle');
    const nav = document.querySelector('header nav');
    const mobileNav = document.querySelector('.mobile-nav');

    if (navToggle && nav && mobileNav) {
        navToggle.addEventListener('click', () => {
            // Copia el contenido de la navegación principal para el menú móvil
            mobileNav.innerHTML = nav.innerHTML; 
            
            // Alterna la clase 'active' para manejar la visibilidad con CSS
            // (Se asume que el CSS oculta y muestra '.mobile-nav.active')
            mobileNav.classList.toggle('active');

            // Toggle inline style for quick visibility change (fallback)
            if (mobileNav.style.display === 'none' || mobileNav.style.display === '') {
                mobileNav.style.display = 'block';
            } else {
                mobileNav.style.display = 'none';
            }
        });
    }


    // ----------------------------------------------------
    // 3. GESTIÓN DEL MODO OSCURO (DARK MODE)
    // ----------------------------------------------------
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;

    // Carga la preferencia guardada al iniciar
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
    }

    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', () => {
            // Cambia la clase en el <body>
            body.classList.toggle('dark-mode');

            // Guarda la preferencia en el localStorage
            if (body.classList.contains('dark-mode')) {
                localStorage.setItem('theme', 'dark');
            } else {
                localStorage.setItem('theme', 'light');
            }
        });
    }

    // ----------------------------------------------------
    // 4. VALIDACIÓN BÁSICA DEL FORMULARIO DE CONTACTO
    // ----------------------------------------------------
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            // Esta es una validación simple solo para ejemplo
            const nombre = document.getElementById('nombre').value;
            const email = document.getElementById('email').value;
            const mensaje = document.getElementById('mensaje').value;

            if (!nombre || !email || !mensaje) {
                alert('Por favor, completa todos los campos requeridos.');
                e.preventDefault(); // Detiene el envío si faltan datos
            } else {
                // Simulación de envío exitoso
                alert('¡Mensaje enviado con éxito!');
                e.preventDefault(); // Detiene el envío real para que no recargue
                contactForm.reset();
            }
        });
    }
});