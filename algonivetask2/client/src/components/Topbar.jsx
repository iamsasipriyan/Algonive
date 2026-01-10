import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Topbar.css";

export default function Topbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  // ✅ Get logged-in user from localStorage
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <h1>Dashboard</h1>
        <span className="subtitle">Manage your tasks efficiently</span>
      </div>

      <div className="topbar-right">
        <button className="icon-btn" title="Notifications">
          🔔
        </button>

        <div className="profile-wrapper">
          <img
            src="https://i.pravatar.cc/40"
            alt="profile"
            className="profile-pic"
            onClick={() => setOpen(!open)}
          />

          {open && (
            <div className="profile-dropdown">
              <div className="profile-info">
                <strong>{user?.name || "User"}</strong>
                <span>{user?.email || "user@email.com"}</span>
              </div>

              <hr />

              <button className="dropdown-item logout" onClick={handleLogout}>
                🚪 Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
