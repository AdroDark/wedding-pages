const registrationTime = Date.parse('2027-07-17T12:20:00+03:00');
const countdown = document.querySelector('.countdown');
const hours = document.querySelector('#countdown-hours');
const minutes = document.querySelector('#countdown-minutes');
const seconds = document.querySelector('#countdown-seconds');
const secondMs = 1_000;
const numberFormat = new Intl.NumberFormat('ru-RU');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let timer;

function showValue(element, value) {
  if (element.textContent === value) return;

  const hadValue = element.textContent !== '';
  element.textContent = value;

  if (hadValue && !reducedMotion.matches) {
    element.animate(
      [{ opacity: 0.45, transform: 'translateY(0.16em)' }, { opacity: 1, transform: 'translateY(0)' }],
      { duration: 220, easing: 'ease-out' }
    );
  }
}

function updateCountdown() {
  clearTimeout(timer);
  const remainingMs = registrationTime - Date.now();
  countdown.hidden = false;

  if (remainingMs <= 0) {
    countdown.textContent = 'Мероприятие началось!';
    return;
  }

  const totalSeconds = Math.ceil(remainingMs / secondMs);
  const totalMinutes = Math.floor(totalSeconds / 60);
  showValue(hours, numberFormat.format(Math.floor(totalMinutes / 60)));
  showValue(minutes, String(totalMinutes % 60).padStart(2, '0'));
  showValue(seconds, String(totalSeconds % 60).padStart(2, '0'));
  timer = setTimeout(updateCountdown, remainingMs % secondMs || secondMs);
}

updateCountdown();
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) updateCountdown();
});
