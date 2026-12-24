import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  FolderKanban,
  CheckCircle2,
  CalendarDays,
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">TaskSphere</h2>

      <p className="menu-heading">MENU</p>

      <nav className="navigation">
        <NavLink to="/" end className="nav-link">
          <LayoutDashboard size={19} />
          Dashboard
        </NavLink>

        <NavLink
          to="/projects"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          <FolderKanban size={19} />
          Projects
        </NavLink>

        <NavLink
          to="/tasks"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          <CheckCircle2 size={19} />
          Tasks
        </NavLink>

        <NavLink
          to="/calendar"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          <CalendarDays size={19} />
          Calendar
        </NavLink>
      </nav>

      <div className="sidebar-bottom">
        <div className="profile-avatar">DS</div>

        <div>
          <strong>My Workspace</strong>
          <p>Personal Account</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
