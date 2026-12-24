
import { useState } from "react";

import {
  Plus,
  Pencil,
  Trash2,
  Save,
  X
} from "lucide-react";

import { useData } from "../context/useData";

function Tasks() {

  // Get shared Tasks from DataContext
  const { tasks, setTasks } = useData();

  // Store input value
  const [taskName, setTaskName] = useState("");

  // Store editing task ID
  const [editId, setEditId] = useState(null);


  // Add New Task
  function addTask() {

    if (taskName.trim() === "") {
      alert("Please enter task name");
      return;
    }

    const newTask = {
      id: crypto.randomUUID(),
      name: taskName.trim(),
      completed: false
    };

    setTasks((prevTasks) => [
      ...prevTasks,
      newTask
    ]);

    setTaskName("");

    alert("Task added successfully!");
  }


  // Complete or Incomplete Task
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


  // Edit Task
  function editTask(task) {

    setTaskName(task.name);
    setEditId(task.id);

  }


  // Mark Task as Completed
  function completeTask(taskId) {

    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId
          ? { ...task, completed: true }
          : task
      )
    );

  }


  // Update Existing Task
  function updateTask() {

    if (taskName.trim() === "") {
      alert("Please enter task name");
      return;
    }

    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === editId
          ? {
              ...task,
              name: taskName.trim()
            }
          : task
      )
    );

    setTaskName("");
    setEditId(null);

    alert("Task updated successfully!");

  }


  // Delete Task
  function deleteTask(taskId) {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (confirmDelete) {

      setTasks((prevTasks) =>
        prevTasks.filter((task) => task.id !== taskId)
      );

      // Clear form if deleted task was being edited
      if (editId === taskId) {
        setTaskName("");
        setEditId(null);
      }

      alert("Task deleted successfully!");

    }

  }


  // Cancel Editing
  function cancelEdit() {

    setTaskName("");
    setEditId(null);

  }


  return (

    <main className="main-content">

      {/* Page Header */}

      <header className="topbar">

        <div>
          <h1>My Tasks</h1>
          <p>Manage your tasks</p>
        </div>

      </header>


      {/* Add Task Section */}

      <section className="content-section">

        <div className="section-heading">

          <h2>
            {editId !== null ? "Edit Task" : "Add New Task"}
          </h2>

        </div>


        <div className="task-list">

          <input
            type="text"
            placeholder="Enter task name"
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                editId !== null ? updateTask() : addTask();
              }
            }}
          />


          {/* Add or Update Button */}

          <button
            type="button"
            className="primary-button"
            onClick={editId !== null ? updateTask : addTask}
          >

            {editId !== null ? (
              <>
                <Save size={18} />
                Update Task
              </>
            ) : (
              <>
                <Plus size={18} />
                Add Task
              </>
            )}

          </button>


          {/* Cancel Button */}

          {editId !== null && (

            <button
              type="button"
              className="secondary-button"
              onClick={cancelEdit}
            >
              <X size={18} />
              Cancel
            </button>

          )}

        </div>

      </section>


      {/* Display Tasks */}

      <section className="content-section">

        <div className="section-heading">

          <h2>My Task List</h2>

          <span>{tasks.length} Tasks</span>

        </div>


        <div className="task-list">

          {tasks.length === 0 ? (

            <p>No tasks available. Add your first task!</p>

          ) : (

            tasks.map((task) => (

              <div className="task-item" key={task.id}>

                {/* Task Checkbox */}

                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                />


                {/* Task Name */}

                <span
                  className={
                    task.completed ? "task-done" : ""
                  }
                >
                  {task.name}
                </span>


                {/* Mark Completed Button */}

                {!task.completed && (

                  <button
                    type="button"
                    className="complete-button"
                    onClick={() => completeTask(task.id)}
                  >
                    Mark Completed
                  </button>

                )}


                {/* Completed Label */}

                {task.completed && (

                  <span className="completed-label">
                    Completed
                  </span>

                )}


                {/* Edit Button */}

                <button
                  type="button"
                  className="edit-button"
                  onClick={() => editTask(task)}
                >
                  <Pencil size={16} />
                  Edit
                </button>


                {/* Delete Button */}

                <button
                  type="button"
                  className="delete-button"
                  onClick={() => deleteTask(task.id)}
                >
                  <Trash2 size={16} />
                  Delete
                </button>

              </div>

            ))

          )}

        </div>

      </section>

    </main>

  );

}

export default Tasks;
