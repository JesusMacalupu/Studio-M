// Cursor personalizado
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

window.addEventListener('mousemove', function (e) {
    cursorDot.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
    cursorOutline.style.transform = `translate(${e.clientX - 20}px, ${e.clientY - 20}px)`;
});

const interactiveElements = document.querySelectorAll('a, button, .service-card, .work-item, .btn-custom');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorOutline.style.transform += ' scale(1.4)';
        cursorOutline.style.borderColor = '#FF4D9E';
        cursorOutline.style.background = 'rgba(255,77,158,0.1)';
    });
    el.addEventListener('mouseleave', () => {
        cursorOutline.style.transform = cursorOutline.style.transform.replace(' scale(1.4)', '');
        cursorOutline.style.borderColor = 'rgba(192,242,230,0.6)';
        cursorOutline.style.background = 'transparent';
    });
});

// Scroll reveal
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
    });
}, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
reveals.forEach(el => observer.observe(el));

// Tilt effect for cards
const tiltCards = document.querySelectorAll('.service-card, .work-item');
tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)';
    });
});

// Toast notification estilo misión completada
function showToast(message, isSuccess = true) {
    const existingToast = document.querySelector('.toast');
    if (existingToast) existingToast.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    const icon = isSuccess ? '<i class="fas fa-trophy"></i>' : '<i class="fas fa-skull-crosswalk"></i>';
    const title = isSuccess ? '✦ MISIÓN COMPLETADA ✦' : '⚠ SISTEMA ALERTA ⚠';
    toast.innerHTML = `
      ${icon}
      <div class="toast-text">
        <div class="toast-title">${title}</div>
        <div class="toast-message">${message}</div>
      </div>
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 5000); // 5 segundos
}

// Form submission
const form = document.getElementById('contact-form');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const msg = document.getElementById('message').value.trim();
    if (name && email && msg) {
        showToast('¡Mensaje recibido! Un asesor te contactará en 24 horas.', true);
        form.reset();
    } else {
        showToast('Datos incompletos. La misión requiere todos los campos.', false);
    }
});

// Smooth scroll for all nav links
const allNavLinks = document.querySelectorAll('.nav-links a, .mobile-menu a, .btn-custom[href="#contact"]');
allNavLinks.forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const target = document.getElementById(targetId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            const mobileMenu = document.getElementById('mobileMenu');
            if (mobileMenu.classList.contains('active')) mobileMenu.classList.remove('active');
        }
    });
});

// Hamburguesa toggle
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => mobileMenu.classList.toggle('active'));
document.addEventListener('click', (e) => {
    if (!mobileMenu.contains(e.target) && !hamburger.contains(e.target) && mobileMenu.classList.contains('active')) {
        mobileMenu.classList.remove('active');
    }
});

// Parallax en forma flotante
const floatingShape = document.querySelector('.floating-shape');
window.addEventListener('mousemove', (e) => {
    if (!floatingShape) return;
    const xAxis = (window.innerWidth / 2 - e.pageX) / 45;
    const yAxis = (window.innerHeight / 2 - e.pageY) / 45;
    floatingShape.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg) translateZ(10px)`;
});