const btn = document.getElementById('nav-toggle');
const nav = document.getElementById('site-nav');

btn.addEventListener('click', () => {
  const isOpen = btn.getAttribute('aria-expanded') === 'true';
  btn.setAttribute('aria-expanded', String(!isOpen));
  nav.hidden = false; // always keep it in DOM for animation
  if (isOpen) {
    btn.setAttribute('aria-label', 'Open menu');
  } else {
    btn.setAttribute('aria-label', 'Close menu');
  }
}); 

