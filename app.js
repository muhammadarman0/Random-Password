const resultEl = document.getElementById('result');
const lengthEl = document.getElementById('length');
const lengthValEl = document.getElementById('length-val');
const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');
const generateEl = document.getElementById('generate');
const clipboardEl = document.getElementById('clipboard');
const toastEl = document.getElementById('toast');

const randomFunc = {
    lower: getRandomLower,
    upper: getRandomUpper,
    number: getRandomNumber,
    symbol: getRandomSymbol
};

// Update length display as slider moves
lengthEl.addEventListener('input', (e) => {
    lengthValEl.innerText = e.target.value;
});

// Copy to clipboard functionality with animation
clipboardEl.addEventListener('click', () => {
    const password = resultEl.value;
    
    if(!password) {
        return;
    }
    
    navigator.clipboard.writeText(password).then(() => {
        // Show animated toast
        toastEl.classList.add('show');
        setTimeout(() => {
            toastEl.classList.remove('show');
        }, 3000);
        
        // Icon animation (change to checkmark)
        const icon = clipboardEl.querySelector('i');
        icon.className = 'fas fa-check-circle';
        icon.style.color = 'var(--success)';
        
        // Revert icon back after 3 seconds
        setTimeout(() => {
            icon.className = 'far fa-clipboard';
            icon.style.color = 'var(--text-muted)';
        }, 3000);
    });
});

// Generate password event
generateEl.addEventListener('click', () => {
    const length = +lengthEl.value;
    const hasLower = lowercaseEl.checked;
    const hasUpper = uppercaseEl.checked;
    const hasNumber = numbersEl.checked;
    const hasSymbol = symbolsEl.checked;
    
    // Add a quick pulse animation to the result box for feedback
    const resultContainer = document.querySelector('.result-container');
    resultContainer.style.transform = 'scale(0.98)';
    setTimeout(() => {
        resultContainer.style.transform = 'scale(1)';
    }, 150);

    resultEl.value = generatePassword(hasLower, hasUpper, hasNumber, hasSymbol, length);
});

// Core logic for generating the password
function generatePassword(lower, upper, number, symbol, length) {
    let generatedPassword = '';
    const typesCount = lower + upper + number + symbol;
    const typesArr = [{lower}, {upper}, {number}, {symbol}].filter(item => Object.values(item)[0]);
    
    // Check if no options are selected
    if(typesCount === 0) {
        return '';
    }
    
    // Loop to build the password
    for(let i = 0; i < length; i += typesCount) {
        typesArr.forEach(type => {
            const funcName = Object.keys(type)[0];
            generatedPassword += randomFunc[funcName]();
        });
    }
    
    const finalPassword = generatedPassword.slice(0, length);
    
    // We shuffle the password so the order isn't always lowercase -> uppercase -> number -> symbol
    return shuffleString(finalPassword);
}

// Utility to randomly shuffle the generated string
function shuffleString(str) {
    return str.split('').sort(() => Math.random() - 0.5).join('');
}

// Random character generator functions
function getRandomLower() {
    return String.fromCharCode(Math.floor(Math.random() * 26) + 97); // a-z
}

function getRandomUpper() {
    return String.fromCharCode(Math.floor(Math.random() * 26) + 65); // A-Z
}

function getRandomNumber() {
    return String.fromCharCode(Math.floor(Math.random() * 10) + 48); // 0-9
}

function getRandomSymbol() {
    const symbols = '!@#$%^&*(){}[]=<>/,.';
    return symbols[Math.floor(Math.random() * symbols.length)];
}

// Generate an initial password when the page first loads
generateEl.click();
