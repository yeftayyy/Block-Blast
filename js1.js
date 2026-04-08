// 1. Real-time Clock Logic
function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { 
        hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' 
    });
    document.getElementById('clock').innerText = timeString;
}
setInterval(updateClock, 1000);

// 2. Task Management System
const tasks = [
    { id: 1, text: "Refactor API Layers", status: "pending" },
    { id: 2, text: "Fix CSS Overflows", status: "completed" }
];

function renderTasks() {
    const list = document.getElementById('task-list');
    list.innerHTML = tasks.map(task => `
        <li style="list-style: none; margin-bottom: 8px; font-size: 0.9rem;">
            <input type="checkbox" ${task.status === 'completed' ? 'checked' : ''}>
            <span style="${task.status === 'completed' ? 'text-decoration: line-through; opacity: 0.5' : ''}">
                ${task.text}
            </span>
        </li>
    `).join('');
}

function addTask() {
    const input = document.getElementById('taskInput');
    if (input.value.trim() !== "") {
        tasks.push({ id: Date.now(), text: input.value, status: "pending" });
        input.value = "";
        renderTasks();
    }
}

// 3. Dynamic Greeting based on time
const hours = new Date().getHours();
const greeting = document.getElementById('greeting');
if (hours < 12) greeting.innerText = "Good Morning, Architect";
else if (hours < 18) greeting.innerText = "Good Afternoon, Dev";
else greeting.innerText = "Happy Coding Night";

// Initial Render
renderTasks();
updateClock();