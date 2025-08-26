export default function SummaryCard({ title, value, unit, color }) {
  return (
    <div className={`p-6 rounded-2xl shadow-md text-white ${color} flex flex-col items-center`}>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-3xl font-bold">{value} {unit}</p>
    </div>
  );
}
