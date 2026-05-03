import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/axios.js";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({ name: "", description: "" });
  const [error, setError] = useState("");

  async function loadProjects() {
    const { data } = await api.get("/projects");
    setProjects(data);
  }

  useEffect(() => {
    loadProjects().catch((err) => setError(err.response?.data?.message || "Could not load projects"));
  }, []);

  async function createProject(event) {
    event.preventDefault();
    setError("");

    try {
      const { data } = await api.post("/projects", form);
      setProjects([data, ...projects]);
      setForm({ name: "", description: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Could not create project");
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
      <section className="rounded-[1.5rem] bg-linen/90 p-6 shadow-soft">
        <h1 className="font-display text-3xl font-bold">Create project</h1>
        <p className="mt-2 text-ink/60">You become the admin automatically.</p>
        <form className="mt-6 space-y-4" onSubmit={createProject}>
          <input
            className="w-full rounded-2xl border border-ink/10 bg-white/80 px-4 py-3 outline-none focus:border-clay"
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            placeholder="Project name"
            required
            value={form.name}
          />
          <textarea
            className="min-h-32 w-full rounded-2xl border border-ink/10 bg-white/80 px-4 py-3 outline-none focus:border-clay"
            onChange={(event) => setForm({ ...form, description: event.target.value })}
            placeholder="Description"
            value={form.description}
          />
          {error && <p className="rounded-xl bg-clay/10 p-3 text-sm font-semibold text-clay">{error}</p>}
          <button className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-ink px-5 py-3 font-bold text-cream hover:bg-clay" type="submit">
            <Plus size={18} />
            Create project
          </button>
        </form>
      </section>
      <section className="space-y-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-clay">Projects</p>
          <h2 className="font-display text-4xl font-bold">Workspaces</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <Link
              className="group rounded-[1.5rem] border border-white/70 bg-linen/85 p-5 shadow-soft transition hover:-translate-y-1 hover:bg-white"
              key={project._id}
              to={`/projects/${project._id}`}
            >
              <h3 className="font-display text-2xl font-bold text-ink group-hover:text-clay">{project.name}</h3>
              <p className="mt-2 line-clamp-3 text-sm text-ink/60">{project.description || "No description yet."}</p>
              <p className="mt-5 text-sm font-bold text-moss">{project.members.length} members</p>
            </Link>
          ))}
          {projects.length === 0 && (
            <p className="rounded-[1.5rem] bg-linen/85 p-6 text-ink/60 shadow-soft">Create your first project to start assigning tasks.</p>
          )}
        </div>
      </section>
    </div>
  );
}
