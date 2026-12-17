document.addEventListener('DOMContentLoaded', () => {
  const timerEl = document.getElementById('timer');

  const pad = (n) => String(n).padStart(2, '0');

  function updateTimer() {
    const now = new Date();
    // Ближайший 1 января, 00:00:00
    const newYear = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0);
    const diff = newYear - now;

    if (diff <= 0) {
      timerEl.textContent = '00:00:00';
      return;
    }

    const days = Math.floor(diff / 86400000);
    const hours = Math.floor(diff / 3600000) % 24;
    const minutes = Math.floor(diff / 60000) % 60;
    const seconds = Math.floor(diff / 1000) % 60;

    timerEl.textContent = `${pad(days)}:${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  }

  updateTimer();              // показать значения сразу, не ждём первую секунду
  setInterval(updateTimer, 1000);
});