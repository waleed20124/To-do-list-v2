let continer = document.querySelector(".continerTOW");
let add = document.querySelector(".add");

add.addEventListener("click", function () {
  addTask();
});

function addTask() {
  let Task = document.createElement("div");
  let action = document.createElement("div");
  let btn1 = document.createElement("button");
  let btn2 = document.createElement("button");
  let i1 = document.createElement("i");
  let i2 = document.createElement("i");
  let Det = document.createElement("div");
  let taskText = document.createElement("p");
  let theData = document.createElement("p");
  let thetime = document.createElement("p");
  let con3 = document.createElement("div");

  taskText.textContent = prompt("Enter task to add") || "No task";

  let now = new Date();
  let DateStr = `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}`;
  let hours = now.getHours();
  let minutes = now.getMinutes().toString().padStart(2, "0");
  let ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  let Clock = `${hours}:${minutes} ${ampm}`;

  thetime.textContent = Clock;
  theData.textContent = DateStr;

  theData.className = "theData";
  thetime.className = "theTime";

  btn1.className = "btne";
  btn2.className = "btnd";
  Task.className = "tasks";
  action.className = "action";
  i1.className = "fas fa-pen";
  i2.className = "fas fa-trash";
  Det.className = "det";
  con3.className = "con3";

  Det.appendChild(taskText);
  con3.appendChild(thetime);
  con3.appendChild(theData);
  Det.appendChild(con3);

  btn1.appendChild(i1);
  btn2.appendChild(i2);
  action.appendChild(btn1);
  action.appendChild(btn2);

  Task.appendChild(action);
  Task.appendChild(Det);
  continer.appendChild(Task);

  btn1.addEventListener("click", function () {
    let editText = prompt("Enter the edit");
    if (editText) {
      taskText.textContent = editText;
    }
  });

  // حذف المهمة
  btn2.addEventListener("click", function () {
    Task.remove();
  });
}
