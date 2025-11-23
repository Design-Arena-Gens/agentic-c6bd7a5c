// Year in footer
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// IntersectionObserver for reveal animations
const revealables = Array.from(document.querySelectorAll('.reveal'));
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.2 });
  revealables.forEach(el => observer.observe(el));
} else {
  revealables.forEach(el => el.classList.add('is-visible'));
}

// Accessible testimonials carousel
(function(){
  const viewport = document.querySelector('.carousel-viewport');
  if (!viewport) return;
  const slides = Array.from(viewport.querySelectorAll('.testimonial'));
  const prevBtn = document.querySelector('.carousel-btn[data-dir="-1"]');
  const nextBtn = document.querySelector('.carousel-btn[data-dir="1"]');
  let index = slides.findIndex(s => s.hasAttribute('data-active'));
  if (index < 0) index = 0;

  function setActive(nextIndex){
    slides[index].removeAttribute('data-active');
    index = (nextIndex + slides.length) % slides.length;
    slides[index].setAttribute('data-active', '');
  }

  prevBtn?.addEventListener('click', () => setActive(index - 1));
  nextBtn?.addEventListener('click', () => setActive(index + 1));

  // Keyboard support
  viewport.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); setActive(index - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); setActive(index + 1); }
  });
  viewport.tabIndex = 0;

  // Auto-advance with reduced motion awareness
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReduced) {
    setInterval(() => setActive(index + 1), 6000);
  }
})();
