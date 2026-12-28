export default function StatsCard({ title, count, color }) {
  return (
    <div className="flex-1 bg-white dark:bg-gray-700 rounded-lg shadow-md p-4 w-36 flex flex-col items-center">
      <div
        className="h-4 w-4 rounded-full mb-2"
        style={{ backgroundColor: color }}
      ></div>
      <p className="font-semibold">{title}</p>
      <p className="text-lg font-bold">{count}</p>
    </div>
  );
}