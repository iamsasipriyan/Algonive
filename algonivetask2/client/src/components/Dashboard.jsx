import "./Dashboard.css";
import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard({ tasks = [] }) {
  const navigate = useNavigate();

  /* 🔐 AUTH GUARD */
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/login");
  }, [navigate]);

  /* 📅 DATE */
  const today = new Date();

  /* 🔢 COUNTS */
  const total = tasks.length;

  const high = tasks.filter(t => t.priority === "High").length;
  const medium = tasks.filter(t => t.priority === "Medium").length;
  const low = tasks.filter(t => t.priority === "Low").length;

  const completed = tasks.filter(t => t.status === "Completed").length;
  const pending = tasks.filter(t => t.status === "Pending").length;

  /* ✅ FIXED OVERDUE LOGIC */
  const overdue = tasks.filter(t => {
    if (!t.dueDate) return false;
    if (t.status === "Completed") return false;
    return new Date(t.dueDate) < today;
  }).length;

  /* 🟢 PIE DATA */
  const pieData = [
    { name: "High", value: high },
    { name: "Medium", value: medium },
    { name: "Low", value: low },
  ];

  /* 📈 WEEKLY PRODUCTIVITY (STATIC DEMO DATA) */
  const weeklyData = [
    { day: "Mon", tasks: 2 },
    { day: "Tue", tasks: 4 },
    { day: "Wed", tasks: 3 },
    { day: "Thu", tasks: 6 },
    { day: "Fri", tasks: 5 },
    { day: "Sat", tasks: 4 },
    { day: "Sun", tasks: 7 },
  ];

  const COLORS = ["#ef4444", "#f59e0b", "#3b82f6"];

  return (
    <div className="dashboard-page">
      {/* HEADER */}
      <div className="dashboard-header">
        <h1 className="dash-title">Dashboard Overview</h1>
        <p className="dash-sub">Track productivity and task insights</p>
      </div>

      {/* KPI CARDS */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <h3>Total Tasks</h3>
          <span>{total}</span>
        </div>

        <div className="kpi-card completed">
          <h3>Completed</h3>
          <span>{completed}</span>
        </div>

        <div className="kpi-card high">
          <h3>High Priority</h3>
          <span>{high}</span>
        </div>

        <div className="kpi-card medium">
          <h3>Medium Priority</h3>
          <span>{medium}</span>
        </div>

        <div className="kpi-card low">
          <h3>Low Priority</h3>
          <span>{low}</span>
        </div>
      </div>

      {/* ANALYTICS */}
      <div className="analytics-grid">
        {/* PIE CHART */}
        <div className="analytics-card">
          <h3>Task Distribution</h3>

          {total === 0 ? (
            <p className="empty-chart">No tasks available</p>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  label
                >
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* LINE CHART */}
        <div className="analytics-card">
          <h3>Weekly Productivity</h3>

          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={weeklyData}>
              <XAxis dataKey="day" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="tasks"
                stroke="#6366f1"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>

          <div className="productivity-summary">
            <div className="summary-box completed">
              <h4>Completed</h4>
              <span>{completed}</span>
            </div>
            <div className="summary-box pending">
              <h4>Pending</h4>
              <span>{pending}</span>
            </div>
            <div className="summary-box overdue">
              <h4>Overdue</h4>
              <span>{overdue}</span>
            </div>
          </div>
        </div>
      </div>

      {/* INSIGHT */}
      <div className="analytics-card insight">
        <h3>Productivity Insight</h3>
        <p>
          You have <b>{overdue}</b> overdue tasks.  
          Prioritize them to maintain workflow efficiency.
        </p>
      </div>
    </div>
  );
}
