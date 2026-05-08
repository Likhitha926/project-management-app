const API = "http://localhost:5000";



/* =========================
   SIGNUP
========================= */

const signupForm = document.getElementById("signupForm");

if (signupForm) {

  signupForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const data = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      password: document.getElementById("password").value,
      role: document.getElementById("role").value,
    };

    const response = await fetch(`${API}/api/auth/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    alert(result.message);

    window.location.href = "login.html";

  });

}



/* =========================
   LOGIN
========================= */

const loginForm = document.getElementById("loginForm");

if (loginForm) {

  loginForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const data = {
      email: document.getElementById("loginEmail").value,
      password: document.getElementById("loginPassword").value,
    };

    const response = await fetch(`${API}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    localStorage.setItem("token", result.token);

    alert(result.message);

    window.location.href = "dashboard.html";

  });

}



/* =========================
   CREATE PROJECT
========================= */

const projectForm = document.getElementById("projectForm");

if (projectForm) {

  projectForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const data = {
      title: document.getElementById("projectTitle").value,
      description: document.getElementById("projectDescription").value,
    };

    const response = await fetch(`${API}/api/projects/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        authorization: localStorage.getItem("token"),
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    alert(result.message);

    loadProjects();

  });

}



/* =========================
   CREATE TASK
========================= */

const taskForm = document.getElementById("taskForm");

if (taskForm) {

  taskForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const data = {
      title: document.getElementById("taskTitle").value,
      description: document.getElementById("taskDescription").value,
      due_date: document.getElementById("dueDate").value,
      project_id: document.getElementById("projectId").value,
      assigned_to: document.getElementById("assignedTo").value,
    };

    const response = await fetch(`${API}/api/tasks/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        authorization: localStorage.getItem("token"),
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    alert(result.message);

    loadTasks();

  });

}



/* =========================
   LOAD PROJECTS
========================= */

async function loadProjects() {

  const response = await fetch(`${API}/api/projects/all`, {
    headers: {
      authorization: localStorage.getItem("token"),
    },
  });

  const projects = await response.json();

  document.getElementById("projectCount").innerText = projects.length;

  const projectList = document.getElementById("projectList");

  if (projectList) {

    projectList.innerHTML = "";

    projects.forEach((project) => {

      projectList.innerHTML += `
      
        <div class="card">
        
          <h3>${project.title}</h3>

          <p>${project.description}</p>

        </div>
      
      `;

    });

  }

}



/* =========================
   LOAD TASKS
========================= */

async function loadTasks() {

  const response = await fetch(`${API}/api/tasks/all`, {
    headers: {
      authorization: localStorage.getItem("token"),
    },
  });

  const tasks = await response.json();

  const completedTasks = tasks.filter(
    (task) => task.status === "completed"
  );

  document.getElementById("taskCount").innerText = tasks.length;

  document.getElementById("completedCount").innerText = completedTasks.length;

  const taskList = document.getElementById("taskList");

  if (taskList) {

    taskList.innerHTML = "";

    tasks.forEach((task) => {

      taskList.innerHTML += `
      
        <div class="card ${new Date(task.due_date) < new Date() && task.status !== 'completed' ? 'overdue' : ''}">

          <h3>${task.title}</h3>

          <p>${task.description}</p>

          <p>
            Status:
            <span class="${task.status}">
              ${task.status}
            </span>
          </p>

          <p>Assigned To: ${task.assigned_user}</p>

          <p>Due Date: ${task.due_date}</p>

          <select onchange="updateStatus(${task.id}, this.value)">
          
            <option value="">Change Status</option>

            <option value="pending">Pending</option>

            <option value="in-progress">In Progress</option>

            <option value="completed">Completed</option>

          </select>

        </div>
      
      `;

    });

  }

}



/* =========================
   UPDATE TASK STATUS
========================= */

async function updateStatus(taskId, status) {

  await fetch(`${API}/api/tasks/status/${taskId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      authorization: localStorage.getItem("token"),
    },
    body: JSON.stringify({ status }),
  });

  alert("Status Updated");

  loadTasks();

}



/* =========================
   LOGOUT
========================= */

function logout() {

  localStorage.removeItem("token");

  window.location.href = "login.html";

}



/* =========================
   AUTO LOAD
========================= */

loadProjects();

loadTasks();