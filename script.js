
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const errorMsg = document.getElementById("errorMsg");

// Add Task Function
function addTask() {

    const taskValue = taskInput.value.trim();

    // Empty input validation
    if (taskValue === "") {
        errorMsg.textContent = "Please enter a task!";
        return;
    }

    errorMsg.textContent = "";

    // Create list item
    const li = document.createElement("li");

    // Create task text
    const span = document.createElement("span");
    span.textContent = taskValue;
    span.classList.add("task-text");

    // Complete task
    span.addEventListener("click", function() {
        span.classList.toggle("completed");
    });

    // Create delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("deleteBtn");

    // Delete task
    deleteBtn.addEventListener("click", function() {
        li.remove();
        updateCount();
    });

    // Add elements to list
    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    // Clear input
    taskInput.value = "";

    // Update task count
    updateCount();
}

// Update task count
function updateCount() {
    taskCount.textContent = taskList.children.length;
}

// Add button click
addBtn.addEventListener("click", addTask);

// Enter key support
taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});
