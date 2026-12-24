
import { useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { useData } from "../context/useData";

function Projects() {

  // Get shared project data from DataContext
  const { projects, setProjects } = useData();

  // Form states
  const [projectName, setProjectName] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [projectStatus, setProjectStatus] = useState("In Progress");

  // Edit project ID
  const [editId, setEditId] = useState(null);

  // Add or Update Project
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!projectName.trim()) {
      alert("Please enter project name");
      return;
    }

    if (editId !== null) {

      // Update existing project
      setProjects((prevProjects) =>
        prevProjects.map((project) =>
          project.id === editId
            ? {
                ...project,
                name: projectName.trim(),
                description: projectDescription,
                status: projectStatus,
              }
            : project
        )
      );

      alert("Project updated successfully!");

    } else {

      // Add new project
      const newProject = {
        id: crypto.randomUUID(),
        name: projectName.trim(),
        description: projectDescription,
        status: projectStatus,
      };

      setProjects((prevProjects) => [
        ...prevProjects,
        newProject
      ]);

      alert("Project added successfully!");
    }

    // Clear form
    handleCancel();
  };

  // Edit Project
  const handleEdit = (project) => {

    setEditId(project.id);
    setProjectName(project.name);
    setProjectDescription(project.description || "");
    setProjectStatus(project.status || "In Progress");

  };

  // Delete Project
  const handleDelete = (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (confirmDelete) {

      setProjects((prevProjects) =>
        prevProjects.filter((project) => project.id !== id)
      );

      if (editId === id) {
        handleCancel();
      }

      alert("Project deleted successfully!");
    }
  };

  // Cancel Edit and Clear Form
  const handleCancel = () => {

    setEditId(null);
    setProjectName("");
    setProjectDescription("");
    setProjectStatus("In Progress");

  };

  return (

    <main className="main-content">

      {/* Page Header */}

      <header className="topbar">
        <div>
          <h1>My Projects</h1>
          <p>Manage all projects in one place</p>
        </div>
      </header>

      {/* Project Form */}

      <section className="content-section">

        <div className="project-form-card">

          <h3>
            {editId !== null ? "Edit Project" : "Add New Project"}
          </h3>

          <form onSubmit={handleSubmit}>

            {/* Project Name */}

            <div className="form-group">

              <label>Project Name</label>

              <input
                type="text"
                placeholder="Enter project name"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
              />

            </div>

            {/* Project Description */}

            <div className="form-group">

              <label>Project Description</label>

              <textarea
                placeholder="Enter project description"
                value={projectDescription}
                onChange={(e) =>
                  setProjectDescription(e.target.value)
                }
                rows="4"
              />

            </div>

            {/* Project Status */}

            <div className="form-group">

              <label>Project Status</label>

              <select
                value={projectStatus}
                onChange={(e) => setProjectStatus(e.target.value)}
              >
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
                <option value="Pending">Pending</option>
              </select>

            </div>

            {/* Submit Button */}

            <button type="submit" className="primary-button">

              {editId !== null ? (
                <>
                  <Pencil size={18} />
                  Update Project
                </>
              ) : (
                <>
                  <Plus size={18} />
                  Add Project
                </>
              )}

            </button>

            {/* Cancel Button */}

            {editId !== null && (

              <button
                type="button"
                className="secondary-button"
                onClick={handleCancel}
              >
                <X size={18} />
                Cancel
              </button>

            )}

          </form>

        </div>

      </section>

      {/* All Projects */}

      <section className="content-section">

        <div className="section-heading">

          <h2>All Projects ({projects.length})</h2>

        </div>

        <div className="projects-grid">

          {projects.length === 0 ? (

            <div className="project-card">
              <p>No projects available. Add your first project!</p>
            </div>

          ) : (

            projects.map((project) => (

              <div className="project-card" key={project.id}>

                <div className="project-top">

                  <span className="project-icon">
                    <Plus size={20} />
                  </span>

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

                {/* Project Actions */}

                <div className="project-actions">

                  <button
                    type="button"
                    className="edit-button"
                    onClick={() => handleEdit(project)}
                    title="Edit Project"
                  >
                    <Pencil size={16} />
                    Edit
                  </button>

                  <button
                    type="button"
                    className="delete-button"
                    onClick={() => handleDelete(project.id)}
                    title="Delete Project"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>

                </div>

              </div>

            ))

          )}

        </div>

      </section>

    </main>
  );
}

export default Projects;
