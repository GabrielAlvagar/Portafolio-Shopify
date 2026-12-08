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

document.querySelectorAll('[data-carousel]').forEach((carousel) => {
  const track = carousel.querySelector('[data-carousel-track]');
  const slides = Array.from(track.querySelectorAll('[data-caption]'));
  const caption = carousel.querySelector('[data-carousel-caption]');
  let current = 0;

  function showCaption(index) {
    current = index;
    caption.textContent = `${slides[index].dataset.caption} · ${index + 1} / ${slides.length}`;
    slides.forEach((slide, position) => {
      slide.tabIndex = position === index ? 0 : -1;
    });
  }

  function move(step) {
    const index = (current + step + slides.length) % slides.length;
    track.scrollTo({ left: track.clientWidth * index, behavior: 'instant' });
    showCaption(index);
  }

  track.addEventListener('scroll', () => {
    if (!track.clientWidth) return;
    const index = Math.round(track.scrollLeft / track.clientWidth);
    if (index >= 0 && index < slides.length && index !== current) showCaption(index);
  }, { passive: true });

  carousel.querySelector('[data-carousel-prev]').addEventListener('click', () => move(-1));
  carousel.querySelector('[data-carousel-next]').addEventListener('click', () => move(1));
  showCaption(0);
  carousel.querySelector('[data-carousel-controls]').hidden = false;
  carousel.classList.add('is-ready');
});
