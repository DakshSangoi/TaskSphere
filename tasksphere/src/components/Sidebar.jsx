import {Navlink} from "react-router-dom";
import {
  LayoutDashboard,
  FolderKanban,
  CheckCircle2,
  CalendarDays
} from "lucide-react";

function sidebar ()
{
    return(
            <aside className="container">
                <h2 className="logo">TaskSphere</h2>
                <p className="menu-heading">MENU</p>
                <nav className="navigation">
                    <Navlink to="/" end ClassName = "nav-links">
                            <LayoutDashboard size={19}/>Dashboard
                    </Navlink>

                    <Navlink to ="/projects" end Classname ="nav-links">
                    < FolderKanban size={19}></ FolderKanban>
                    Projects
                    </Navlink>
                    
                    <Navlink to="/tasks" end ClassName="nav-links">
                        <CheckCircle2 size={19}></CheckCircle2>
                        Tasks
                    </Navlink>
                    
                    <Navlink to ="calendra" end ClassName ="nav-links">
                        <CalendarDays size={19}></CalendarDays>
                          Calendar
                    </Navlink>
                </nav>
                <div ClassName="profile-avatar">DS
                <div>
                    <strong>My Workspace </strong>
                    <p>Personal Account</p>

                </div>
            </div>
            </aside>
    );
}
export default sidebar;