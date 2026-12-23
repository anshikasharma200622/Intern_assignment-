let count = 0;

const counterDisplay = document.getElementById('counter-value');
const decrementBtn = document.getElementById('decrement-btn');
const incrementBtn = document.getElementById('increment-btn');
const resetBtn = document.getElementById('reset-btn');

function updateDisplay() {
  counterDisplay.textContent = count;

  if (count > 0) {
    counterDisplay.style.color = '#146c19';
  } else if (count < 0) {
    counterDisplay.style.color = '#c91818';
  } else {
    counterDisplay.style.color = '#000000';
  }
}

incrementBtn.addEventListener('click', () => {
  count++;
  updateDisplay();
});

decrementBtn.addEventListener('click', () => {
  count--;
  updateDisplay();
});

resetBtn.addEventListener('click', () => {
  count = 0;
  updateDisplay();
});
