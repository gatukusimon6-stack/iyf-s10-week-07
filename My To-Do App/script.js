const STORAGE_KEY = "todos";

// ---------------- STORAGE HELPERS ----------------
function saveToStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function getFromStorage(key, defaultValue = []) {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : defaultValue;
}

// ---------------- STATE ----------------
function loadTodos() {
  return getFromStorage(STORAGE_KEY, []);
}

function saveTodos(todos) {
  saveToStorage(STORAGE_KEY, todos);
}

// ---------------- DOM ----------------
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");

// ---------------- RENDER ----------------
function renderTodos() {
  const todos = loadTodos();
  list.innerHTML = "";

  todos.forEach((todo) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span class="${todo.completed ? "completed" : ""}">
        ${todo.text}
      </span>
      <div>
        <button onclick="toggleTodo(${todo.id})">✔</button>
        <button onclick="deleteTodo(${todo.id})">❌</button>
      </div>
    `;

    list.appendChild(li);
  });
}

// ---------------- ACTIONS ----------------
function addTodo(text) {
  const todos = loadTodos();

  const newTodo = {
    id: Date.now(),
    text: text,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  todos.push(newTodo);
  saveTodos(todos);
  renderTodos();
}

function toggleTodo(id) {
  const todos = loadTodos();

  const updated = todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );

  saveTodos(updated);
  renderTodos();
}

function deleteTodo(id) {
  const todos = loadTodos();

  const filtered = todos.filter((todo) => todo.id !== id);

  saveTodos(filtered);
  renderTodos();
}

// ---------------- EVENTS ----------------
form.addEventListener("submit", (e) => {
  e.preventDefault();
  addTodo(input.value);
  input.value = "";
});

// ---------------- INIT ----------------
document.addEventListener("DOMContentLoaded", () => {
  renderTodos();
});
