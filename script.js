const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
const languageLink = document.querySelector('[data-language-switch]');

function syncLanguageLink() {
  const destination = new URL(languageLink.href);
  destination.hash = window.location.hash;
  languageLink.href = destination.href;
}

syncLanguageLink();
window.addEventListener('hashchange', syncLanguageLink);

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  nav.classList.toggle('open', !isOpen);
});

nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', 'false');
  nav.classList.remove('open');
}));

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduceMotion || !('IntersectionObserver' in window)) {
  document.querySelectorAll('.reveal').forEach((element) => element.classList.add('visible'));
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((element) => {
    if (element.getBoundingClientRect().top >= window.innerHeight) {
      element.classList.add('animate');
      observer.observe(element);
    }
  });
}

document.querySelector('#year').textContent = new Date().getFullYear();
