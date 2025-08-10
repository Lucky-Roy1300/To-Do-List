const inputBox = document.getElementById('inputBox');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

let editTarget = null;

// Add Todo
const addTodo = () => {
    const inputText = inputBox.value.trim();
    if (inputText === "") {
        alert("You must write something in your to-do");
        return;
    }

    if (editTarget) {
        // Update existing todo
        editTarget.querySelector("p").textContent = inputText;
        updateLocalTodos();
        editTarget = null;
        addBtn.value = "Add";
    } else {
        // Create new todo
        const li = document.createElement("li");

        const p = document.createElement("p");
        p.textContent = inputText;
        li.appendChild(p);

        const editBtn = document.createElement("button");
        editBtn.innerText = "Edit";
        editBtn.classList.add("btn", "editBtn");
        li.appendChild(editBtn);

        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Remove";
        deleteBtn.classList.add("btn", "deleteBtn");
        li.appendChild(deleteBtn);

        todoList.appendChild(li);
        saveLocalTodos(inputText);
    }

    inputBox.value = "";
};

// Handle Edit/Delete clicks
const updateTodo = (e) => {
    if (e.target.classList.contains("deleteBtn")) {
        deleteLocalTodos(e.target.parentElement);
        e.target.parentElement.remove();
    }

    if (e.target.classList.contains("editBtn")) {
        inputBox.value = e.target.previousElementSibling.textContent;
        inputBox.focus();
        addBtn.value = "Update";
        editTarget = e.target.parentElement;
    }
};

// Save to localStorage
const saveLocalTodos = (todo) => {
    let todos = JSON.parse(localStorage.getItem("todos") || "[]");
    todos.push(todo);
    localStorage.setItem("todos", JSON.stringify(todos));
};

// Get todos from localStorage
const getLocalTodos = () => {
    let todos = JSON.parse(localStorage.getItem("todos") || "[]");
    todos.forEach(todo => {
        const li = document.createElement("li");

        const p = document.createElement("p");
        p.textContent = todo;
        li.appendChild(p);

        const editBtn = document.createElement("button");
        editBtn.innerText = "Edit";
        editBtn.classList.add("btn", "editBtn");
        li.appendChild(editBtn);

        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Remove";
        deleteBtn.classList.add("btn", "deleteBtn");
        li.appendChild(deleteBtn);

        todoList.appendChild(li);
    });
};

// Delete from localStorage
const deleteLocalTodos = (todoElement) => {
    let todos = JSON.parse(localStorage.getItem("todos") || "[]");
    const todoText = todoElement.querySelector("p").textContent;
    todos = todos.filter(t => t !== todoText);
    localStorage.setItem("todos", JSON.stringify(todos));
};

// Update all todos in localStorage after edit
const updateLocalTodos = () => {
    let updatedTodos = Array.from(todoList.querySelectorAll("p")).map(p => p.textContent);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
};

// Event Listeners
document.addEventListener('DOMContentLoaded', getLocalTodos);
addBtn.addEventListener('click', addTodo);
todoList.addEventListener('click', updateTodo);
