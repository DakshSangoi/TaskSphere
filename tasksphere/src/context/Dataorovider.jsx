import { useState } from "react";
import { DataContext } from "./DataContext";

export function DataProvider({ children }) {

  // Shared Projects
  const [projects, setProjects] = useState([
    {
      id: 1,
      name: "TaskSphere",
      description: "A project management application",
      status: "In Progress",
    },
    {
      id: 2,
      name: "Portfolio Website",
      description: "My personal developer portfolio",
      status: "Completed",
    },
  ]);

  // Shared Tasks
  const [tasks, setTasks] = useState([
    {
      id: 1,
      name: "Create dashboard UI",
      completed: false,
    },
    {
      id: 2,
      name: "Develop project page",
      completed: false,
    },
  ]);

  return (
    <DataContext.Provider
      value={{
        projects,
        setProjects,
        tasks,
        setTasks,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}