const display = document.getElementById('display');

let current = '0';        // number being typed
let previous = null;      // first number
let operator = null;      // +, -, * or /
let startNew = false;     // true when the next digit starts a new number

function updateDisplay() {
  display.textContent = current;
}

function addNumber(digit) {
  if (current === 'Error') clearAll();
  if (startNew || current === '0') {
    current = digit;
    startNew = false;
  } else {
    current += digit;
  }
  updateDisplay();
}

function addDecimal() {
  if (current === 'Error') clearAll();
  if (startNew) {
    current = '0.';
    startNew = false;
  } else if (!current.includes('.')) {
    current += '.';
  }
  updateDisplay();
}

function chooseOperator(op) {
  if (current === 'Error') return;
  // Allows chains such as 2 + 3 + 4
  if (operator !== null && !startNew) showResult();
  if (current === 'Error') return;
  previous = Number(current);
  operator = op;
  startNew = true;
}

function showResult() {
  if (operator === null || startNew) return;

  const second = Number(current);
  let result;

  if (operator === '+') result = previous + second;
  else if (operator === '-') result = previous - second;
  else if (operator === '*') result = previous * second;
  else if (second === 0) result = 'Error';   // cannot divide by zero
  else result = previous / second;

  // Rounding hides errors such as 0.1 + 0.2 = 0.30000000000000004
  current = result === 'Error' ? result : String(Number(result.toPrecision(12)));
  previous = null;
  operator = null;
  startNew = true;
  updateDisplay();
}

function deleteLast() {
  if (startNew || current === 'Error') return;
  current = current.slice(0, -1);
  if (current === '' || current === '-') current = '0';
  updateDisplay();
}

function clearAll() {
  current = '0';
  previous = null;
  operator = null;
  startNew = false;
  updateDisplay();
}