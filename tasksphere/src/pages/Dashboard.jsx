
import {
  FolderKanban,
  CheckCircle2,
  Clock,
  AlertCircle,
  Plus
} from "lucide-react";

import { useData } from "../context/useData";

function Dashboard() {

  // Get shared Projects and Tasks
  const { projects, setProjects, tasks, setTasks } = useData();

  // Calculate Dashboard Statistics

  const totalProjects = projects.length;

  const completedTasks = tasks.filter(
    (task) => task.completed === true
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.completed === false
  ).length;

  const completedProjects = projects.filter(
    (project) => project.status === "Completed"
  ).length;

  // Add New Project
  function addProject() {

    const projectName = prompt("Enter project name:");

    if (!projectName || !projectName.trim()) {
      return;
    }

    const newProject = {
      id: Date.now(),
      name: projectName.trim(),
      description: "New project added from Dashboard",
      status: "In Progress"
    };

    setProjects((prevProjects) => [
      ...prevProjects,
      newProject
    ]);
  }

  // Mark Task Completed or Incomplete
  function toggleTask(taskId) {

    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              completed: !task.completed
            }
          : task
      )
    );
  }

  return (

    <main className="main-content">

      {/* Dashboard Header */}

      <header className="topbar">

        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's your project overview.</p>
        </div>

        <button
          className="primary-button"
          onClick={addProject}
        >
          <Plus size={18} />
          New Project
        </button>

      </header>


      {/* Dashboard Statistics */}

      <section className="stats-grid">

        {/* Total Projects */}

        <div className="stat-card">

          <div className="stat-icon purple">
            <FolderKanban />
          </div>

          <p>Total Projects</p>
          <h2>{totalProjects}</h2>

        </div>


        {/* Completed Tasks */}

        <div className="stat-card">

          <div className="stat-icon green">
            <CheckCircle2 />
          </div>

          <p>Completed Tasks</p>
          <h2>{completedTasks}</h2>

        </div>


        {/* Pending Tasks */}

        <div className="stat-card">

          <div className="stat-icon orange">
            <Clock />
          </div>

          <p>Pending Tasks</p>
          <h2>{pendingTasks}</h2>

        </div>


        {/* Completed Projects */}

        <div className="stat-card">

          <div className="stat-icon red">
            <AlertCircle />
          </div>

          <p>Completed Projects</p>
          <h2>{completedProjects}</h2>

        </div>

      </section>


      {/* Recent Projects */}

      <section className="content-section">

        <div className="section-heading">

          <h2>Recent Projects</h2>

          <span>{totalProjects} Projects</span>

        </div>

        <div className="projects-grid">

          {projects.slice(-3).reverse().map((project) => (

            <div className="project-card" key={project.id}>

              <div className="project-top">

                <FolderKanban size={22} />

                <span
                  className={
                    project.status === "Completed"
                      ? "status completed"
                      : "status"
                  }
                >
                  {project.status}
                </span>

              </div>

              <h3>{project.name}</h3>

              <p>{project.description}</p>

            </div>

          ))}

          {projects.length === 0 && (
            <p>No projects available. Add your first project!</p>
          )}

        </div>

      </section>


      {/* My Tasks */}

      <section className="content-section">

        <div className="section-heading">

          <h2>My Tasks</h2>

          <span>
            {completedTasks} of {tasks.length} completed
          </span>

        </div>

        <div className="task-list">

          {tasks.map((task) => (

            <label className="task-item" key={task.id}>

              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
              />

              <span
                className={
                  task.completed ? "task-done" : ""
                }
              >
                {task.name}
              </span>

            </label>

          ))}

          {tasks.length === 0 && (
            <p>No tasks available. Add your first task!</p>
          )}

        </div>

      </section>

    </main>
  );
}

export default Dashboard;
