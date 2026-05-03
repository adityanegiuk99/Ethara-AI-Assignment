import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthShell from "../components/AuthShell.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await signup(form);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthShell title="Create account" subtitle="Start a workspace that keeps work moving without chaos.">
      <form className="space-y-4" onSubmit={handleSubmit}>
        <Input label="Name" onChange={(name) => setForm({ ...form, name })} value={form.name} />
        <Input label="Email" onChange={(email) => setForm({ ...form, email })} type="email" value={form.email} />
        <Input
          label="Password"
          onChange={(password) => setForm({ ...form, password })}
          type="password"
          value={form.password}
        />
        {error && <p className="rounded-xl bg-clay/10 p-3 text-sm font-semibold text-clay">{error}</p>}
        <button className="w-full rounded-2xl bg-ink px-5 py-3 font-bold text-cream transition hover:bg-clay" disabled={submitting} type="submit">
          {submitting ? "Creating..." : "Create account"}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-ink/60">
        Already have an account?{" "}
        <Link className="font-bold text-clay" to="/login">
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
}

function Input({ label, value, onChange, type = "text" }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-bold text-ink">{label}</span>
      <input
        className="w-full rounded-2xl border border-ink/10 bg-white/80 px-4 py-3 outline-none transition focus:border-clay"
        minLength={type === "password" ? 8 : undefined}
        onChange={(event) => onChange(event.target.value)}
        required
        type={type}
        value={value}
      />
    </label>
  );
}
