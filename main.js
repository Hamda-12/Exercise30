function operate(a, b, callback) {
    return callback(a, b);
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

console.log("multiplication:", operate(15, 3, multiply));      
console.log("Division:", operate(18, 3, divide));
