import { useEffect, useState } from "react";
import axios from "axios";
import "./Team.css";

export default function Team() {
  const [members, setMembers] = useState([]);
  const [tasks, setTasks] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [selectedTask, setSelectedTask] = useState("");
  const [selectedMember, setSelectedMember] = useState("");

  /* ================= FETCH DATA ================= */

  const fetchMembers = async () => {
    const res = await axios.get("http://localhost:5000/api/members");
    setMembers(res.data);
  };

  const fetchTasks = async () => {
    const res = await axios.get("http://localhost:5000/api/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    fetchMembers();
    fetchTasks();
  }, []);

  /* ================= ADD MEMBER ================= */

  const addMember = async () => {
    if (!name || !email) return alert("Name & Gmail required");

    await axios.post("http://localhost:5000/api/members", {
      name,
      email,
    });

    setName("");
    setEmail("");
    fetchMembers();
  };

  /* ================= ASSIGN TASK ================= */

  const assignTask = async () => {
    if (!selectedTask || !selectedMember)
      return alert("Select task & member");

    await axios.patch(
      `http://localhost:5000/api/tasks/${selectedTask}`,
      {
        assignedTo: selectedMember,
      }
    );

    alert("Task assigned successfully");

    setSelectedTask("");
    setSelectedMember("");

    // 🔥 THIS IS THE KEY
    fetchTasks();
  };

  /* ================= UI ================= */

  return (
    <div className="team-page">
      <h1>Team Workspace</h1>
      <p className="subtitle">Manage members and assign tasks</p>

      {/* ADD MEMBER */}
      <div className="card">
        <h3>Add Team Member</h3>
        <div className="row">
          <input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            placeholder="Gmail ID"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button onClick={addMember}>Add</button>
        </div>
      </div>

      {/* ASSIGN TASK */}
      <div className="card">
        <h3>Assign Task</h3>
        <div className="row">
          <select
            value={selectedTask}
            onChange={(e) => setSelectedTask(e.target.value)}
          >
            <option value="">Select Task</option>
            {tasks.map((t) => (
              <option key={t._id} value={t._id}>
                {t.title}
              </option>
            ))}
          </select>

          <select
            value={selectedMember}
            onChange={(e) => setSelectedMember(e.target.value)}
          >
            <option value="">Select Member</option>
            {members.map((m) => (
              <option key={m._id} value={m._id}>
                {m.name}
              </option>
            ))}
          </select>

          <button onClick={assignTask}>Assign</button>
        </div>
      </div>

      {/* MEMBERS + ASSIGNED TASKS */}
      <div className="member-grid">
        {members.map((member) => {
          const assignedTasks = tasks.filter(
            (t) => t.assignedTo && t.assignedTo._id === member._id
          );

          return (
            <div className="member-card" key={member._id}>
              <h4>{member.name}</h4>
              <p className="email">{member.email}</p>

              {assignedTasks.length > 0 ? (
                assignedTasks.map((task) => (
                  <div className="assigned-task" key={task._id}>
                    <span>{task.title}</span>
                    <span className={`status ${task.status.toLowerCase()}`}>
                      {task.status}
                    </span>
                  </div>
                ))
              ) : (
                <p className="no-task">No tasks assigned</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
