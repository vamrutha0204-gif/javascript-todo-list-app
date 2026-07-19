// =============================
// DOM Elements
// =============================

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll(".filter");

// =============================
// Application State
// =============================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// =============================
// Save to Local Storage
// =============================

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// =============================
// Render Tasks
// =============================

function renderTasks() {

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

        li.className = task.completed ? "task completed" : "task";

        li.dataset.id = task.id;

        li.innerHTML = `

        <div class="task-left">

            <input
                type="checkbox"
                class="completeCheckbox"
                ${task.completed ? "checked" : ""}
            >

            <span>${task.text}</span>

        </div>

        <div class="task-buttons">

            <button class="editBtn">
                Edit
            </button>

            <button class="deleteBtn">
                Delete
            </button>

        </div>

        `;

        taskList.appendChild(li);

    });

}

// =============================
// Add Task
// =============================

function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task.");
        return;
    }

    const task = {

        id: Date.now(),

        text: text,

        completed: false

    };

    tasks.push(task);

    saveTasks();

    renderTasks();

    taskInput.value = "";

}

// =============================
// Add Button Click
// =============================

addBtn.addEventListener("click", addTask);

// =============================
// Enter Key Support
// =============================

taskInput.addEventListener("keypress", function(e){

    if(e.key==="Enter"){
        addTask();
    }

});

// =============================
// Event Delegation
// =============================

taskList.addEventListener("click", function(e){

    const li = e.target.closest(".task");

    if(!li) return;

    const id = Number(li.dataset.id);

    // Delete

    if(e.target.classList.contains("deleteBtn")){

        tasks = tasks.filter(task => task.id !== id);

        saveTasks();

        renderTasks();

    }

    // Edit

    if(e.target.classList.contains("editBtn")){

        const task = tasks.find(task => task.id === id);

        const updated = prompt("Edit Task", task.text);

        if(updated !== null && updated.trim() !== ""){

            task.text = updated.trim();

            saveTasks();

            renderTasks();

        }

    }

});

// =============================
// Checkbox Handling
// =============================

taskList.addEventListener("change", function(e){

    if(!e.target.classList.contains("completeCheckbox"))
        return;

    const li = e.target.closest(".task");

    const id = Number(li.dataset.id);

    const task = tasks.find(task => task.id === id);

    task.completed = e.target.checked;

    saveTasks();

    renderTasks();

});

// =============================
// Filter Buttons
// =============================

filterButtons.forEach(button=>{

    button.addEventListener("click",function(){

        filterButtons.forEach(btn=>btn.classList.remove("active"));

        this.classList.add("active");

        currentFilter=this.dataset.filter;

        renderTasks();

    });

});

// =============================
// Initial Load
// =============================

renderTasks();