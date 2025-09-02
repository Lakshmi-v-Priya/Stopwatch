let startTime = 0;
let updatedTime = 0;
let difference = 0;
let timerInterval;
let running = false;

const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

function updateTime() {
  updatedTime = new Date().getTime();
  difference = updatedTime - startTime;

  let minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  let seconds = Math.floor((difference % (1000 * 60)) / 1000);
  let milliseconds = difference % 1000;

  display.innerHTML = 
    (minutes < 10 ? "0" : "") + minutes + " : " +
    (seconds < 10 ? "0" : "") + seconds + " : " +
    (milliseconds < 100 ? (milliseconds < 10 ? "00" : "0") : "") + milliseconds;
}

startBtn.addEventListener("click", () => {
  if (!running) {
    startTime = new Date().getTime() - difference;
    timerInterval = setInterval(updateTime, 10);
    running = true;
  }
});

pauseBtn.addEventListener("click", () => {
  if (running) {
    clearInterval(timerInterval);
    running = false;
  }
});

resetBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  running = false;
  difference = 0;
  display.innerHTML = "00 : 00 : 000";
});
