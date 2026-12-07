const API_URL = "http://localhost:8080/api/todos";

const form = document.getElementById("todoForm");
const titleInput = document.getElementById("title");
const table = document.getElementById("todoTable");
const message = document.getElementById("message");

// Table me ek row add karna
function addRow(todo) {
  const row = document.createElement("tr");

  const idCell = document.createElement("td");
  idCell.textContent = todo.id;

  const titleCell = document.createElement("td");
  titleCell.textContent = todo.title;

  const doneCell = document.createElement("td");
  doneCell.textContent = todo.completed ? "Yes" : "No";

  row.append(idCell, titleCell, doneCell);
  table.appendChild(row);
}

// Message dikhana
function showMessage(text, type) {
  message.textContent = text;
  message.className = type;
}

// Page load par saare todos laana (GET)
async function loadTodos() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Failed to load todos (" + res.status + ")");
    const todos = await res.json();
    table.innerHTML = "";
    todos.forEach(addRow);
  } catch (err) {
    showMessage("Error: " + err.message, "error");
  }
}

// Form submit par POST request
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = titleInput.value.trim();
  if (!title) {
    showMessage("Please enter a title", "error");
    return;
  }

  const newTodo = { title: title, completed: false };

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTodo)
    });

    if (!res.ok) throw new Error("Server error: " + res.status);

    const saved = await res.json();
    addRow(saved);
    showMessage("Todo added successfully!", "success");
    form.reset();
  } catch (err) {
    showMessage("Error: " + err.message, "error");
  }
});

loadTodos();