import { Save } from "lucide-react";
import { useState } from "react";

export default function TaskForm({ initialTask, onSubmit, loading }) {
  const [form, setForm] = useState({
    title: initialTask?.title || "",
    description: initialTask?.description || "",
    status: initialTask?.status || "todo",
    priority: initialTask?.priority || "medium",
    due_date: initialTask?.due_date || "",
  });

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function submit(event) {
    event.preventDefault();
    onSubmit({ ...form, due_date: form.due_date || null });
  }

  return (
    <form onSubmit={submit} className="space-y-5 rounded-md border border-slate-200 bg-white p-6">
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="title">
          Title
        </label>
        <input
          id="title"
          name="title"
          value={form.title}
          onChange={updateField}
          required
          className="focus-ring w-full rounded-md border border-slate-300 px-3 py-2"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="description">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          value={form.description}
          onChange={updateField}
          rows="5"
          className="focus-ring w-full rounded-md border border-slate-300 px-3 py-2"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <SelectField label="Status" name="status" value={form.status} onChange={updateField}>
          <option value="todo">To Do</option>
          <option value="in_progress">In Progress</option>
          <option value="done">Done</option>
        </SelectField>
        <SelectField label="Priority" name="priority" value={form.priority} onChange={updateField}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </SelectField>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="due_date">
            Due Date
          </label>
          <input
            id="due_date"
            name="due_date"
            type="date"
            value={form.due_date}
            onChange={updateField}
            className="focus-ring w-full rounded-md border border-slate-300 px-3 py-2"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="focus-ring inline-flex items-center gap-2 rounded-md bg-ocean px-4 py-2 font-semibold text-white hover:bg-cyan-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Save size={18} />
        {loading ? "Saving..." : "Save Task"}
      </button>
    </form>
  );
}

function SelectField({ label, name, value, onChange, children }) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor={name}>
        {label}
      </label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className="focus-ring w-full rounded-md border border-slate-300 px-3 py-2"
      >
        {children}
      </select>
    </div>
  );
}
