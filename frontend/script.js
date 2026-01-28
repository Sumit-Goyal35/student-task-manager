document.addEventListener("submit", function (e) {
  e.preventDefault();
});

const API_URL = "http://localhost:5000";

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Fetch and display tasks
async function loadTasks() {
  const response = await fetch(`${API_URL}/tasks`);
  const tasks = await response.json();

  taskList.innerHTML = "";

  tasks.forEach((t) => {
    const li = document.createElement("li");

    const taskSpan = document.createElement("span");
    taskSpan.textContent = t.task;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Remove";
    deleteBtn.className = "delete-btn";

    deleteBtn.onclick = async () => {
      await fetch(`${API_URL}/delete-task/${t.id}`, {
        method: "DELETE",
      });

      loadTasks();
    };

    li.appendChild(taskSpan);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });


}

// Add new task
addBtn.addEventListener("click", async (e) => {
  e.preventDefault(); // stops reload
  const task = taskInput.value.trim();

  if (task === "") return;

  await fetch(`${API_URL}/add-task`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ task }),
  });

  taskInput.value = "";

  loadTasks(); // refresh list
});

// Load tasks on page load
loadTasks();
