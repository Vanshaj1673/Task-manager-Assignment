const taskInput = document.querySelector(".task-input__field");
const addButton = document.querySelector(".task-input__btn");
const taskList = document.querySelector(".task-list");
const filterButtons = document.querySelectorAll(".task-filters__btn");

let tasks = [];
let currentFilter = "all";
function renderTasks() {
  taskList.innerHTML = "";

  let visibleTasks = tasks;

  if (currentFilter === "pending") {
    visibleTasks = tasks.filter(task => !task.completed);
  }

  if (currentFilter === "completed") {
    visibleTasks = tasks.filter(task => task.completed);
  }

  visibleTasks.forEach(task => {
    const li = document.createElement("li");
    li.classList.add("task-item");

    if (task.completed) {
      li.classList.add("task-item--completed");
    }
    const titleSpan = document.createElement("span");
    titleSpan.textContent = task.title;
    const actions = document.createElement("div");
    actions.classList.add("task-actions");

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✔️";
    completeBtn.addEventListener("click", () => {
      task.completed = !task.completed;
      renderTasks();
    });

    const editBtn = document.createElement("button");
    editBtn.textContent = "✏️";

    editBtn.addEventListener("click", () => {
      const editInput = document.createElement("input");
      editInput.type = "text";
      editInput.value = task.title;
      editInput.classList.add("task-edit-input");

      li.replaceChild(editInput, titleSpan);
      editInput.focus();

      function saveEdit() {
        const newValue = editInput.value.trim();
        if (newValue) {
          task.title = newValue;
        }
        renderTasks();
      }

      editInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          saveEdit();
        }
      });

      editInput.addEventListener("blur", saveEdit);
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.addEventListener("click", () => {
      const index = tasks.findIndex(t => t.id === task.id);
      tasks.splice(index, 1);
      renderTasks();
    });

    actions.appendChild(completeBtn);
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(titleSpan);
    li.appendChild(actions);

    taskList.appendChild(li);
  });
}

addButton.addEventListener("click", () => {
  const value = taskInput.value.trim();
  if (!value) return;

  tasks.push({
    id: Date.now(),
    title: value,
    completed: false,
    createdAt: new Date().toISOString(),
  });

  taskInput.value = "";
  renderTasks();
});

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(btn =>
      btn.classList.remove("task-filters__btn--active")
    );

    button.classList.add("task-filters__btn--active");
    currentFilter = button.dataset.filter;
    renderTasks();
  });
});

renderTasks();
