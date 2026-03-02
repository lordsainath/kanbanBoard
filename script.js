import {
  createTask,
  getTasks,
  handleDelete,
  handleEdit,
} from "./utils/storageHandler.js";
import { handleCount } from "./utils/utils.js";

// Dragging behaviour

const todo = document.getElementById("todo");
const inProgress = document.getElementById("in-progress");
const done = document.getElementById("done");

const todotasks = document.getElementById("todotasks");
const pgtasks = document.getElementById("pgtasks");
const donetasks = document.getElementById("donetasks");

let draggableElement = null;

function renderTask() {
  todotasks.innerHTML = "";
  pgtasks.innerHTML = "";
  donetasks.innerHTML = "";

  const taskList = getTasks();

  taskList.forEach((task) => {
    const div = document.createElement("div");
    div.setAttribute("draggable", true);
    div.setAttribute("data-id", task?.taskId);

    div.classList.add(
      "task",
      "cursor-grab",
      "bg-white",
      "shadow-sm",
      "rounded-md",
      "p-3",
    );

    div.innerHTML = ` <h1 class="font-semibold">${task.title}</h1>
              <p class="text-zinc-600">${task.desc}</p>
              <div class="flex gap-2 mt-2">
                <button
                  class="text-blue-500 text-[15px] cursor-pointer"
                  type="button"
                >
                  Edit
                </button>
                <button
                  class="text-red-500 text-[15px] cursor-pointer"
                  type="button"
                >
                  Delete
                </button>
              </div>`;

    if (task.status === "toDo") {
      todotasks.appendChild(div);
    }
    if (task.status === "inProgress") {
      pgtasks.appendChild(div);
    }

    if (task.status === "done") {
      donetasks.appendChild(div);
    }
    handleCount(todo, inProgress, done);
  });
}

renderTask();

[todo, inProgress, done].forEach((column) => {
  column.addEventListener("dragstart", (e) => {
    draggableElement = e.target;
    draggableElement.classList.add("dragging");
  });

  column.addEventListener("dragover", (e) => {
    e.preventDefault();
    column.classList.add("drag-over");
  });

  column.addEventListener("dragend", (e) => {
    handleCount(todo, inProgress, done);
    draggableElement.classList.remove("dragging");
  });

  column.addEventListener("dragleave", (e) => {
    column.classList.remove("drag-over");
  });
});

// Drop Columns Code
todo.addEventListener("drop", (e) => {
  e.preventDefault();
  const taskId = Number(draggableElement.getAttribute("data-id"));

  const taskList = getTasks();
  const task = taskList.find((tasks) => tasks.taskId === taskId);

  task.status = "toDo";

  localStorage.setItem("tasks", JSON.stringify(taskList));

  draggableElement.classList.add("drop-success");
  setTimeout(() => {
    draggableElement.classList.remove("drop-success");
  }, 1000);
  todo.classList.remove("drag-over");
  todotasks.appendChild(draggableElement);
});

inProgress.addEventListener("drop", (e) => {
  e.preventDefault();

  const taskId = Number(draggableElement.getAttribute("data-id"));
  const taskList = getTasks();
  taskList.find((tasks) => tasks.taskId === taskId).status = "inProgress";

  localStorage.setItem("tasks", JSON.stringify(taskList));

  draggableElement.classList.add("drop-success");
  setTimeout(() => {
    draggableElement.classList.remove("drop-success");
  }, 1000);
  inProgress.classList.remove("drag-over");
  pgtasks.appendChild(draggableElement);
});

done.addEventListener("drop", (e) => {
  e.preventDefault();
  const taskId = Number(draggableElement.getAttribute("data-id"));

  const taskList = getTasks();
  const task = taskList.find((tasks) => tasks.taskId === taskId);

  task.status = "done";

  localStorage.setItem("tasks", JSON.stringify(taskList));

  draggableElement.classList.add("drop-success");
  setTimeout(() => {
    draggableElement.classList.remove("drop-success");
  }, 1000);
  done.classList.remove("drag-over");
  donetasks.appendChild(draggableElement);
});

const toggle = document.getElementById("toggle");
const cancelTask = document.getElementById("cancel-task");

const model = document.getElementById("model");
const taskForm = document.getElementById("taskForm");

toggle.addEventListener("click", () => {
  model.classList.toggle("hidden");
});

cancelTask.addEventListener("click", () => {
  model.classList.toggle("hidden");
});

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const formData = new FormData(taskForm);
  let obj = {};

  for (let [key, value] of formData.entries()) {
    obj[key] = value;
  }

  model.classList.toggle("hidden");

  JSON.parse(createTask(obj.title, obj.desc));
  renderTask();
});

const cancelTask1 = document.getElementById("cancel-task1");

const editModel = document.getElementById("editModel");
const editForm = document.getElementById("editForm");

board.addEventListener("click", (e) => {
  const taskId = Number(
    e.target.parentElement.parentElement.getAttribute("data-id"),
  );

  if (e.target.innerText === "Delete") {
    handleDelete(taskId);
    renderTask();
  }

  if (e.target.innerText === "Edit") {
    editModel.classList.toggle("hidden");

    editForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(editForm);
      let obj = {};

      for (let [key, value] of formData.entries()) {
        obj[key] = value;
      }
      handleEdit(taskId, obj);
      editModel.classList.toggle("hidden");

      renderTask();
    });
  }
});

window.handleDelete = handleDelete;

toggle.addEventListener("click", () => {
  editModel.classList.toggle("hidden");
});

cancelTask1.addEventListener("click", () => {
  editModel.classList.toggle("hidden");
});
