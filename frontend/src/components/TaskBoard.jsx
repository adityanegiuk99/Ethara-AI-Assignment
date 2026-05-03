import TaskCard from "./TaskCard.jsx";

const columns = [
  { key: "TODO", label: "To Do" },
  { key: "IN_PROGRESS", label: "In Progress" },
  { key: "DONE", label: "Done" }
];

export default function TaskBoard({ tasks, onStatusChange, canManage }) {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {columns.map((column) => {
        const columnTasks = tasks.filter((task) => task.status === column.key);

        return (
          <section key={column.key} className="min-h-80 rounded-[1.5rem] border border-white/70 bg-linen/80 p-4 shadow-soft">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-ink">{column.label}</h2>
              <span className="rounded-full bg-ink/10 px-3 py-1 text-sm font-bold text-ink">{columnTasks.length}</span>
            </div>
            <div className="space-y-3">
              {columnTasks.map((task) => (
                <TaskCard
                  canManage={canManage}
                  key={task._id}
                  onStatusChange={onStatusChange}
                  task={task}
                />
              ))}
              {columnTasks.length === 0 && (
                <p className="rounded-2xl border border-dashed border-ink/15 p-5 text-center text-sm text-ink/50">
                  Nothing here yet.
                </p>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
