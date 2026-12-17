
const balloon = document.getElementById("ballon");

let size = 200;

const colors = ["red", "green", "blue"];
let colorIndex = 0;

balloon.addEventListener("click", function () {

    size += 10;

    if (size > 420) {
        size = 200;
        colorIndex = 0;
    } else {
        colorIndex = (colorIndex + 1) % colors.length; //permite avancar nas cores da lista e a % faz cokm que quando a lista acaba o ciclo recomece automaticamente
    }

    updateBalloon();
});

balloon.addEventListener("mouseleave", function () {

    size = Math.max(200, size - 5); //garantir que o balao nunca fica abaixo de 200px; MathMax devolve o maior nmr

    colorIndex = (colorIndex - 1 + colors.length) % colors.length;

    updateBalloon();
});

// Atualiza tamanho e cor
function updateBalloon() {
    balloon.style.width = size + "px";
    balloon.style.height = size + "px";
    balloon.style.backgroundColor = colors[colorIndex];
}
