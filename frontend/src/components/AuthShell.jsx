import { PanelsTopLeft } from "lucide-react";

export default function AuthShell({ title, subtitle, children }) {
  return (
    <div className="grid min-h-screen place-items-center px-4 py-10">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] bg-linen shadow-soft md:grid-cols-[1fr_1.1fr]">
        <aside className="relative hidden overflow-hidden bg-ink p-10 text-cream md:block">
          <div className="absolute -right-16 -top-16 size-56 rounded-full bg-clay/70 blur-2xl" />
          <div className="absolute -bottom-20 left-8 size-72 rounded-full bg-moss/80 blur-2xl" />
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div className="grid size-14 place-items-center rounded-2xl bg-cream text-ink">
              <PanelsTopLeft size={28} />
            </div>
            <div>
              <p className="mb-4 font-display text-4xl font-bold leading-tight">
                Calm projects, clear ownership, fast momentum.
              </p>
              <p className="text-cream/70">
                A production-ready collaborative task board with JWT auth, RBAC, dashboards, and Railway deployment support.
              </p>
            </div>
          </div>
        </aside>
        <section className="p-6 sm:p-10">
          <div className="mb-8">
            <h1 className="font-display text-3xl font-bold text-ink">{title}</h1>
            <p className="mt-2 text-ink/60">{subtitle}</p>
          </div>
          {children}
        </section>
      </div>
    </div>
  );
}
