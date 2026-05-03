import { LogOut, PanelsTopLeft } from "lucide-react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="min-h-screen px-4 py-5 sm:px-6 lg:px-8">
      <header className="mx-auto mb-8 flex max-w-7xl flex-col gap-4 rounded-[2rem] border border-white/70 bg-linen/85 p-4 shadow-soft backdrop-blur md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <div className="grid size-12 place-items-center rounded-2xl bg-ink text-cream">
            <PanelsTopLeft size={24} />
          </div>
          <div>
            <p className="font-display text-xl font-bold text-ink">Team Task Manager</p>
            <p className="text-sm text-ink/60">Welcome back, {user?.name}</p>
          </div>
        </div>
        <nav className="flex flex-wrap items-center gap-2">
          <NavLink className={({ isActive }) => navClass(isActive)} to="/">
            Dashboard
          </NavLink>
          <NavLink className={({ isActive }) => navClass(isActive)} to="/projects">
            Projects
          </NavLink>
          <button
            className="inline-flex items-center gap-2 rounded-full border border-ink/10 px-4 py-2 text-sm font-semibold text-ink transition hover:bg-ink hover:text-cream"
            onClick={handleLogout}
            type="button"
          >
            <LogOut size={16} />
            Logout
          </button>
        </nav>
      </header>
      <main className="mx-auto max-w-7xl animate-rise">
        <Outlet />
      </main>
    </div>
  );
}

function navClass(isActive) {
  return [
    "rounded-full px-4 py-2 text-sm font-semibold transition",
    isActive ? "bg-clay text-white shadow-lg shadow-clay/20" : "text-ink hover:bg-ink/5"
  ].join(" ");
}
