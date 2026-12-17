
const ftList = document.getElementById("ft_list");
const newButton = document.getElementById("newButton");

let todos = [];

// Guardar tarefas
function saveCookies() {
    document.cookie = "todos=" + JSON.stringify(todos) + "; max-age=31536000; path=/";
}

// Carregar tarefas
function loadCookies() {
    let cookie = document.cookie.split("; ").find(c => c.startsWith("todos="));

    if (cookie) {
        try {
            todos = JSON.parse(cookie.substring(6));
            if (!Array.isArray(todos) || !todos.every(t => typeof t === "string"))
                todos = [];
        } catch {
            todos = [];
        }
    }

    displayTodos();
}

// Mostrar tarefas
function displayTodos() {
    ftList.innerHTML = "";

    for (let i = todos.length - 1; i >= 0; i--) {
        let div = document.createElement("div");

        div.className = "todo";
        div.textContent = todos[i];

        div.addEventListener("click", function() {
            if (confirm("Queres remover esta tarefa?")) {
                todos.splice(i, 1);
                saveCookies();
                displayTodos();
            }
        });

        ftList.prepend(div);
    }
}

// Criar tarefa
newButton.addEventListener("click", function() {
    let todo = prompt("Escreve uma nova tarefa:");

    if (todo && todo.trim()) {
        todos.unshift(todo.trim());
        saveCookies();
        displayTodos();
    }
});

// Iniciar aplicação
loadCookies();

