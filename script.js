const timeDisplay = document.querySelector('.time');
const startBtn = document.querySelector('.start');
const stopBtn = document.querySelector('.stop');
const resetBtn = document.querySelector('.reset');

let seconds = 25 * 60;
let timer = null;

function showTime() {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    const minStr = min < 10 ? '0' + min : min;
    const secStr = sec < 10 ? '0' + sec : sec;
    timeDisplay.textContent = minStr + ':' + secStr;
}

startBtn.addEventListener('click', () => {
    if (!timer && seconds > 0) {
        timer = setInterval(() => {
            seconds--;
            showTime();
            if (seconds === 0) {
                clearInterval(timer);
                timer = null;
                alert('Pomodoro tamamlandı! 🍅');
            }
        }, 1000);
    }
});

stopBtn.addEventListener('click', () => {
    if (timer) {
        clearInterval(timer);
        timer = null;
    }
});

resetBtn.addEventListener('click', () => {
    clearInterval(timer);
    timer = null;
    seconds = 25 * 60;
    showTime();
});

showTime();
 