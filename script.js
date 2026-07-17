let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.text;

        if (task.completed) {
            span.classList.add("completed");
        }

        span.onclick = () => {
            task.completed = !task.completed;
            saveTasks();
            displayTasks();
        };

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";

        editBtn.onclick = () => {
            const newText = prompt("Edit Task", task.text);

            if (newText) {
                task.text = newText;
                saveTasks();
                displayTasks();
            }
        };

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.onclick = () => {
            tasks = tasks.filter(t => t !== task);
            saveTasks();
            displayTasks();
        };

        li.appendChild(span);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });
}

document.getElementById("addBtn").addEventListener("click", () => {

    const input = document.getElementById("taskInput");

    if (input.value.trim() === "") {
        alert("Enter a task");
        return;
    }

    tasks.push({
        text: input.value,
        completed: false
    });

    input.value = "";

    saveTasks();
    displayTasks();
});

function filterTasks(filter) {
    currentFilter = filter;
    displayTasks();
}

displayTasks();