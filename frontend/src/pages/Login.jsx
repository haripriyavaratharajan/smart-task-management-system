import { LogIn } from "lucide-react";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import Alert from "../components/Alert";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const success = location.state?.message || "";

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      await login(form);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.detail || "Login failed. Check your username and password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md rounded-md border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-ink">Smart Task Management System</h1>
        <p className="mt-2 text-sm text-slate-600">Login to manage your work queue.</p>
        <div className="mt-5 space-y-3">
          <Alert type="success" message={success} />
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
            placeholder="Password"
            type="password"
            value={form.password}
            onChange={(event) => setForm({ ...form, password: event.target.value })}
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="focus-ring flex w-full items-center justify-center gap-2 rounded-md bg-ocean px-4 py-2 font-semibold text-white hover:bg-cyan-800"
          >
            <LogIn size={18} />
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        <p className="mt-5 text-sm text-slate-600">
          New here?{" "}
          <Link className="font-semibold text-ocean hover:underline" to="/register">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
