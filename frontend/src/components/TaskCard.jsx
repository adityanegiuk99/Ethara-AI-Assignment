import { format, isPast } from "date-fns";
import { AlertTriangle } from "lucide-react";

const statusOptions = [
  ["TODO", "To Do"],
  ["IN_PROGRESS", "In Progress"],
  ["DONE", "Done"]
];

export default function TaskCard({ task, onStatusChange, canManage }) {
  const overdue = task.status !== "DONE" && isPast(new Date(task.dueDate));

  return (
    <article className="rounded-2xl border border-ink/10 bg-white/80 p-4 shadow-sm">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-bold text-ink">{task.title}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-ink/60">{task.description || "No description"}</p>
        </div>
        <span className={priorityClass(task.priority)}>{task.priority}</span>
      </div>
      <div className="mb-4 space-y-1 text-sm text-ink/65">
        <p>Assigned to {task.assignedTo?.name || "Unknown"}</p>
        <p className={overdue ? "flex items-center gap-1 text-clay" : ""}>
          {overdue && <AlertTriangle size={14} />}
          Due {format(new Date(task.dueDate), "MMM d, yyyy")}
        </p>
      </div>
      <select
        className="w-full rounded-xl border border-ink/10 bg-cream px-3 py-2 text-sm font-semibold outline-none focus:border-clay"
        onChange={(event) => onStatusChange(task._id, event.target.value)}
        value={task.status}
      >
        {statusOptions.map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
      {canManage && <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-moss">Admin editable</p>}
    </article>
  );
}

function priorityClass(priority) {
  const classes = {
    LOW: "bg-moss/10 text-moss",
    MEDIUM: "bg-amber-100 text-amber-700",
    HIGH: "bg-clay/10 text-clay"
  };

  return `rounded-full px-3 py-1 text-xs font-bold ${classes[priority] || classes.MEDIUM}`;
}
