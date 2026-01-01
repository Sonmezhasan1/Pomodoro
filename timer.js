const timer = document.getElementById("timer");
let totalSeconds = 15 * 60;
let startSeconds = 15 * 60;
let isRunning = false;
let intervalId = null;

render();

function render() {
  const minutes = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  timer.textContent =
  String(minutes).padStart(2, "0") + ":" + String(secs).padStart(2, "0");
}

function tick() {
  if (totalSeconds > 0) totalSeconds--;
  render();
  if (totalSeconds === 0) stopTimer();
}

function startTimer() {
  if (intervalId !== null) return;
  intervalId = setInterval(tick, 1000);
  isRunning = true;
}

function stopTimer() {
  clearInterval(intervalId);
  intervalId = null;
  isRunning = false;
}

function pauseResume(button) {
  if (isRunning) {
    stopTimer();
    button.textContent = "resume"; // CHANGED: update text when paused
  } else {
    startTimer();
    button.textContent = "pause"; // CHANGED: update text when running
  }
}

function restart() {
  stopTimer();
  totalSeconds = startSeconds;
  render();
}

// CHANGED: your HTML calls editTime() so the function name must match
function editTime() {
  const input = prompt("Enter new time in minutes:");
  const newMinutes = Number(input);

  if (!isNaN(newMinutes) && newMinutes > 0) {
    stopTimer(); 
    startSeconds = newMinutes * 60; 
    totalSeconds = startSeconds;    

    render();
  } else {
    alert("Please enter a valid number greater than 0");
  }
}
