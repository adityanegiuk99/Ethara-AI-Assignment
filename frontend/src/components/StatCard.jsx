export default function StatCard({ label, value, tone = "ink" }) {
  const tones = {
    ink: "bg-ink text-cream",
    moss: "bg-moss text-cream",
    clay: "bg-clay text-white",
    light: "bg-linen text-ink"
  };

  return (
    <div className={`rounded-[1.5rem] p-6 shadow-soft ${tones[tone]}`}>
      <p className="text-sm font-semibold opacity-75">{label}</p>
      <p className="mt-3 font-display text-4xl font-bold">{value}</p>
    </div>
  );
}
