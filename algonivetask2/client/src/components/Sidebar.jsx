import "./Sidebar.css";
import logo from "./image.png";
import { useNavigate } from "react-router-dom";


export default function Sidebar({ active, setActive }) {

  const navigate = useNavigate();

  const handleLogout = () => {
    // 1. Remove auth data
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // 2. Redirect to login page
    navigate("/login");
  };
  return (
    <aside className="sidebar">
      {/* LOGO */}
      <div className="sidebar-logo">
<img src={logo} alt="Logo" className="logo-dot" />
        <span className="logo-text">Algonive</span>
      </div>

      {/* MENU */}
      <nav className="sidebar-menu">
        <button
          className={active === "dashboard" ? "menu-item active" : "menu-item"}
          onClick={() => setActive("dashboard")}
        >
          🏠 Dashboard
        </button>

        <button
          className={active === "tasks" ? "menu-item active" : "menu-item"}
          onClick={() => setActive("tasks")}
        >
          ✅ Tasks
        </button>

        <button
          className={
            active === "team" ? "menu-item active" : "menu-item"
          }
          onClick={() => setActive("team")}
        >
          👥 Team Workspace
        </button>

        {/* <button
          className={
            active === "settings" ? "menu-item active" : "menu-item"
          }
         onClick={() => navigate("/profile")}

        >
          🧑‍💻 Profile
        </button> */}
      </nav>

      {/* UPGRADE CARD */}
      <div className="upgrade-card">
        {/* <h4>Upgrade to Pro</h4>
        <p>Get 1 month free and unlock all features</p>
        <button className="upgrade-btn">Upgrade</button> */}
      </div>

      {/* FOOTER */}
      <div className="sidebar-footer">
        {/* <button className="footer-link">ℹ️ Help & information</button> */}
       <button
          className="footer-link logout"
          onClick={handleLogout}
        >
          🚪 Log out
        </button>
      </div>
    </aside>
  );
}
