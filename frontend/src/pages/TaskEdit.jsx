import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import api from "../api/client";
import Alert from "../components/Alert";
import TaskForm from "../components/TaskForm";

export default function TaskEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api
      .get(`/tasks/${id}/`)
      .then(({ data }) => setTask(data))
      .catch(() => setError("Unable to load task."));
  }, [id]);

  async function updateTask(payload) {
    setLoading(true);
    setError("");
    try {
      await api.put(`/tasks/${id}/`, payload);
      navigate("/tasks");
    } catch {
      setError("Task could not be updated.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-bold text-ink">Edit Task</h1>
        <p className="mt-1 text-slate-600">Update task details and status.</p>
      </div>
      <Alert type="error" message={error} />
      {task ? <TaskForm initialTask={task} onSubmit={updateTask} loading={loading} /> : <p>Loading...</p>}
    </div>
  );
}
