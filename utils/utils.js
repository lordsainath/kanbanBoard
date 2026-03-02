export function handleCount(todo, inProgress, done) {
  [todo, inProgress, done].forEach((column) => {
    const tasks = column.querySelectorAll(".task");
    const count = column.querySelector(".right");
    count.innerText = tasks?.length;

  
  });
}
