//initialize my memory
let history = [];


function calculate(a, b, operator) {
    let results;

    if (operator === "+") {
        results = a + b;
    } else if (operator === "-") {
        results = a - b;
    } else if (operator === "*") {
        results = a * b;
    } else if (operator === "/") {
        results = a / b;
    } else {
        return "Invalid operation";
    }

    // create an object from input and push results to history array
    history.push({
        operation: operator,
        operands: [a, b],
        results: results
    });

    return results;
}

function showHistory() {
    return history;
}


console.log(calculate(1, 3, "+")); 
console.log(calculate(5, 2, "*"));  
console.log(showHistory());