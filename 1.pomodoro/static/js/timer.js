// timer.js

const TIMER_DURATION = 25 * 60; // 25分（秒）
let timeLeft = TIMER_DURATION;
let timerInterval = null;

const timerDisplay = document.getElementById('timer-display');
const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');
const progressBar = document.querySelector('.progress-ring-bar');

function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
}

function updateDisplay() {
    timerDisplay.textContent = formatTime(timeLeft);
    updateProgressBar();
}

function updateProgressBar() {
    const radius = 80;
    const circumference = 2 * Math.PI * radius;
    const percent = (TIMER_DURATION - timeLeft) / TIMER_DURATION;
    const offset = circumference * (1 - percent);
    progressBar.style.strokeDasharray = `${circumference}`;
    progressBar.style.strokeDashoffset = `${offset}`;
}

function startTimer() {
    if (timerInterval) return;
    timerInterval = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateDisplay();
        } else {
            clearInterval(timerInterval);
            timerInterval = null;
            // タイマー終了時の処理はステップ2で実装
        }
    }, 1000);
}

function resetTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    timeLeft = TIMER_DURATION;
    updateDisplay();
}

startBtn.addEventListener('click', startTimer);
resetBtn.addEventListener('click', resetTimer);

// 初期表示
updateDisplay();
