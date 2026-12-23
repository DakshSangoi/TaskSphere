
import { useState } from "react";
import {
  FolderKanban,
  CheckCircle2,
  Clock,
  AlertCircle,
  Plus,
  CalendarDays
} from "lucide-react";


function Dashboard() {

  // Sample project data
  const [projects, setProjects] = useState([
    {
      id: 1,
      name: "Portfolio Website",
      category: "Web Development",
      progress: 75,
      status: "In Progress"
    },
    {
      id: 2,
      name: "E-commerce Application",
      category: "React Project",
      progress: 45,
      status: "In Progress"
    },
    {
      id: 3,
      name: "College Management System",
      category: "Academic Project",
      progress: 100,
      status: "Completed"
    }
  ]);

  // Sample task data
  const [tasks, setTasks] = useState([
    { id: 1, name: "Create dashboard UI", completed: true },
    { id: 2, name: "Develop project page", completed: false },
    { id: 3, name: "Connect backend API", completed: false },
    { id: 4, name: "Test application", completed: false }
  ]);

  // Calculate completed tasks
  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  // Add a new project
  function addProject() {
    const projectName = prompt("Enter project name:");

    if (!projectName || !projectName.trim()) {
      return;
    }

    const newProject = {
      id: Date.now(),
      name: projectName.trim(),
      category: "New Project",
      progress: 0,
      status: "In Progress"
    };

    setProjects([...projects, newProject]);
  }

  // Mark task as completed or incomplete
  function toggleTask(taskId) {
    setTasks(
      tasks.map((task) =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  return (
    <div className="dashboard">

      {/* Sidebar */}
      <aside className="sidebar">

        <h2 className="logo">TaskSphere.</h2>

        <p className="menu-heading">MENU</p>

        <nav className="navigation">
          <a href="#" className="nav-link active">
            <FolderKanban size={19} />
            Dashboard
          </a>

          <a href="#" className="nav-link">
            <FolderKanban size={19} />
            My Projects
          </a>

          <a href="#" className="nav-link">
            <CheckCircle2 size={19} />
            My Tasks
          </a>

          <a href="#" className="nav-link">
            <CalendarDays size={19} />
            Calendar
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="profile-avatar">DS</div>
          <div>
            <strong>My Workspace</strong>
            <p>Personal Account</p>
          </div>
        </div>

      </aside>

      {/* Main Content */}
      <main className="main-content">

        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Here's your project overview.</p>
          </div>

          <button className="primary-button" onClick={addProject}>
            <Plus size={18} />
            New Project
          </button>
        </header>

        {/* Statistics */}
        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-icon purple">
              <FolderKanban />
            </div>
            <p>Total Projects</p>
            <h2>{projects.length}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <CheckCircle2 />
            </div>
            <p>Completed Tasks</p>
            <h2>{completedTasks}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">
              <Clock />
            </div>
            <p>Pending Tasks</p>
            <h2>{tasks.length - completedTasks}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon red">
              <AlertCircle />
            </div>
            <p>Completed Projects</p>
            <h2>
              {projects.filter(
                (project) => project.status === "Completed"
              ).length}
            </h2>
          </div>

        </section>

        {/* Projects */}
        <section className="content-section">

          <div className="section-heading">
            <h2>Recent Projects</h2>
            <span>{projects.length} Projects</span>
          </div>

          <div className="projects-grid">

            {projects.map((project) => (
              <div className="project-card" key={project.id}>

                <div className="project-top">
                  <FolderKanban size={22} />
                  <span className={
                    project.status === "Completed"
                      ? "status completed"
                      : "status"
                  }>
                    {project.status}
                  </span>
                </div>

                <h3>{project.name}</h3>
                <p>{project.category}</p>

                <div className="progress-info">
                  <span>Progress</span>
                  <strong>{project.progress}%</strong>
                </div>

                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>

              </div>
            ))}

          </div>

        </section>

        {/* Tasks */}
        <section className="content-section">

          <div className="section-heading">
            <h2>My Tasks</h2>
            <span>{completedTasks} of {tasks.length} completed</span>
          </div>

          <div className="task-list">

            {tasks.map((task) => (
              <label className="task-item" key={task.id}>

                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                />

                <span className={
                  task.completed ? "task-done" : ""
                }>
                  {task.name}
                </span>

              </label>
            ))}

          </div>

        </section>

      </main>
    </div>
  );
}

export default Dashboard;
