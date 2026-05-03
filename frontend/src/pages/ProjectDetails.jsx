import { Plus, UserPlus } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../api/axios.js";
import TaskBoard from "../components/TaskBoard.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProjectDetails() {
  const { projectId } = useParams();
  const { user } = useAuth();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [memberForm, setMemberForm] = useState({ email: "", role: "MEMBER" });
  const [taskForm, setTaskForm] = useState({
    title: "",
    description: "",
    assignedTo: "",
    dueDate: "",
    priority: "MEDIUM"
  });
  const [error, setError] = useState("");

  const myRole = useMemo(() => {
    return project?.members.find((member) => member.user._id === user?.id)?.role;
  }, [project, user]);
  const isAdmin = myRole === "ADMIN";

  async function loadProjectData() {
    const [projectResponse, tasksResponse] = await Promise.all([
      api.get(`/projects/${projectId}`),
      api.get(`/tasks/projects/${projectId}/tasks`)
    ]);

    setProject(projectResponse.data);
    setTasks(tasksResponse.data);
    setTaskForm((current) => ({
      ...current,
      assignedTo: current.assignedTo || projectResponse.data.members[0]?.user?._id || ""
    }));
  }

  useEffect(() => {
    loadProjectData().catch((err) => setError(err.response?.data?.message || "Could not load project"));
  }, [projectId]);

  async function addMember(event) {
    event.preventDefault();
    setError("");

    try {
      const { data } = await api.post(`/projects/${projectId}/members`, memberForm);
      setProject(data);
      setMemberForm({ email: "", role: "MEMBER" });
    } catch (err) {
      setError(err.response?.data?.message || "Could not add member");
    }
  }

  async function removeMember(userId) {
    setError("");

    try {
      const { data } = await api.delete(`/projects/${projectId}/members/${userId}`);
      setProject(data);
    } catch (err) {
      setError(err.response?.data?.message || "Could not remove member");
    }
  }

  async function createTask(event) {
    event.preventDefault();
    setError("");

    try {
      const { data } = await api.post(`/tasks/projects/${projectId}/tasks`, taskForm);
      setTasks([...tasks, data]);
      setTaskForm({ title: "", description: "", assignedTo: taskForm.assignedTo, dueDate: "", priority: "MEDIUM" });
    } catch (err) {
      setError(err.response?.data?.message || "Could not create task");
    }
  }

  async function changeStatus(taskId, status) {
    const previousTasks = tasks;
    setTasks(tasks.map((task) => (task._id === taskId ? { ...task, status } : task)));

    try {
      const { data } = await api.patch(`/tasks/${taskId}`, { status });
      setTasks((current) => current.map((task) => (task._id === taskId ? data : task)));
    } catch (err) {
      setTasks(previousTasks);
      setError(err.response?.data?.message || "Could not update task");
    }
  }

  if (!project) {
    return <p className="rounded-2xl bg-linen p-4 shadow-soft">Loading project...</p>;
  }

  return (
    <div className="space-y-6">
      <section className="rounded-[1.5rem] bg-linen/90 p-6 shadow-soft">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-clay">{myRole}</p>
        <h1 className="mt-2 font-display text-4xl font-bold">{project.name}</h1>
        <p className="mt-2 max-w-3xl text-ink/65">{project.description || "No description yet."}</p>
        {error && <p className="mt-4 rounded-xl bg-clay/10 p-3 text-sm font-semibold text-clay">{error}</p>}
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
        <aside className="space-y-6">
          <div className="rounded-[1.5rem] bg-linen/90 p-6 shadow-soft">
            <h2 className="font-display text-2xl font-bold">Members</h2>
            <div className="mt-4 space-y-3">
              {project.members.map((member) => (
                <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/75 p-3" key={member.user._id}>
                  <div>
                    <p className="font-bold">{member.user.name}</p>
                    <p className="text-sm text-ink/60">{member.user.email}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-moss/10 px-3 py-1 text-xs font-bold text-moss">{member.role}</span>
                    {isAdmin && member.user._id !== user.id && (
                      <button className="text-xs font-bold text-clay" onClick={() => removeMember(member.user._id)} type="button">
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
            {isAdmin && (
              <form className="mt-5 space-y-3" onSubmit={addMember}>
                <input
                  className="w-full rounded-xl border border-ink/10 bg-white/80 px-3 py-2 outline-none focus:border-clay"
                  onChange={(event) => setMemberForm({ ...memberForm, email: event.target.value })}
                  placeholder="Member email"
                  required
                  type="email"
                  value={memberForm.email}
                />
                <select
                  className="w-full rounded-xl border border-ink/10 bg-white/80 px-3 py-2 outline-none focus:border-clay"
                  onChange={(event) => setMemberForm({ ...memberForm, role: event.target.value })}
                  value={memberForm.role}
                >
                  <option value="MEMBER">Member</option>
                  <option value="ADMIN">Admin</option>
                </select>
                <button className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ink px-4 py-2 font-bold text-cream hover:bg-clay" type="submit">
                  <UserPlus size={16} />
                  Add member
                </button>
              </form>
            )}
          </div>

          {isAdmin && (
            <div className="rounded-[1.5rem] bg-linen/90 p-6 shadow-soft">
              <h2 className="font-display text-2xl font-bold">New task</h2>
              <form className="mt-4 space-y-3" onSubmit={createTask}>
                <input className="field" onChange={(event) => setTaskForm({ ...taskForm, title: event.target.value })} placeholder="Title" required value={taskForm.title} />
                <textarea className="field min-h-24" onChange={(event) => setTaskForm({ ...taskForm, description: event.target.value })} placeholder="Description" value={taskForm.description} />
                <select className="field" onChange={(event) => setTaskForm({ ...taskForm, assignedTo: event.target.value })} required value={taskForm.assignedTo}>
                  {project.members.map((member) => (
                    <option key={member.user._id} value={member.user._id}>
                      {member.user.name}
                    </option>
                  ))}
                </select>
                <input className="field" onChange={(event) => setTaskForm({ ...taskForm, dueDate: event.target.value })} required type="date" value={taskForm.dueDate} />
                <select className="field" onChange={(event) => setTaskForm({ ...taskForm, priority: event.target.value })} value={taskForm.priority}>
                  <option value="LOW">Low</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HIGH">High</option>
                </select>
                <button className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-clay px-4 py-2 font-bold text-white hover:bg-ink" type="submit">
                  <Plus size={16} />
                  Create task
                </button>
              </form>
            </div>
          )}
        </aside>
        <TaskBoard canManage={isAdmin} onStatusChange={changeStatus} tasks={tasks} />
      </section>
    </div>
  );
}
