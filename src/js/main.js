// src/main.js
const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

let currentInput = '';
let previousInput = '';
let operator = null;

buttons.forEach(button => {
    button.addEventListener('click', () => {
        // Obtenemos los valores de los atributos data-* que pusimos en el HTML
        const value = button.getAttribute('data-value');
        const action = button.getAttribute('data-action');

        if (!action) {
            // Si no hay 'action', es un número o el punto decimal
            if (value === '.' && currentInput.includes('.')) return;
            currentInput += value;
            updateDisplay();
            
        } else if (action === 'clear') {
            // Botón 'C' para limpiar todo
            currentInput = '';
            previousInput = '';
            operator = null;
            updateDisplay();
            
        } else if (action === 'operator') {
            // Cuando presionamos +, -, *, /
            if (currentInput === '') return;
            if (previousInput !== '') {
                calculate();
            }
            operator = value;
            
            // 🐛 ERROR INTENCIONAL 1 AQUÍ 🐛
            // Pista: Queremos guardar el número actual en la variable 'previousInput' 
            // para dejar el espacio libre y escribir el siguiente número.
            previousInput == currentInput; 
            
            currentInput = '';
            
        } else if (action === 'calculate') {
            // Botón '='
            calculate();
        }
    });
});

function updateDisplay() {
    const valueToShow = currentInput || previousInput || '0';
    
    // 🐛 ERROR INTENCIONAL 2 AQUÍ 🐛
    // (Lo ignoraremos por ahora, ¡vamos uno por uno!)
    display.innerHTML = valueToShow; 
}

function calculate() {
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    // Si falta algún número, no hacemos nada
    if (isNaN(prev) || isNaN(current)) return;

    switch (operator) {
        case '+': result = prev + current; break;
        case '-': result = prev - current; break;
        case '*': result = prev * current; break;
        case '/': 
            if (current === 0) {
                alert("No se puede dividir por cero");
                return;
            }
            result = prev / current; 
            break;
        default: return;
    }

    currentInput = result.toString();
    operator = null;
    previousInput = '';
    updateDisplay();
}