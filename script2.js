// 1. Array to hold our tasks (Bonus Challenge)
let tasksArray = [];

// 2. Selecting elements from the DOM
const todoInput = document.getElementById('todo-input');
const addTodoBtn = document.getElementById('add-todo-btn');
const todoList = document.getElementById('todo-list');
const taskCountDisplay = document.getElementById('task-count');

// 3. Helper function to update the task counter on the screen
function updateTaskCounter() {
    taskCountDisplay.textContent = tasksArray.length;
}

// 4. Core function to add a new task
function addTask() {
    const taskText = todoInput.value.trim();
    
    // Stop if input is completely empty
    if (taskText === "") return; 

    // Push the new task into our tracking array
    tasksArray.push(taskText);

    // Create a new <li> element dynamically
    const li = document.createElement('li');
    
    // Create a <span> to safely hold the text inside the list item
    const textSpan = document.createElement('span');
    textSpan.textContent = taskText;
    textSpan.style.cursor = 'pointer';

    // Click event to toggle the complete line-through style
    textSpan.addEventListener('click', () => {
        textSpan.classList.toggle('completed');
    });

    // Create the Delete button for this specific item
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.classList.add('delete-btn');

    // Click event to remove the task
    deleteBtn.addEventListener('click', () => {
        // Remove from the browser UI
        li.remove(); 
        
        // Find it in our array and cut it out
        const index = tasksArray.indexOf(taskText);
        if (index > -1) {
            tasksArray.splice(index, 1);
        }
        
        // Sync our counter
        updateTaskCounter();
    });

    // Put the text and button inside the list item, then put the list item into the main <ul>
    li.appendChild(textSpan);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);

    // Reset the input box for the next task and update total count
    todoInput.value = "";
    updateTaskCounter();
}

// 5. Fire the addTask function when the button is clicked
addTodoBtn.addEventListener('click', addTask);

// Optional UX: Trigger add when user presses the Enter key inside the input box
todoInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});
