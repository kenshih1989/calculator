let currentInput = '0';
let previousInput = '';
let operator = '';
let shouldResetDisplay = false;

const display = document.getElementById('display');
const decimalBtn = document.getElementById('decimalBtn');

function updateDisplay() {
  display.textContent = currentInput;
  updateDecimalButton();
}

function updateDecimalButton() {
  if (currentInput.includes('.')) {
    decimalBtn.disabled = true;
  } else {
    decimalBtn.disabled = false;
  }
}

function inputNumber(num) {
  if (shouldResetDisplay) {
    currentInput = num;
    shouldResetDisplay = false;
  } else {
    currentInput = currentInput === '0' ? num : currentInput + num;
  }
  updateDisplay();
}

function inputDecimal() {
  if (!currentInput.includes('.')) {
    if (shouldResetDisplay) {
      currentInput = '0.';
      shouldResetDisplay = false;
    } else {
      currentInput += '.';
    }
    updateDisplay();
  }
}

function inputOperator(op) {
  if (operator && !shouldResetDisplay) {
    calculate();
  }
  previousInput = currentInput;
  operator = op;
  shouldResetDisplay = true;
}

function calculate() {
  if (!operator || shouldResetDisplay) return;

  const prev = parseFloat(previousInput);
  const current = parseFloat(currentInput);
  let result;

  switch (operator) {
    case '+':
      result = prev + current;
      break;
    case '-':
      result = prev - current;
      break;
    case '*':
      result = prev * current;
      break;
    case '/':
      result = current !== 0 ? prev / current : 'Error';
      break;
  }

  currentInput = result.toString();
  operator = '';
  previousInput = '';
  shouldResetDisplay = true;
  updateDisplay();
}

function clearDisplay() {
  currentInput = '0';
  previousInput = '';
  operator = '';
  shouldResetDisplay = false;
  updateDisplay();
}

function backspace() {
  if (shouldResetDisplay) return;

  if (currentInput.length > 1) {
    currentInput = currentInput.slice(0, -1);
  } else {
    currentInput = '0';
  }
  updateDisplay();
}

// Keyboard support
document.addEventListener('keydown', (e) => {
  e.preventDefault();

  if (e.key >= '0' && e.key <= '9') {
    inputNumber(e.key);
  } else if (e.key === '.') {
    inputDecimal();
  } else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
    inputOperator(e.key);
  } else if (e.key === 'Enter' || e.key === '=') {
    calculate();
  } else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
    clearDisplay();
  } else if (e.key === 'Backspace') {
    backspace();
  }
});

// Initialize display
updateDisplay();