import { add, subtract, multiply, divide, percentage } from './Js/math.js';

function initializeCalculator() {
    const display = document.querySelector('.display');
    const buttons = document.querySelectorAll('button');

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const value = button.getAttribute('data-value');

            if (value === 'AC') {
                display.value = '';
            } else if (value === 'DEL') {
                display.value = display.value.slice(0, -1);
            } else if (value === '=') {
                try {
                    display.value = evaluateExpression(display.value);
                } catch (error) {
                    display.value = 'Error';
                }
            } else if (value === '%') {
                try {
                    display.value = applyPercentage(display.value);
                } catch (error) {
                    display.value = 'Error';
                }
            } else {
                display.value += value;
            }
        });
    });
}

function evaluateExpression(expression) {
    const operators = ['+', '-', '*', '/', '%'];
    let operator;
    let operands;

    
    for (const op of operators) {
        if (expression.includes(op)) {
            operator = op;
            operands = expression.split(operator).map(parseFloat); 
            break;
        }
    }
    

    switch (operator) {
        case '+':
            return add(operands[0], operands[1]);
        case '-':
            return subtract(operands[0], operands[1]);
        case '*':
            return multiply(operands[0], operands[1]);
        case '/':
            return divide(operands[0], operands[1]);
        case '%':
            return applyPercentage(expression); 
        default:
            throw new Error('Invalid operator');
    }
}

function applyPercentage(expression) {
    const operands = expression.split('%').map(parseFloat);

    if (operands.length === 2 && !isNaN(operands[1])) {
        return (operands[0] * operands[1]) / 100;
    } else {
        throw new Error('Invalid percentage format');
    }
}


initializeCalculator();

