// Create the 12 hour numbers on the clock face
function createNumbers() {
  const clock = document.querySelector('.clock');
  if (!clock) return;

  for (let n = 1; n <= 12; n++) {
    const num = document.createElement('div');
    num.className = 'number';
    num.textContent = String(n);

    // Angle for this number (0 at top, clockwise)
    const angle = n * 30; // degrees

    // Position using CSS transforms: rotate to angle, translate outward, then un-rotate so text is upright
    // Adjust 120px for radius based on 300px clock size and border/padding
    num.style.transform = `translate(-50%, -50%) rotate(${angle}deg) translate(0, -120px) rotate(-${angle}deg)`;

    clock.appendChild(num);
  }
}

function updateClock() {
  const now = new Date();

  const seconds = now.getSeconds();
  const minutes = now.getMinutes();
  const hours = now.getHours() % 12; // use 12-hour format for correct hour hand position

  const secDeg = seconds * 6;
  const minDeg = (minutes * 6) + (seconds * 0.1);
  const hourDeg = (hours * 30) + (minutes * 0.5);

  document.getElementById('second').style.transform = `translateX(-50%) rotate(${secDeg}deg)`;
  document.getElementById('minute').style.transform = `translateX(-50%) rotate(${minDeg}deg)`;
  document.getElementById('hour').style.transform = `translateX(-50%) rotate(${hourDeg}deg)`;
}

createNumbers();
setInterval(updateClock, 1000);
updateClock();