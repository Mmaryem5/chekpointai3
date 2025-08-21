(function () {
  const STORAGE_KEY = "todoapp.todos.v1";
  const FILTER_KEY = "todoapp.filter.v1";

  /** @typedef {{ id: string, title: string, completed: boolean }} Todo */

  /** @type {Todo[]} */
  let todos = loadTodos();
  /** @type {"all" | "active" | "completed"} */
  let currentFilter = loadFilter();

  // DOM elements
  const form = document.getElementById("todo-form");
  const input = document.getElementById("new-todo");
  const addBtn = document.getElementById("add-todo");
  const list = document.getElementById("todo-list");
  const countEl = document.getElementById("todo-count");
  const filterButtons = /** @type {NodeListOf<HTMLButtonElement>} */ (document.querySelectorAll(".filter-btn"));
  const clearCompletedBtn = document.getElementById("clear-completed");

  // Initial render
  reflectFilterButtons();
  render();

  // Event listeners
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = input.value.trim();
    if (!title) return;
    addTodo(title);
    input.value = "";
    input.focus();
  });

  input.addEventListener("input", () => {
    addBtn.disabled = input.value.trim().length === 0;
  });
  addBtn.disabled = true;

  list.addEventListener("click", (e) => {
    const target = /** @type {HTMLElement} */ (e.target);
    const itemEl = target.closest(".todo-item");
    if (!itemEl) return;
    const id = itemEl.getAttribute("data-id");
    if (!id) return;

    if (target.matches("input[type=checkbox]")) {
      toggleTodo(id);
    }
    if (target.matches(".todo-item__delete")) {
      deleteTodo(id);
    }
  });

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.getAttribute("data-filter");
      if (!f) return;
      setFilter(/** @type {"all" | "active" | "completed"} */ (f));
    });
  });

  clearCompletedBtn.addEventListener("click", () => {
    clearCompleted();
  });

  // Functions
  function addTodo(title) {
    const newTodo = {
      id: typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      title,
      completed: false,
    };
    todos = [newTodo, ...todos];
    saveTodos();
    render();
  }

  function toggleTodo(id) {
    todos = todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
    saveTodos();
    render();
  }

  function deleteTodo(id) {
    todos = todos.filter((t) => t.id !== id);
    saveTodos();
    render();
  }

  function clearCompleted() {
    todos = todos.filter((t) => !t.completed);
    saveTodos();
    render();
  }

  function setFilter(filter) {
    currentFilter = filter;
    localStorage.setItem(FILTER_KEY, currentFilter);
    reflectFilterButtons();
    render();
  }

  function getFilteredTodos() {
    switch (currentFilter) {
      case "active":
        return todos.filter((t) => !t.completed);
      case "completed":
        return todos.filter((t) => t.completed);
      default:
        return todos;
    }
  }

  function render() {
    const filtered = getFilteredTodos();
    list.innerHTML = "";

    for (const todo of filtered) {
      const li = document.createElement("li");
      li.className = `todo-item${todo.completed ? " completed" : ""}`;
      li.setAttribute("data-id", todo.id);

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = todo.completed;
      checkbox.className = "todo-item__checkbox";
      checkbox.setAttribute("aria-label", `Mark ${todo.title} as ${todo.completed ? "incomplete" : "complete"}`);

      const title = document.createElement("p");
      title.className = "todo-item__title";
      title.textContent = todo.title;

      const del = document.createElement("button");
      del.className = "todo-item__delete";
      del.type = "button";
      del.textContent = "Delete";
      del.setAttribute("aria-label", `Delete ${todo.title}`);

      li.appendChild(checkbox);
      li.appendChild(title);
      li.appendChild(del);
      list.appendChild(li);
    }

    const activeCount = todos.filter((t) => !t.completed).length;
    countEl.textContent = `${activeCount} item${activeCount === 1 ? "" : "s"} left`;

    const anyCompleted = todos.some((t) => t.completed);
    clearCompletedBtn.disabled = !anyCompleted;
  }

  function reflectFilterButtons() {
    filterButtons.forEach((btn) => {
      const isActive = btn.getAttribute("data-filter") === currentFilter;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  function loadTodos() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed;
    } catch (e) {
      return [];
    }
  }

  function saveTodos() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }

  function loadFilter() {
    const f = localStorage.getItem(FILTER_KEY);
    return f === "active" || f === "completed" ? f : "all";
  }
})(); 