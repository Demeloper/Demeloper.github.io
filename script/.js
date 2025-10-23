const btn = document.getElementById('nav-toggle');
const nav = document.getElementById('site-nav');

btn.addEventListener('click', () => {
    const isOpen = btn.getAttribute('aria-expanded') === 'true'; 
    btn.setAttribute('aria-expanded', String(!isOpen));
    nav.hidden = isOpen; 
}); 

