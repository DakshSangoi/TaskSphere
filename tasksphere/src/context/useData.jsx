
import { createContext, useContext, useState } from "react";

// Create Context
const DataContext = createContext();

// Data Provider
export function DataProvider({ children }) {
  const [projects, setProjects] = useState([]);

  const [tasks, setTasks] = useState([]);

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

// Custom Hook
export function useData() {
  return useContext(DataContext);
}
