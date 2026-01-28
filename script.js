function calculate() {
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    let operator = document.getElementById("operator").value;
    let result;

    if (operator == "add") {
        result = num1 + num2;
    }
    else if (operator == "sub") {
        result = num1 - num2;
    }
    else if (operator == "mul") {
        result = num1 * num2;
    }
    else if (operator == "div") {
        if (num2 == 0) {
            result = "Cannot divide by zero";
        } else {
            result = num1 / num2;
        }
    }
    else {
        alert("Invalid");
    }
    document.getElementById("result").innerHTML = "Result: " + result;
}
