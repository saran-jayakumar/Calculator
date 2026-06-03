let currentInput = '0';
let previousInput = '';
let currentOp = null;
let shouldResetScreen = false;

const currentValEl = document.getElementById('current-value');
const historyEl = document.getElementById('history');
const historyListEl = document.getElementById('history-list');

function updateDisplay() {
    currentValEl.innerText = currentInput;
    historyEl.innerText = previousInput;
}

function appendNumber(num) {
    if (currentInput === '0' || shouldResetScreen) {
        currentInput = num;
        shouldResetScreen = false;
    } else {
        if (num === '.' && currentInput.includes('.')) return;
        currentInput += num;
    }
    updateDisplay();
}

function clearDisplay() {
    currentInput = '0';
    previousInput = '';
    currentOp = null;
    updateDisplay();
}

function deleteLast() {
    if (currentInput.length === 1 || currentInput === '0') {
        currentInput = '0';
    } else {
        currentInput = currentInput.slice(0, -1);
    }
    updateDisplay();
}

function setOperation(op) {
    if (currentOp !== null) {
        calculate();
    }
    previousInput = currentInput + ' ' + getOpSymbol(op);
    currentOp = op;
    shouldResetScreen = true;
    updateDisplay();
}

function getOpSymbol(op) {
    const symbols = {
        'add': '+',
        'subtract': '-',
        'multiply': '×',
        'divide': '÷',
        'power': '^'
    };
    return symbols[op] || op;
}

function addHistoryEntry(calculation, result) {
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    });
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    const entry = document.createElement('div');
    entry.className = 'history-item';
    entry.style.cursor = 'pointer';
    entry.title = 'Click to edit this calculation';

    // Store raw data for easy retrieval during editing
    entry.dataset.calculation = calculation;
    entry.dataset.result = result;

    entry.innerHTML = `
        <span class="history-date">${dateStr} ${timeStr}</span>
        <div class="history-content">${calculation} = <strong>${result}</strong></div>
    `;

    entry.onclick = () => loadCalculation(calculation);

    historyListEl.prepend(entry);
}

function loadCalculation(calcStr) {
    // Handle unary operations like sin(10)
    if (calcStr.includes('(')) {
        const opMatch = calcStr.match(/^([a-zA-Z]+)\(([^)]+)\)$/);
        if (opMatch) {
            const val = opMatch[2];
            currentInput = val;
            previousInput = '';
            currentOp = null;
            updateDisplay();
            return;
        }
    }

    // Handle binary operations like 10 + 5
    const parts = calcStr.split(' ');
    if (parts.length === 3) {
        const [val1, symbol, val2] = parts;

        const symbols = {
            'add': '+',
            'subtract': '-',
            'multiply': '×',
            'divide': '÷',
            'power': '^'
        };
        const opName = Object.keys(symbols).find(key => symbols[key] === symbol);

        currentInput = val2;
        previousInput = `${val1} ${symbol}`;
        currentOp = opName || 'add';
        shouldResetScreen = false;
        updateDisplay();
    }
}

async function executeUnary(op) {
    const args = [parseFloat(currentInput)];
    try {
        const response = await fetch('/calculate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ op, args })
        });
        const data = await response.json();
        if (data.error) {
            alert(data.error);
        } else {
            const result = data.result;
            const calcStr = `${getOpSymbol(op)}(${args[0]})`;
            currentInput = result.toString();
            previousInput = calcStr;
            addHistoryEntry(calcStr, result);
            shouldResetScreen = true;
        }
    } catch (e) {
        alert('Server error occurred');
    }
    updateDisplay();
}

async function calculate() {
    if (currentOp === null || previousInput === '') return;

    const args = [parseFloat(previousInput.split(' ')[0]), parseFloat(currentInput)];
    const op = currentOp;
    const calcStr = `${args[0]} ${getOpSymbol(op)} ${args[1]}`;

    try {
        const response = await fetch('/calculate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ op, args })
        });
        const data = await response.json();

        if (data.error) {
            alert(data.error);
            clearDisplay();
        } else {
            const result = data.result;
            currentInput = result.toString();
            previousInput = '';
            addHistoryEntry(calcStr, result);
            currentOp = null;
            shouldResetScreen = true;
        }
    } catch (e) {
        alert('Server error occurred');
    }
    updateDisplay();
}

function clearHistory() {
    historyListEl.innerHTML = '';
}

function appendConstant(constant) {
    let value = '';
    if (constant === 'PI') value = Math.PI.toFixed(8);
    else if (constant === 'E') value = Math.E.toFixed(8);

    if (currentInput === '0' || shouldResetScreen) {
        currentInput = value;
        shouldResetScreen = false;
    } else {
        currentInput += value;
    }
    updateDisplay();
}

function toggleTheme() {
    document.body.classList.toggle('light-mode');
}

function toggleHistory() {
    const panel = document.getElementById('history-panel');
    panel.classList.toggle('active');
}

// --- New Keyboard Support Logic ---
document.addEventListener('keydown', (event) => {
    const key = event.key;

    if (/[0-9]/.test(key)) {
        appendNumber(key);
    } else if (key === '.') {
        appendNumber('.');
    } else if (key === '+') {
        setOperation('add');
    } else if (key === '-') {
        setOperation('subtract');
    } else if (key === '*') {
        setOperation('multiply');
    } else if (key === '/') {
        setOperation('divide');
    } else if (key === '^') {
        setOperation('power');
    } else if (key === 'Enter') {
        calculate();
    } else if (key === 'Backspace') {
        deleteLast();
    } else if (key === 'Escape' || key.toLowerCase() === 'c') {
        clearDisplay();
    }
});
