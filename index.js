"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const readline_sync_1 = require("readline-sync");
function main() {
    const firstStr = (0, readline_sync_1.question)("Enter first number:\n");
    const operator = (0, readline_sync_1.question)("Enter operator:\n");
    const secondStr = (0, readline_sync_1.question)("Enter second number:\n");
    const validInput = isNumber(firstStr) && isNumber(secondStr) && isOperator(operator);
    if (validInput) {
        const firstNum = parseInt(firstStr);
        const secondNum = parseInt(secondStr);
        const result = calculate(firstNum, operator, secondNum);
        console.log(result);
        if ((0, readline_sync_1.keyInYN)("Do you want to continue?\n")) {
            main();
        }
        else {
            console.log("bye!\n");
            return;
        }
    }
    else {
        console.log("\ninvalid input\n");
        main();
    }
}
function calculate(firstNum, operator, secondNum) {
    switch (operator) {
        case "+":
            return firstNum + secondNum;
        case "-":
            return firstNum - secondNum;
        case "*":
            return firstNum * secondNum;
        case "/":
            return firstNum / secondNum;
    }
}
function isOperator(str) {
    switch (str) {
        case "+":
        case "-":
        case "/":
        case "*":
            return true;
        default:
            return false;
    }
}
function isNumber(str) {
    const maybeNum = parseInt(str); // For example: 44 or NaN
    const isNum = !isNaN(maybeNum); // isNaN(44) --> False. !isNaN --> true.
    return isNum; // "44" --> true | "garbage" --> false
}
main();
