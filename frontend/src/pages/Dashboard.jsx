import { useEffect, useState } from "react";
import { api } from "../api/axios.js";
import StatCard from "../components/StatCard.jsx";

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadSummary() {
      try {
        const { data } = await api.get("/dashboard/summary");
        setSummary(data);
      } catch (err) {
        setError(err.response?.data?.message || "Could not load dashboard");
      }
    }

    loadSummary();
  }, []);

  if (error) {
    return <p className="rounded-2xl bg-clay/10 p-4 font-semibold text-clay">{error}</p>;
  }

  if (!summary) {
    return <p className="rounded-2xl bg-linen p-4 shadow-soft">Loading dashboard...</p>;
  }

  return (
    <div className="space-y-8">
      <section>
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-clay">Overview</p>
        <h1 className="mt-2 font-display text-4xl font-bold text-ink">Your team cockpit</h1>
      </section>
      <section className="grid gap-4 md:grid-cols-4">
        <StatCard label="Total tasks" value={summary.totalTasks} />
        <StatCard label="In progress" tone="moss" value={summary.byStatus.IN_PROGRESS} />
        <StatCard label="Done" tone="light" value={summary.byStatus.DONE} />
        <StatCard label="Overdue" tone="clay" value={summary.overdueTasks} />
      </section>
      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[1.5rem] bg-linen/85 p-6 shadow-soft">
          <h2 className="font-display text-2xl font-bold">Tasks by status</h2>
          <div className="mt-5 space-y-3">
            {Object.entries(summary.byStatus).map(([status, count]) => (
              <div key={status}>
                <div className="mb-1 flex justify-between text-sm font-bold">
                  <span>{status.replace("_", " ")}</span>
                  <span>{count}</span>
                </div>
                <div className="h-3 rounded-full bg-ink/10">
                  <div
                    className="h-full rounded-full bg-clay"
                    style={{ width: `${summary.totalTasks ? (count / summary.totalTasks) * 100 : 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[1.5rem] bg-linen/85 p-6 shadow-soft">
          <h2 className="font-display text-2xl font-bold">Tasks per user</h2>
          <div className="mt-5 space-y-3">
            {summary.tasksPerUser.length === 0 && <p className="text-ink/60">No assignments yet.</p>}
            {summary.tasksPerUser.map((item) => (
              <div className="flex items-center justify-between rounded-2xl bg-white/70 p-3" key={item.userId}>
                <div>
                  <p className="font-bold">{item.name}</p>
                  <p className="text-sm text-ink/60">{item.email}</p>
                </div>
                <span className="rounded-full bg-moss px-3 py-1 font-bold text-cream">{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
