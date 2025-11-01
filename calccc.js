let currentInput = '';
let resultDisplayed = false;

function appendValue(value) {
    if (resultDisplayed) {
        currentInput = '';
        resultDisplayed = false;
    }
    if (currentInput === '' && ['+', '-', '*', '/'].includes(value)) {
        return; // Prevent starting with operator
    }
    currentInput += value;
    updateDisplay(currentInput);
}

function clearDisplay() {
    currentInput = '';
    updateDisplay('0');
}

function calculateResult() {
    if (currentInput === '') return;
    try {
        // Evaluate the string as a math expression
        const result = eval(currentInput);
        updateDisplay(result);
        currentInput = result.toString();
        resultDisplayed = true;
    } catch {
        updateDisplay('Error');
        currentInput = '';
        resultDisplayed = true;
    }
}

function updateDisplay(value) {
    document.getElementById('display').textContent = value;
}
function backspace() {
    if (resultDisplayed) {
        clearDisplay();
        resultDisplayed = false;
        return;
    }
    currentInput = currentInput.slice(0, -1);
    updateDisplay(currentInput || "0");
}