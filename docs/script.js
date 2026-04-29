// Lazy-load fallback para navegadores sin soporte nativo
document.querySelectorAll('img[loading="lazy"]').forEach(img => {
  if ('loading' in HTMLImageElement.prototype) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.src = entry.target.dataset.src || entry.target.src;
        observer.unobserve(entry.target);
      }
    });
  });
  observer.observe(img);
});

// Pausa el hero cuando sale de viewport (ahorra batería)
const heroVideo = document.getElementById('hero-video');
if (heroVideo) {
  const observer = new IntersectionObserver(
    ([entry]) => entry.isIntersecting ? heroVideo.play() : heroVideo.pause(),
    { threshold: 0.1 }
  );
  observer.observe(heroVideo);
}
