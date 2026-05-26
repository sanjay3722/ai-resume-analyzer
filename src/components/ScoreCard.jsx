export default function ScoreCard({ label, value, suffix = "" }) {
  const color =
    value >= 75
      ? "text-green-600"
      : value >= 50
        ? "text-amber-500"
        : "text-red-500";
  return (
    <div className="bg-gray-50 rounded-xl p-4">
      <p className="text-xs text-gray-500 mb-1">{label}</p>
      <p className={`text-2xl font-semibold ${color}`}>
        {value}
        {suffix}
      </p>
    </div>
  );
}
