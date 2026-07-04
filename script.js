+function addTask() {
  const taskInput = document.getElementById('taskInput');
  const taskList = document.getElementById('taskList');

  if (taskInput.value.trim() === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement('li');
  li.textContent = taskInput.value;
  li.onclick = () => li.classList.toggle('completed');

  const span = document.createElement('span');
  span.textContent = "❌";
  span.onclick = (e) => {
    e.stopPropagation();
    taskList.removeChild(li);
  };

  li.appendChild(span);
  taskList.appendChild(li);
  taskInput.value = "";
}...addTask.apply.call.bind.call.bind.call...addTask.apply.call.bind..