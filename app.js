const tasks = [];

const categoryMap = {
  work: { label: "Trabajo", emoji: "💼" },
  study: { label: "Estudio", emoji: "📚" },
  personal: { label: "Personal", emoji: "😎" },
  urgent: { label: "Urgente", emoji: "🔴💣" }
};

const taskForm = document.getElementById("taskForm");
const taskTextInput = document.getElementById("taskText");
const taskCategorySelect = document.getElementById("taskCategory");
const customCategoryGroup = document.getElementById("customCategoryGroup");
const customCategoryInput = document.getElementById("customCategory");
const errorMessage = document.getElementById("errorMessage");
const taskList = document.getElementById("taskList");
const totalCount = document.getElementById("totalCount");
const completedCount = document.getElementById("completedCount");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");

console.log("JS loaded correctly");
console.log("taskList:", taskList);
console.log("taskForm:", taskForm);
function generateId() {
  return Date.now() + Math.floor(Math.random() * 1000);
}

function renderCounter() {
  const completed = tasks.filter(task => task.done).length;
  completedCount.textContent = completed;
  totalCount.textContent = tasks.length;
}

function renderTasks() {
  taskList.innerHTML = "";

  if (tasks.length === 0) {
    taskList.innerHTML = "<p>No hay tareas todavía.</p>";
    renderCounter();
    console.log("Empty list rendered");
    return;
  }

  tasks.forEach(task => {
    const card = document.createElement("div");
    card.style.padding = "10px";
    card.style.border = task.urgent ? "2px solid red" : "1px solid #ccc";
    card.style.borderRadius = "8px";
    card.style.marginBottom = "10px";
    card.style.backgroundColor = task.done ? "#d4edda" : "#fff";

    const textStyle = task.done ? "text-decoration: line-through;" : "";

    card.innerHTML = `
      <div>${task.emoji} ${task.category}</div>
      <div style="${textStyle}">${task.text}</div>
      <div>
        <button onclick="toggleDone(${task.id})">Hecha</button>
        <button onclick="toggleUrgent(${task.id})">Urgente</button>
        <button onclick="deleteTask(${task.id})">Eliminar</button>
      </div>
    `;

    taskList.appendChild(card);
  });

  renderCounter();
  console.log("Tasks rendered", tasks);
}

function addTask(event) {
  event.preventDefault();

  const text = taskTextInput.value.trim();
  const categoryValue = taskCategorySelect.value;
  const customCategory = customCategoryInput.value.trim();

  if (text === "") {
    errorMessage.textContent = "El campo de tarea no puede estar vacío.";
    console.log("Validation error: empty text");
    return;
  }

  if (categoryValue === "other" && customCategory === "") {
    errorMessage.textContent = "Debes escribir una categoría personalizada.";
    console.log("Validation error: empty custom category");
    return;
  }

  errorMessage.textContent = "";

  const categoryData =
    categoryValue === "other"
      ? { label: customCategory, emoji: "🏷️" }
      : categoryMap[categoryValue];

  const newTask = {
    id: generateId(),
    text: text,
    category: categoryData.label,
    emoji: categoryData.emoji,
    done: false,
    urgent: categoryValue === "urgent"
  };

  tasks.push(newTask);

  console.log("Task added:", newTask);

  taskTextInput.value = "";
  taskCategorySelect.value = "work";
  customCategoryInput.value = "";
  customCategoryGroup.style.display = "none";

  renderTasks();
}

function toggleDone(taskId) {
  const task = tasks.find(task => task.id === taskId);
  if (!task) return;

  task.done = !task.done;
  console.log("Task toggled done:", taskId);
  renderTasks();
}

function toggleUrgent(taskId) {
  const task = tasks.find(task => task.id === taskId);
  if (!task) return;

  task.urgent = !task.urgent;
  console.log("Task toggled urgent:", taskId);
  renderTasks();
}

function deleteTask(taskId) {
  const confirmed = confirm("¿Seguro que quieres eliminar esta tarea?");
  if (!confirmed) return;

  const index = tasks.findIndex(task => task.id === taskId);
  if (index === -1) return;

  tasks.splice(index, 1);
  console.log("Task deleted:", taskId);
  renderTasks();
}

function clearCompletedTasks() {
  const completedTasks = tasks.filter(task => task.done);

  if (completedTasks.length === 0) {
    errorMessage.textContent = "No hay tareas completadas para eliminar.";
    return;
  }

  const confirmed = confirm(
    `Se van a eliminar ${completedTasks.length} tarea(s) completada(s). ¿Deseas continuar?`
  );

  if (!confirmed) return;

  for (let i = tasks.length - 1; i >= 0; i--) {
    if (tasks[i].done) {
      tasks.splice(i, 1);
    }
  }

  renderTasks();
}

taskForm.addEventListener("submit", addTask);

taskCategorySelect.addEventListener("change", function () {
  const isOther = taskCategorySelect.value === "other";
  customCategoryGroup.style.display = isOther ? "block" : "none";
});

clearCompletedBtn.addEventListener("click", clearCompletedTasks);

renderTasks();