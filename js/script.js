    // ============================
    // Data storage
    // ============================
    let tasks = [];

    // ============================
    // Add new task
    // ============================
    window.addTask = function () {
    const taskName = document.getElementById("taskInput").value.trim();
    const deadline = document.getElementById("deadlineInput").value;

    if (!taskName || !deadline) {
        alert("Please enter both task and deadline");
        return;
    }

    tasks.push({ name: taskName, deadline, done: false });
    document.getElementById("taskInput").value = "";
    document.getElementById("deadlineInput").value = "";
    renderTasks();
    };

    // ============================
    // Render all tasks
    // ============================
    window.renderTasks = function () {
    const tbody = document.querySelector("#taskTable tbody");
    tbody.innerHTML = "";

    tasks.forEach((task, index) => {
        const tr = document.createElement("tr");

        const now = new Date();
        const taskDeadline = new Date(task.deadline);

        if (task.done) {
        tr.classList.add("done");
        } else if (taskDeadline - now <= 60000 && taskDeadline - now > 0) {
        tr.classList.add("deadline-soon");
        }

        tr.innerHTML = `
        <td>${task.name}</td>
        <td>${taskDeadline.toLocaleString()}</td>
        <td>${task.done ? "Done" : "Pending"}</td>
        <td>
            <button onclick="toggleTask(${index})">Toggle</button>
            <button onclick="deleteTask(${index})">Delete</button>
        </td>
        `;

        tbody.appendChild(tr);
    });
    };

    // ============================
    // Toggle task status
    // ============================
    window.toggleTask = function (index) {
    tasks[index].done = !tasks[index].done;
    renderTasks();
    };

    // ============================
    // Delete a task
    // ============================
    window.deleteTask = function (index) {
    tasks = tasks.filter((_, i) => i !== index);
    renderTasks();
    };

    // ============================
    // Deadline checker (every second)
    // ============================
    setInterval(() => {
    const now = new Date();
    tasks.forEach((task, index) => {
        const deadlineTime = new Date(task.deadline);
        if (!task.done && deadlineTime <= now) {
        alert(`Time's up for task: "${task.name}"`);
        tasks[index].done = true;
        renderTasks();
        }
    });
    }, 1000);
