const taskInput = document.getElementById('taskInput');
const addTaskButton = document.getElementById('addTaskButton');
const tasklist = document.getElementById('task-list');

let tasks = [];

let currentFilter = "all";

document.querySelector(".filters").addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON") {
    // Remove the 'active' class from all buttons
    document.querySelectorAll(".filters button").forEach(button => {
        button.classList.remove("active");
      });
  
      // Add the 'active' class to the clicked button
      e.target.classList.add("active");
    currentFilter = e.target.dataset.filter;
    renderTasks();
  }
});

addTaskButton.addEventListener("click", () => {
    const taskText = taskInput.value.trim();

    if (taskText === "") return;

    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(task);
    saveToLocalStorage();
    renderTasks();
    taskInput.value = "";
})

function renderTasks() {
    tasklist.innerHTML = "";

    let filteredTasks = tasks;

  if (currentFilter === "active") {
    filteredTasks = tasks.filter(t => !t.completed);
  }
  if (currentFilter === "completed") {
    filteredTasks = tasks.filter(t => t.completed);
  }

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.classList.add("task-item");
        li.innerHTML = `
            <div>
                <input class="checkbox" type="checkbox" data-id="${task.id}" ${task.completed ? "checked" : ""} />
                <span data-id="${task.id}" style="text-decoration:${task.completed ? "line-through" : "none"}">
                    ${task.text}
                </span>
            </div>
            <button class="remove" data-id="${task.id}">x</button>
        `;

        tasklist.appendChild(li);
    });
}

tasklist.addEventListener("click", (e) => {
    const id = e.target.dataset.id;

    if (e.target.tagName === "BUTTON") {
        tasks = tasks.filter(task => task.id != id);
        saveToLocalStorage();
        renderTasks();
    }
});

tasklist.addEventListener("change", (e) => {
    if (e.target.type === "checkbox") {
      const id = Number(e.target.dataset.id);
  
      tasks = tasks.map(task => {
        if (task.id === id) {
          return { ...task, completed: e.target.checked };
        } else {
          return task;  
        }
    }
      );
  
      saveToLocalStorage();
      renderTasks();
    }
  });


function saveToLocalStorage() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
  
document.addEventListener("DOMContentLoaded", () => {
    // Load tasks from localStorage and render them
    const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = storedTasks;
    renderTasks();
});

tasklist.addEventListener("dblclick", (e) => {
    console.log("double click detected");
    if (e.target.tagName === "SPAN") {
      const id = Number(e.target.dataset.id);
      const index = tasks.findIndex(task => task.id === id);
      const newText = prompt("Edit task", tasks[index].text);
      
  
      if (newText) {
        tasks[index].text = newText;
        saveToLocalStorage();
        renderTasks();
      }
    }
  });
  
