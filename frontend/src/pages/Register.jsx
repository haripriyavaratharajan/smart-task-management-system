import { UserPlus } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Alert from "../components/Alert";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      await register(form);
      navigate("/login", { state: { message: "Account created successfully. Please login." } });
    } catch (err) {
      const data = err.response?.data;
      setError(data ? JSON.stringify(data) : "Registration failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md rounded-md border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-ink">Create your account</h1>
        <p className="mt-2 text-sm text-slate-600">Start tracking tasks with secure JWT login.</p>
        <div className="mt-5">
          <Alert type="error" message={error} />
        </div>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <input
            className="focus-ring w-full rounded-md border border-slate-300 px-3 py-2"
            placeholder="Username"
            value={form.username}
            onChange={(event) => setForm({ ...form, username: event.target.value })}
            required
          />
          <input
            className="focus-ring w-full rounded-md border border-slate-300 px-3 py-2"
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
          />
          <input
            className="focus-ring w-full rounded-md border border-slate-300 px-3 py-2"
            placeholder="Password"
            type="password"
            minLength="8"
            value={form.password}
            onChange={(event) => setForm({ ...form, password: event.target.value })}
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="focus-ring flex w-full items-center justify-center gap-2 rounded-md bg-ocean px-4 py-2 font-semibold text-white hover:bg-cyan-800"
          >
            <UserPlus size={18} />
            {loading ? "Creating..." : "Register"}
          </button>
        </form>
        <p className="mt-5 text-sm text-slate-600">
          Already registered?{" "}
          <Link className="font-semibold text-ocean hover:underline" to="/login">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
