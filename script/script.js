// If your uploaded file is named ".js", either rename it to "script.js"
// or change the <script src> in index.html to ".js".

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

const btn = document.getElementById('nav-toggle');
const nav = document.getElementById('site-nav');
const DESKTOP_BP = 769; // keep in sync with CSS @media (min-width: 769px)

function setMenu(open) {
  if (!btn || !nav) return;
  btn.setAttribute('aria-expanded', String(open));
  btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  nav.hidden = false;               // keep in DOM for animation
  nav.classList.toggle('open', open);
}

function syncOnResize() {
  if (window.innerWidth >= DESKTOP_BP) {
    setMenu(true);  // show inline on desktop
  } else {
    setMenu(false); // closed by default on mobile
  }
}

btn?.addEventListener('click', () => {
  const isOpen = btn.getAttribute('aria-expanded') === 'true';
  setMenu(!isOpen);
});

window.addEventListener('resize', syncOnResize);
window.addEventListener('DOMContentLoaded', syncOnResize);
