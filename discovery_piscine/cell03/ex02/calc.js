
const form = document.getElementById("calculator");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const leftInput = document.getElementById("left").value;
    const rightInput = document.getElementById("right").value;
    const operator = document.getElementById("operator").value;

    // Check if both inputs contain positive integers or zero
    if (
        !/^\d+$/.test(leftInput) ||
        !/^\d+$/.test(rightInput)
    ) {
        alert("Error :(");
        return;
    }

    const left = Number(leftInput);
    const right = Number(rightInput);

    // Check division and modulo by zero
    if ((operator === "/" || operator === "%") && right === 0) {
        alert("It's over 9000!");
        return;
    }

    let result;

    // Perform the calculation
    switch (operator) {
        case "+":
            result = left + right;
            break;

        case "-":
            result = left - right;
            break;

        case "*":
            result = left * right;
            break;

        case "/":
            result = left / right;
            break;

        case "%":
            result = left % right;
            break;
    }

    // Display result
    alert(result);
    console.log(result);
});

// Display a reminder every 30 seconds
setInterval(function() {
    alert("Please, use me...");
}, 30000);
