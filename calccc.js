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
const btn = document.getElementById('piano-btn');
const sound = document.getElementById('piano-sound');

// ensure playback is reset and allowed
sound.preload = "auto";

btn.addEventListener('mousedown', () => {
  sound.currentTime = 0;   // start from beginning each time
  sound.play();
});

btn.addEventListener('mouseup', () => {
  sound.pause();
  sound.currentTime = 0;   // reset when released
});

// also support touch (mobile)
btn.addEventListener('touchstart', () => {
  sound.currentTime = 0;
  sound.play();
}, { passive: true });

btn.addEventListener('touchend', () => {
  sound.pause();
  sound.currentTime = 0;
}, { passive: true });
