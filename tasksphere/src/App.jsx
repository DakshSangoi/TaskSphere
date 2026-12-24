
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Tasks from "./pages/Tasks";
import Calendar from "./pages/Calendar";
import { DataProvider } from "./context/useData";
import "./App.css";

function App() {
  return (
    <DataProvider>
    <BrowserRouter>
      <div className="dashboard">

        <Sidebar />

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/calendar" element={<Calendar />} />
        </Routes>

      </div>
    </BrowserRouter>
    </DataProvider>
  );
}

export default App;
