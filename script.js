const btn = document.getElementById('holdBtn');
const progress = document.getElementById('progress');
const btnText = document.getElementById('btnText');
const status = document.getElementById('status');

let holdTimer = null;
let progressValue = 0;
let isDone = false;

const HOLD_TIME = 1500;
const INTERVAL = 20;

function startHold() {
  if (isDone) return;

  btn.classList.add('holding');
  status.textContent = 'Keep holding...';
  status.classList.remove('success');

  holdTimer = setInterval(() => {
    progressValue += (INTERVAL / HOLD_TIME) * 100;
    progress.style.width = progressValue + '%';

    if (progressValue >= 100) {
      complete();
    }
  }, INTERVAL);
}

function stopHold() {
  if (isDone) return;

  clearInterval(holdTimer);
  progressValue = 0;
  progress.style.width = '0%';
  btn.classList.remove('holding');
  btnText.textContent = 'Hold to Confirm';
  status.textContent = 'Waiting...';
}

function complete() {
  clearInterval(holdTimer);
  isDone = true;
  progress.style.width = '100%';
  btn.classList.remove('holding');
  btn.classList.add('done');
  btnText.textContent = 'Confirmed ✓';
  status.textContent = 'Success!';
  status.classList.add('success');

  // Auto reset after 2s
  setTimeout(() => {
    isDone = false;
    progressValue = 0;
    progress.style.width = '0%';
    btn.classList.remove('done');
    btnText.textContent = 'Hold to Confirm';
    status.textContent = 'Waiting...';
    status.classList.remove('success');
  }, 2000);
}

btn.addEventListener('mousedown', startHold);
btn.addEventListener('mouseup', stopHold);
btn.addEventListener('mouseleave', stopHold);

btn.addEventListener('touchstart', (e) => {
  e.preventDefault();
  startHold();
}, { passive: false });

btn.addEventListener('touchend', stopHold);