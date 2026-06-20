import { CheckCircle2, Clock3, ListTodo } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import api from "../api/client";
import Alert from "../components/Alert";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/tasks/")
      .then(({ data }) => setTasks(data))
      .catch(() => setError("Unable to load dashboard data."));
  }, []);

  const stats = useMemo(
    () => ({
      total: tasks.length,
      active: tasks.filter((task) => task.status !== "done").length,
      done: tasks.filter((task) => task.status === "done").length,
    }),
    [tasks]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-3xl font-bold text-ink">Dashboard</h1>
          <p className="mt-1 text-slate-600">Track your workload and recent task activity.</p>
        </div>
        <Link
          to="/tasks/new"
          className="focus-ring rounded-md bg-ocean px-4 py-2 text-center font-semibold text-white hover:bg-cyan-800"
        >
          Create Task
        </Link>
      </div>

      <Alert type="error" message={error} />

      <section className="grid gap-4 md:grid-cols-3">
        <Stat icon={<ListTodo />} label="Total Tasks" value={stats.total} />
        <Stat icon={<Clock3 />} label="Active Tasks" value={stats.active} />
        <Stat icon={<CheckCircle2 />} label="Completed Tasks" value={stats.done} />
      </section>

      <section className="rounded-md border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-ink">Recent Tasks</h2>
        <div className="mt-4 divide-y divide-slate-100">
          {tasks.slice(0, 5).map((task) => (
            <div key={task.id} className="flex items-center justify-between gap-4 py-3">
              <div>
                <p className="font-medium text-ink">{task.title}</p>
                <p className="text-sm capitalize text-slate-500">{task.status.replace("_", " ")}</p>
              </div>
              <Link className="text-sm font-semibold text-ocean hover:underline" to={`/tasks/${task.id}/edit`}>
                Edit
              </Link>
            </div>
          ))}
          {tasks.length === 0 && <p className="py-6 text-sm text-slate-500">No tasks yet.</p>}
        </div>
      </section>
    </div>
  );
}

function Stat({ icon, label, value }) {
  return (
    <div className="rounded-md border border-slate-200 bg-white p-5">
      <div className="flex items-center gap-3 text-ocean">{icon}</div>
      <p className="mt-4 text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-1 text-3xl font-bold text-ink">{value}</p>
    </div>
  );
}
