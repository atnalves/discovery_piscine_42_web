const form = $("#calculator");

form.submit(function(event) {

    event.preventDefault();

    const leftInput = $("#left").val();
    const rightInput = $("#right").val();
    const operator = $("#operator").val();

    // Verificar se ambos os inputs contêm inteiros positivos ou zero
    if (
        !/^\d+$/.test(leftInput) ||
        !/^\d+$/.test(rightInput)
    ) {
        alert("Error :(");
        return;
    }

    const left = Number(leftInput);
    const right = Number(rightInput);

    // Verificar divisão e módulo por zero
    if ((operator === "/" || operator === "%") && right === 0) {
        alert("It's over 9000!");
        return;
    }

    let result;

    // Realizar o cálculo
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

    // Mostrar o resultado
    alert(result);
    console.log(result);

});

// Mostrar um lembrete a cada 30 segundos
setInterval(function() {
    alert("Please, use me...");
}, 30000);