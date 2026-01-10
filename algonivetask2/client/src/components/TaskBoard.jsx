import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Dashboard from "./Dashboard";
import Team from "./Team";
import "./TaskBoard.css";
import api from "../api/api";

export default function TaskBoard() {
  const [activePage, setActivePage] = useState("tasks");
  const [tasks, setTasks] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [editingId, setEditingId] = useState(null);

  /* ---------------- FETCH TASKS ---------------- */
  useEffect(() => {
    fetchTasks();

    if ("Notification" in window) {
      Notification.requestPermission();
    }
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await api.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      console.error("Fetch tasks failed:", err);
    }
  };

  /* ---------------- ADD / UPDATE TASK ---------------- */
  const submitTask = async () => {
    if (!title.trim()) return;

    const payload = {
      title,
      description,
      priority,
      dueDate: dueDate || null,
    };

    try {
      if (editingId) {
        await api.patch(`/tasks/${editingId}`, payload);
        setEditingId(null);
      } else {
        await api.post("/tasks", {
          ...payload,
          status: "Pending",
        });
      }

      resetForm();
      fetchTasks();
    } catch (err) {
      console.error("Submit task failed:", err);
    }
  };

  /* ---------------- DELETE (FIXED) ---------------- */
  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Delete failed. Check backend route.");
    }
  };

  /* ---------------- EDIT ---------------- */
  const startEdit = (task) => {
    setEditingId(task._id);
    setTitle(task.title);
    setDescription(task.description || "");
    setPriority(task.priority || "Medium");
    setDueDate(task.dueDate ? task.dueDate.slice(0, 10) : "");
  };

  /* ---------------- STATUS UPDATE ---------------- */
  const updateStatus = async (task, newStatus) => {
    try {
      await api.patch(`/tasks/${task._id}`, {
        title: task.title,
        description: task.description,
        priority: task.priority,
        status: newStatus,
        dueDate: task.dueDate || null,
      });

      fetchTasks();
    } catch (err) {
      console.error("Status update failed:", err);
    }
  };

  /* ---------------- DEADLINE CHECK ---------------- */
  const isOverdue = (task) => {
    if (!task.dueDate || task.status === "Completed") return false;
    return new Date(task.dueDate) < new Date();
  };

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setPriority("Medium");
    setDueDate("");
  };

  return (
    <div className="taskboard-layout">
      <Sidebar active={activePage} setActive={setActivePage} />

      <main className="main-content">
        {activePage === "dashboard" && <Dashboard tasks={tasks} />}

        {activePage === "tasks" && (
          <>
            <h1>Tasks</h1>

            <div className="task-input">
              <input
                placeholder="What needs to be done?"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <textarea
                placeholder="Add details (optional)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />

              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />

              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>

              <button onClick={submitTask}>
                {editingId ? "Update Task" : "Add Task"}
              </button>
            </div>

            <div className="task-grid">
              {tasks.map((task) => (
                <div
                  key={task._id}
                  className={`task-card ${isOverdue(task) ? "overdue" : ""}`}
                >
                  <div className="task-header">
                    <h3>{task.title}</h3>

                    <div className="task-actions">
                      <button onClick={() => startEdit(task)}>✏️</button>
                      <button onClick={() => deleteTask(task._id)}>🗑️</button>
                    </div>
                  </div>

                  {task.description && (
                    <p className="task-desc">{task.description}</p>
                  )}

                  {task.dueDate && (
                    <div className="deadline">
                      ⏰ Due:{" "}
                      {new Date(task.dueDate).toLocaleDateString()}
                    </div>
                  )}

                  <div className="tags">
                    <span className={`tag ${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>

                    <select
                      className={`status-select ${task.status?.toLowerCase()}`}
                      value={task.status}
                      onChange={(e) =>
                        updateStatus(task, e.target.value)
                      }
                    >
                      <option value="Pending">Pending</option>
                      <option value="Working">In progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {activePage === "team" && <Team />}
      </main>
    </div>
  );
}
