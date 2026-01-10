let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";
let editId = null;

const modal = document.getElementById("taskModal");
const taskList = document.getElementById("taskList");
const calendarSection = document.getElementById("calendarSection");

if (Notification.permission !== "granted") {
  Notification.requestPermission();
}

function saveStorage() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function openModal(task = null) {
  modal.style.display = "flex";
  if (task) {
    editId = task.id;
    taskTitle.value = task.title;
    taskDesc.value = task.desc;
    taskDate.value = task.date;
    taskPriority.value = task.priority;
    taskReminder.checked = task.reminder;
  } else {
    editId = null;
    taskTitle.value = taskDesc.value = taskDate.value = "";
    taskPriority.value = "Low";
    taskReminder.checked = false;
  }
}

function closeModal() {
  modal.style.display = "none";
}

function saveTask() {
  if (!taskTitle.value) return alert("Title required");

  const task = {
    id: editId || Date.now(),
    title: taskTitle.value,
    desc: taskDesc.value,
    date: taskDate.value,
    priority: taskPriority.value,
    reminder: taskReminder.checked,
    completed: false
  };

  if (editId) {
    tasks = tasks.map(t => t.id === editId ? task : t);
  } else {
    tasks.push(task);
    scheduleReminder(task);
  }

  saveStorage();
  closeModal();
  renderTasks();
}

function scheduleReminder(task) {
  if (!task.reminder || !task.date) return;
  const time = new Date(task.date).getTime() - 3600000;
  const delay = time - Date.now();

  if (delay > 0) {
    setTimeout(() => {
      new Notification("Task Reminder", {
        body: task.title
      });
    }, delay);
  }
}

function toggleTheme() {
  document.body.classList.toggle("dark");
  localStorage.setItem("darkMode", document.body.classList.contains("dark"));
}

function toggleCalendar() {
  calendarSection.classList.toggle("hidden");
  document.querySelector(".main-layout")
    .classList.toggle("show-calendar");

  if (!calendarSection.classList.contains("hidden")) {
    renderCalendar();
  }
}


function setFilter(f) {
  filter = f;
  document.querySelectorAll(".filters button")
    .forEach(b => b.classList.remove("active"));
  event.target.classList.add("active");
  renderTasks();
}

function renderTasks() {
  taskList.innerHTML = "";
  const today = new Date().toISOString().split("T")[0];

  tasks
    .filter(t =>
      filter === "all" ||
      (filter === "active" && !t.completed) ||
      (filter === "completed" && t.completed) ||
      (filter === "overdue" && t.date && t.date < today && !t.completed)
    )
    .forEach(task => {
      const div = document.createElement("div");
      div.className = "task-card" + (task.completed ? " completed" : "");
      div.innerHTML = `
        <div>
          <h3>${task.title}</h3>
          <p>${task.desc}</p>
          <span class="badge ${task.priority}">${task.priority}</span>
          <small>Due: ${task.date || "N/A"}</small>
        </div>
        <div class="actions">
          <button onclick="task.completed=!task.completed;saveStorage();renderTasks()">✓</button>
          <button onclick='openModal(${JSON.stringify(task)})'>✎</button>
          <button onclick="tasks=tasks.filter(t=>t.id!==${task.id});saveStorage();renderTasks()">🗑</button>
        </div>
      `;
      taskList.appendChild(div);
    });
}

function renderCalendar() {
  const grid = document.getElementById("calendarGrid");
  grid.innerHTML = "";
  tasks.forEach(t => {
    if (!t.date) return;
    const d = document.createElement("div");
    d.className = "day";
    d.innerHTML = `<strong>${t.date}</strong><br>${t.title}`;
    grid.appendChild(d);
  });
}

document.getElementById("searchInput").addEventListener("input", e => {
  const q = e.target.value.toLowerCase();
  [...taskList.children].forEach(c => {
    c.style.display = c.innerText.toLowerCase().includes(q)
      ? "flex" : "none";
  });
});

if (localStorage.getItem("darkMode") === "true") {
  document.body.classList.add("dark");
}

renderTasks();
