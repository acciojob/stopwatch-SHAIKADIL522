//your code here
const timeEl = document.getElementById("time");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const stopBtn = document.getElementById("stop");

let timerId = null;
let startTime = 0;
let elapsed = 0;      // ms saved from earlier runs
let isPaused = false;

function pad(n) {
  return String(n).padStart(2, "0");
}

function format(ms) {
  const total = Math.floor(ms / 1000);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return `${pad(h)}:${pad(m)}:${pad(s)}`;
}

function render() {
  timeEl.textContent = format(elapsed + (Date.now() - startTime));
}

function startTicking() {
  startTime = Date.now();
  timerId = setInterval(render, 100); // 100ms so display never lags behind
}

function start() {
  startBtn.disabled = true;
  pauseBtn.disabled = false;
  stopBtn.disabled = false;
  startTicking();
}

function pause() {
  if (!isPaused) {
    clearInterval(timerId);
    elapsed += Date.now() - startTime; // save progress
    isPaused = true;
    pauseBtn.textContent = "continue";
  } else {
    startTicking();                    // new startTime, keep elapsed
    isPaused = false;
    pauseBtn.textContent = "pause";
  }
}

function stop() {
  clearInterval(timerId);
  timerId = null;
  elapsed = 0;
  isPaused = false;
  timeEl.textContent = "00:00:00";
  pauseBtn.textContent = "pause";
  startBtn.disabled = false;
  pauseBtn.disabled = true;
  stopBtn.disabled = true;
}

// initial state
timeEl.textContent = "00:00:00";
pauseBtn.disabled = true;
stopBtn.disabled = true;