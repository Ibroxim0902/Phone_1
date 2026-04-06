let timer = document.getElementById("timer");
let start = document.getElementById("start");
let stop = document.getElementById("stop");
let reset = document.getElementById("reset");

let count = 0;
let interval;

function formatTime(seconds){
let min = Math.floor(seconds / 60);
let sec = seconds % 60;

return `${String(min).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;
}

start.addEventListener("click", () => {
 interval = setInterval(() => {
  count++;
  timer.textContent = formatTime(count);
 }, 1000);
});

stop.addEventListener("click", () => {
 clearInterval(interval);
});

reset.addEventListener("click", () => {
 clearInterval(interval);
 count = 0;
 timer.textContent = "00:00";
});