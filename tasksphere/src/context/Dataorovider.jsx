
import { useState, useEffect } from "react";
import { DataContext } from "./DataContext";

export function DataProvider({ children }) {

  // Shared Projects
  const [projects, setProjects] = useState([]);

  // Shared Tasks (keeping existing functionality)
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

  // Fetch Projects from MySQL through Backend API
  useEffect(() => {

    const fetchProjects = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/projects"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch projects");
        }

        const data = await response.json();

        setProjects(data);

      } catch (error) {
        console.error("Error fetching projects:", error);
      }
    };

    fetchProjects();

  }, []);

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
