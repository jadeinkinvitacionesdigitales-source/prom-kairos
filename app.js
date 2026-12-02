const intro = document.querySelector('#intro');
const video = document.querySelector('#video');
const main = document.querySelector('main');
const audio = document.querySelector('#musica');
const sound = document.querySelector('#sonido');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
intro.hidden = false;
main.inert = true;
if (reduceMotion.matches) {
  video.autoplay = false;
  video.pause();
}
document.querySelector('#abrir').addEventListener('click', () => {
  video.pause();
  intro.hidden = true;
  main.inert = false;
  sound.hidden = false;
  window.scrollTo(0, 0);
  document.querySelector('h1').focus({ preventScroll: true });
  audio.play().catch(() => {});
});
sound.addEventListener('click', () => {
  if (audio.paused) audio.play().catch(() => {});
  else audio.pause();
});
function showSoundState() {
  sound.textContent = audio.paused ? 'Activar música' : 'Pausar música';
}
audio.addEventListener('play', showSoundState);
audio.addEventListener('pause', showSoundState);
const count = document.querySelectorAll('#contador b');
const eventTime = Date.parse('2026-12-22T21:00:00-05:00');
function updateCountdown() {
  let seconds = Math.max(0, Math.floor((eventTime - Date.now()) / 1000));
  if (!seconds) document.querySelector('#estado').textContent = 'Llegó la noche del Prom Kairos.';
  [86400, 3600, 60, 1].forEach((unit, index) => {
    count[index].textContent = String(Math.floor(seconds / unit)).padStart(2, '0');
    seconds %= unit;
  });
}
updateCountdown();
const timer = setInterval(() => {
  updateCountdown();
  if (Date.now() >= eventTime) clearInterval(timer);
}, 1000);
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add('en-vista');
      observer.unobserve(entry.target);
    }
  }
}, { threshold: 0.16 });
document.querySelectorAll('.escena').forEach((section) => observer.observe(section));
