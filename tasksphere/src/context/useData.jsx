
import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

// Create Context
const DataContext = createContext();

// Helper function to load data from LocalStorage
function loadData(key) {
  try {
    const savedData = localStorage.getItem(key);

    return savedData ? JSON.parse(savedData) : [];
  } catch (error) {
    console.error(`Error loading ${key}:`, error);
    return [];
  }
}

// Data Provider
export function DataProvider({ children }) {

  // Load Projects from LocalStorage
  const [projects, setProjects] = useState(() =>
    loadData("projects")
  );

  // Load Tasks from LocalStorage
  const [tasks, setTasks] = useState(() =>
    loadData("tasks")
  );

  // Save Projects whenever they change
  useEffect(() => {
    localStorage.setItem(
      "projects",
      JSON.stringify(projects)
    );
  }, [projects]);

  // Save Tasks whenever they change
  useEffect(() => {
    localStorage.setItem(
      "tasks",
      JSON.stringify(tasks)
    );
  }, [tasks]);

  return (
    <DataContext.Provider
      value={{
        projects,
        setProjects,
        tasks,
        setTasks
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
