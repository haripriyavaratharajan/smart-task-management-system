import { Edit, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import api from "../api/client";
import Alert from "../components/Alert";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadTasks() {
    try {
      const { data } = await api.get("/tasks/");
      setTasks(data);
    } catch {
      setError("Unable to fetch tasks.");
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function deleteTask(id) {
    setError("");
    setMessage("");
    try {
      await api.delete(`/tasks/${id}/`);
      setMessage("Task deleted successfully.");
      loadTasks();
    } catch {
      setError("Unable to delete task.");
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-3xl font-bold text-ink">Tasks</h1>
          <p className="mt-1 text-slate-600">Create, edit, complete, and delete tasks.</p>
        </div>
        <Link className="focus-ring rounded-md bg-ocean px-4 py-2 text-center font-semibold text-white hover:bg-cyan-800" to="/tasks/new">
          New Task
        </Link>
      </div>

      <Alert type="success" message={message} />
      <Alert type="error" message={error} />

      <div className="overflow-x-auto rounded-md border border-slate-200 bg-white">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Title</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Status</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Priority</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Due</th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-500">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {tasks.map((task) => (
              <tr key={task.id}>
                <td className="px-4 py-3 font-medium text-ink">{task.title}</td>
                <td className="px-4 py-3 text-sm capitalize text-slate-600">{task.status.replace("_", " ")}</td>
                <td className="px-4 py-3 text-sm capitalize text-slate-600">{task.priority}</td>
                <td className="px-4 py-3 text-sm text-slate-600">{task.due_date || "No date"}</td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <Link
                      to={`/tasks/${task.id}/edit`}
                      className="focus-ring rounded-md border border-slate-300 p-2 text-slate-700 hover:bg-slate-50"
                      title="Edit task"
                    >
                      <Edit size={16} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => deleteTask(task.id)}
                      className="focus-ring rounded-md border border-red-200 p-2 text-red-700 hover:bg-red-50"
                      title="Delete task"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {tasks.length === 0 && (
              <tr>
                <td colSpan="5" className="px-4 py-10 text-center text-sm text-slate-500">
                  No tasks found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
