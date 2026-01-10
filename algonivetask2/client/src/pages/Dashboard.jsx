import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import TaskBoard from "../components/TaskBoard";
import "../styles/dashboard.css";

export default function Dashboard() {
  const [activePage, setActivePage] = useState("dashboard");

  return (
    <div className="dashboard-layout">
      <Sidebar active={activePage} onChange={setActivePage} />

      <div className="dashboard-main">
        <Topbar />

        {activePage === "dashboard" && <TaskBoard />}
        {activePage === "tasks" && <TaskBoard />}
      </div>
    </div>
  );
}
