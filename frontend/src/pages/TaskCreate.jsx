import { useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../api/client";
import Alert from "../components/Alert";
import TaskForm from "../components/TaskForm";

export default function TaskCreate() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function createTask(payload) {
    setLoading(true);
    setError("");
    try {
      await api.post("/tasks/", payload);
      navigate("/tasks", { replace: true });
    } catch {
      setError("Task could not be created.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-bold text-ink">Create Task</h1>
        <p className="mt-1 text-slate-600">Add a new task to your board.</p>
      </div>
      <Alert type="error" message={error} />
      <TaskForm onSubmit={createTask} loading={loading} />
    </div>
  );
}
