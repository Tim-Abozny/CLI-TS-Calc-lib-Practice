import { question, keyInYN } from "readline-sync";

type Operator = '+' | '-' | '*' | '/';

function main(): void {
    const firstStr: string = question("Enter first number:\n");    
    const operator: string = question("Enter operator:\n");
    const secondStr: string = question("Enter second number:\n");

    const validInput: boolean = isNumber(firstStr) && isNumber(secondStr) && isOperator(operator);

    if (validInput) {
        const firstNum: number = parseInt(firstStr);
        const secondNum: number = parseInt(secondStr);
        const result = calculate(firstNum, operator as Operator, secondNum);

        // main calculation result
        console.log(result);
        
        // If-else continue question logic
        if(keyInYN("Do you want to continue?\n")) {
            main();
        }
        else {
            console.log("bye!\n")
            return;
        }
    }
    else {
        console.log("\ninvalid input\n");
        main();
    }
}

function calculate(firstNum: number, operator: Operator, secondNum: number): number {
    switch(operator){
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

function isOperator(str: string): boolean {
    switch(str) {
        case "+":
        case "-":
        case "/":
        case "*":
            return true;
        default:
            return false;
    }
}

function isNumber(str: string): boolean {
    const maybeNum = parseInt(str); // For example: 44 or NaN
    const isNum = !isNaN(maybeNum); // isNaN(44) --> False. !isNaN --> true.
    return isNum; // "44" --> true | "garbage" --> false
}

main();
