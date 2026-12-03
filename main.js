
import mul, { add, sub, div } from './calculator.js';

const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const result = document.getElementById("result");

document.getElementById("add").onclick = function() {
    result.innerHTML = add(Number(num1.value), Number(num2.value));
};

document.getElementById("sub").onclick = function() {
    result.innerHTML = sub(Number(num1.value), Number(num2.value));
};

document.getElementById("mul").onclick = function() {
    result.innerHTML = mul(Number(num1.value), Number(num2.value));
};

document.getElementById("div").onclick = function() {
    if (Number(num2.value) === 0) {
        result.innerHTML = "Cannot divide by zero";
    } else {
        result.innerHTML = div(Number(num1.value), Number(num2.value));
    }
};
