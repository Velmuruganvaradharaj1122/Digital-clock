const clock = document.querySelector('.clock');
const digits = ['h', 'm', 's'].map(c => document.querySelectorAll('.' + c));
const period = document.createElement('span');
period.className = 'clock-period';
clock.after(period);
function runClock() {
  const time = new Date();
  const values = [time.getHours() % 12 || 12, time.getMinutes(), time.getSeconds()];
  values.forEach((value, i) => {
    const str = String(value).padStart(2, '0');
    digits[i].forEach((el, j) => { el.textContent = str[j]; });
  });
  period.textContent = time.getHours() >= 12 ? 'PM' : 'AM';
}
runClock();
setInterval(runClock, 1000);
