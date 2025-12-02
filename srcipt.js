const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function updateClock() {
    const now = new Date();
    const time = now.toLocaleTimeString();
    const dayName = days[now.getDay()];

    document.getElementById('time').textContent = time;
    document.getElementById('day').textContent = dayName;
}

setInterval(updateClock, 1000);
updateClock();
