const pages = document.querySelector('#pages');
const slides = Array.from(document.querySelectorAll('main > section'));
const previous = document.querySelector('#previous');
const next = document.querySelector('#next');
const rate = document.querySelector('#rate');
const reading = document.querySelector('#reading');
let active = 0;

function showSlide(focusHeading) {
  const requested = slides.findIndex(slide => '#' + slide.id === location.hash);
  active = Math.max(0, requested);
  slides.forEach((slide, index) => { slide.hidden = index !== active; });
  pages.value = slides[active].id;
  previous.disabled = active === 0;
  next.disabled = active === slides.length - 1;
  document.querySelector('#position').textContent = (active + 1) + ' / ' + slides.length;
  if (focusHeading) slides[active].querySelector('h1, h2').focus();
}

previous.addEventListener('click', () => { location.hash = slides[active - 1].id; });
next.addEventListener('click', () => { location.hash = slides[active + 1].id; });
pages.addEventListener('change', () => { location.hash = pages.value; });
window.addEventListener('hashchange', () => showSlide(true));
document.querySelector('nav').hidden = false;
showSlide(false);

function draw(canvas, sampleRate) {
  const context = canvas.getContext('2d');
  if (!context) return;
  const duration = 0.5;
  const width = canvas.width;
  const height = canvas.height;
  const x = time => 12 + time / duration * (width - 24);
  const signal = (time, frequency) => Math.cos(2 * Math.PI * frequency * time);
  const y = value => height / 2 - value * height * 0.36;
  const alias = Math.abs(9 - sampleRate * Math.round(9 / sampleRate));
  context.clearRect(0, 0, width, height);
  context.fillStyle = '#d7e0ea';
  context.fillRect(12, y(0), width - 24, 1);

  for (const [frequency, color, dash] of [[9, '#006f66', []], [alias, '#a33e0b', [9, 7]]]) {
    if (dash.length && alias === 9) continue;
    context.strokeStyle = color;
    context.lineWidth = 3;
    context.setLineDash(dash);
    context.beginPath();
    for (let point = 0; point <= 440; point++) {
      const time = duration * point / 440;
      if (point === 0) context.moveTo(x(time), y(signal(time, frequency)));
      else context.lineTo(x(time), y(signal(time, frequency)));
    }
    context.stroke();
  }

  context.fillStyle = '#10243a';
  for (let point = 0; point <= sampleRate * duration; point++) {
    const time = point / sampleRate;
    context.beginPath();
    context.arc(x(time), y(signal(time, 9)), 5, 0, Math.PI * 2);
    context.fill();
  }
  return alias;
}

draw(document.querySelector('#comparison'), 12);
function updateExperiment() {
  const sampleRate = Number(rate.value);
  const alias = Math.abs(9 - sampleRate * Math.round(9 / sampleRate));
  const conclusion = sampleRate > 18 ? '9 Hz 低于奈奎斯特频率。'
    : sampleRate === 18 ? '9 Hz 恰在奈奎斯特频率，仍处于临界采样。'
    : '9 Hz 的折叠频率为 ' + alias + ' Hz。';
  reading.textContent = sampleRate + ' Hz。' + conclusion;
  draw(document.querySelector('#experiment'), sampleRate);
}
rate.addEventListener('input', updateExperiment);
updateExperiment();
