const DEFAULT_DURATION = 25 * 60;
const STORAGE_KEY = "antiProcrastinationSessions";

const taskInput = document.getElementById("task-input");
const durationInput = document.getElementById("duration-input");
const timerDisplay = document.getElementById("timer-display");
const startButton = document.getElementById("start-btn");
const pauseButton = document.getElementById("pause-btn");
const resetButton = document.getElementById("reset-btn");
const focusMessage = document.getElementById("focus-message");
const sessionsCount = document.getElementById("sessions-count");

let selectedDuration = DEFAULT_DURATION;
let timeRemaining = DEFAULT_DURATION;
let timerInterval = null;
let completedSessions = Number.parseInt(localStorage.getItem(STORAGE_KEY), 10) || 0;
let resetBecauseHidden = false;

// Render the saved session count when the page loads.
updateSessionCount();
updateTimerDisplay();

startButton.addEventListener("click", startTimer);
pauseButton.addEventListener("click", pauseTimer);
resetButton.addEventListener("click", resetTimer);
document.addEventListener("visibilitychange", handleVisibilityChange);

function startTimer() {
  if (timerInterval) {
    return;
  }

  // Use the user's chosen session length before starting a new run.
  if (timeRemaining === selectedDuration) {
    selectedDuration = getDurationInSeconds();
    timeRemaining = selectedDuration;
    updateTimerDisplay();
  }

  const taskName = taskInput.value.trim();
  setFocusMessage(
    taskName ? `Locked in on: ${taskName}` : "Focus session in progress. Stay with the timer.",
    "success"
  );

  // Count down once per second and update the visible timer.
  timerInterval = window.setInterval(() => {
    timeRemaining -= 1;
    updateTimerDisplay(true);

    if (timeRemaining <= 0) {
      completeSession();
    }
  }, 1000);
}

function pauseTimer() {
  if (!timerInterval) {
    return;
  }

  window.clearInterval(timerInterval);
  timerInterval = null;
  setFocusMessage("Timer paused. Take a breath, then jump back in.", "");
}

function resetTimer() {
  window.clearInterval(timerInterval);
  timerInterval = null;
  selectedDuration = getDurationInSeconds();
  timeRemaining = selectedDuration;
  updateTimerDisplay();
  setFocusMessage("Ready to begin your next focus session.", "");
}

function updateTimerDisplay(animate = false) {
  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;
  timerDisplay.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  if (animate) {
    timerDisplay.classList.remove("tick");

    // Restart the animation so each second change gets a subtle pulse.
    window.requestAnimationFrame(() => {
      timerDisplay.classList.add("tick");
    });
  }
}

function completeSession() {
  window.clearInterval(timerInterval);
  timerInterval = null;
  selectedDuration = getDurationInSeconds();
  timeRemaining = selectedDuration;
  completedSessions += 1;
  localStorage.setItem(STORAGE_KEY, String(completedSessions));
  updateSessionCount();
  updateTimerDisplay();
  setFocusMessage("Excellent work. One full session completed.", "success");
  playCompletionSound();
  window.alert("Session Complete!");
}

function updateSessionCount() {
  sessionsCount.textContent = `Sessions Completed: ${completedSessions}`;
}

function getDurationInSeconds() {
  const customMinutes = Number.parseInt(durationInput.value, 10);

  if (Number.isNaN(customMinutes) || customMinutes < 1) {
    durationInput.value = String(DEFAULT_DURATION / 60);
    return DEFAULT_DURATION;
  }

  return customMinutes * 60;
}

function handleVisibilityChange() {
  if (document.hidden) {
    if (!timerInterval) {
      return;
    }

    // Leaving the tab cancels the current run and restores the selected session length.
    window.clearInterval(timerInterval);
    timerInterval = null;
    selectedDuration = getDurationInSeconds();
    timeRemaining = selectedDuration;
    updateTimerDisplay();
    resetBecauseHidden = true;
    setFocusMessage("Stop procrastinating and get back to work", "warning");
  } else {
    if (resetBecauseHidden) {
      setFocusMessage("Welcome back. Stay focused.", "success");
      resetBecauseHidden = false;
    }
  }
}

function setFocusMessage(message, stateClass) {
  focusMessage.textContent = message;
  focusMessage.classList.remove("warning", "success");

  if (stateClass) {
    focusMessage.classList.add(stateClass);
  }
}

function playCompletionSound() {
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(880, audioContext.currentTime);
  gainNode.gain.setValueAtTime(0.001, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.15, audioContext.currentTime + 0.02);
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.5);

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.5);
}
