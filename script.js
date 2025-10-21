const timerEL = document.querySelector('.timer');
const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const resetBtn = document.getElementById('reset');

let seconds = 0;
let interval = null;

function updateTimer() {
  const m = String(Math.floor(seconds / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');
  timerEL.textContent = `${m}:${s}`;
}

startBtn.addEventListener('click', () => {
  if (!interval) {
    interval = setInterval(() => {
      seconds++;
      updateTimer();
    }, 1000);
  }
});

stopBtn.addEventListener('click', () => {
  clearInterval(interval);
  interval = null;
});

resetBtn.addEventListener('click', () => {
  clearInterval(interval);
  interval = null;
  seconds = 0;
  updateTimer();
});

updateTimer();



//this is JavaScript
//this is JavaScript
//this is JavaScript
//this is JavaScript
//this is JavaScript
//this is JavaScript
//this is JavaScript
//this is JavaScript
//this is JavaScript
//this is JavaScript
//this is JavaScript
//this is JavaScript
//this is JavaScript
//this is JavaScript
//this is JavaScript
//this is JavaScript
//this is JavaScript
//this is JavaScript
//this is JavaScript
//this is JavaScript
//this is JavaScript
//this is JavaScript