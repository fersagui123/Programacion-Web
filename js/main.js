// Año dinámico en el footer
const spanAnio = document.getElementById('anio');
if (spanAnio) spanAnio.textContent = new Date().getFullYear();


// Toggle menú móvil
const btnToggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');
if (btnToggle && nav) {
btnToggle.addEventListener('click', () => {
const abierto = nav.classList.toggle('abierto');
btnToggle.setAttribute('aria-expanded', String(abierto));
});
}


// Validación simple del formulario de contacto
const form = document.getElementById('contacto');
if (form) {
form.addEventListener('submit', (e) => {
e.preventDefault();
alert('¡Gracias! Tu mensaje fue enviado (demo).');
form.reset();
});
}
