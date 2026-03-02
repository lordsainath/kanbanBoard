import {
  createTask,
  getTasks,
  handleDelete,
  handleEdit,
} from "./utils/storageHandler.js";
import { handleCount } from "./utils/utils.js";

/* ============================= */
/* DOM ELEMENTS */
/* ============================= */

const board = document.getElementById("board");

const todo = document.getElementById("todo");
const inProgress = document.getElementById("in-progress");
const done = document.getElementById("done");

const todotasks = document.getElementById("todotasks");
const pgtasks = document.getElementById("pgtasks");
const donetasks = document.getElementById("donetasks");

const toggle = document.getElementById("toggle");
const model = document.getElementById("model");
const taskForm = document.getElementById("taskForm");
const cancelTask = document.getElementById("cancel-task");

const editModel = document.getElementById("editModel");
const editForm = document.getElementById("editForm");
const cancelTask1 = document.getElementById("cancel-task1");

/* ============================= */
/* RENDER TASKS */
/* ============================= */

function renderTask() {
  todotasks.innerHTML = "";
  pgtasks.innerHTML = "";
  donetasks.innerHTML = "";

  const taskList = getTasks();

  taskList.forEach((task) => {
    const div = document.createElement("div");
    div.setAttribute("draggable", true);
    div.setAttribute("data-id", task.taskId);

    div.classList.add(
      "task",
      "cursor-grab",
      "bg-white",
      "shadow-sm",
      "rounded-md",
      "p-3"
    );

    div.innerHTML = `
      <h1 class="font-semibold">${task.title}</h1>
      <p class="text-zinc-600">${task.desc}</p>
      <div class="flex gap-2 mt-2">
        <button class="edit-btn text-blue-500 text-[15px]" type="button">
          Edit
        </button>
        <button class="delete-btn text-red-500 text-[15px]" type="button">
          Delete
        </button>
      </div>
    `;

    if (task.status === "toDo") todotasks.appendChild(div);
    if (task.status === "inProgress") pgtasks.appendChild(div);
    if (task.status === "done") donetasks.appendChild(div);
  });

  handleCount(todo, inProgress, done);
}

renderTask();

/* ============================= */
/* DRAG & DROP */
/* ============================= */

let draggableElement = null;

[todo, inProgress, done].forEach((column) => {
  column.addEventListener("dragstart", (e) => {
    const task = e.target.closest(".task");
    if (!task) return;

    draggableElement = task;
    draggableElement.classList.add("dragging");
  });

  column.addEventListener("dragover", (e) => {
    e.preventDefault();
    column.classList.add("drag-over");
  });

  column.addEventListener("dragleave", () => {
    column.classList.remove("drag-over");
  });

  column.addEventListener("dragend", () => {
    if (draggableElement) {
      draggableElement.classList.remove("dragging");
    }
    handleCount(todo, inProgress, done);
  });
});

/* ============================= */
/* DROP LOGIC */
/* ============================= */

function handleDrop(columnElement, status, container) {
  columnElement.addEventListener("drop", (e) => {
    e.preventDefault();
    if (!draggableElement) return;

    const taskId = Number(draggableElement.getAttribute("data-id"));
    const taskList = getTasks();
    const task = taskList.find((t) => t.taskId === taskId);

    task.status = status;
    localStorage.setItem("tasks", JSON.stringify(taskList));

    container.appendChild(draggableElement);

    draggableElement.classList.add("drop-success");
    setTimeout(() => {
      draggableElement.classList.remove("drop-success");
    }, 500);

    columnElement.classList.remove("drag-over");

    handleCount(todo, inProgress, done);
  });
}

handleDrop(todo, "toDo", todotasks);
handleDrop(inProgress, "inProgress", pgtasks);
handleDrop(done, "done", donetasks);

/* ============================= */
/* ADD TASK MODAL */
/* ============================= */

toggle.addEventListener("click", () => {
  model.classList.remove("hidden");
});

cancelTask.addEventListener("click", () => {
  model.classList.add("hidden");
});

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = new FormData(taskForm);
  const title = formData.get("title");
  const desc = formData.get("desc");

  createTask(title, desc);

  taskForm.reset();
  model.classList.add("hidden");
  renderTask();
});

/* ============================= */
/* DELETE + EDIT (EVENT DELEGATION) */
/* ============================= */

let currentEditId = null;

board.addEventListener("click", (e) => {
  const taskDiv = e.target.closest(".task");
  if (!taskDiv) return;

  const taskId = Number(taskDiv.getAttribute("data-id"));

  // DELETE
  if (e.target.classList.contains("delete-btn")) {
    handleDelete(taskId);
    renderTask();
  }

  // EDIT OPEN
  if (e.target.classList.contains("edit-btn")) {
    currentEditId = taskId;

    const tasks = getTasks();
    const task = tasks.find((t) => t.taskId === taskId);

    editForm.title.value = task.title;
    editForm.desc.value = task.desc;

    editModel.classList.remove("hidden");
  }
});

/* ============================= */
/* EDIT SUBMIT */
/* ============================= */

editForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = new FormData(editForm);
  const updatedData = {
    title: formData.get("title"),
    desc: formData.get("desc"),
  };

  handleEdit(currentEditId, updatedData);

  editForm.reset();
  editModel.classList.add("hidden");
  renderTask();
});

cancelTask1.addEventListener("click", () => {
  editModel.classList.add("hidden");
});