export function createTask(title, desc) {
  const taskId = Math.floor(Math.random() * 900 + 100);
  const taskList = getTasks();
  localStorage.setItem(
    "tasks",
    JSON.stringify([...taskList, { title, desc, taskId, status: "toDo" }]),
  );
  return localStorage.getItem("tasks");
}

export function handleDelete(taskId) {
  const taskList = getTasks();
  const taskFilter = taskList.filter((item, index) => {
    return item.taskId !== taskId;
  });

  localStorage.setItem("tasks", JSON.stringify(taskFilter));
}

export function handleEdit(taskId, obj) {
  const taskList = getTasks();
  const editTask = taskList.map((item, index) => {
    if (item.taskId === taskId) {
      return { ...item, title: obj.title, desc: obj.desc };
    }
    return item;
  });
  localStorage.setItem("tasks", JSON.stringify(editTask));
}

export function getTasks() {
  const tasks = localStorage.getItem("tasks");

  if (!tasks) return [];

  return JSON.parse(tasks);
}

//  createTask('react','react desc',taskList)
