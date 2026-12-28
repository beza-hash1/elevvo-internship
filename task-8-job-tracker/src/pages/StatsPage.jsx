import { useContext } from "react";
import { JobContext } from "../context/JobContext";
import StatsCard from "../components/StatsCard";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function StatsPage() {
  const { jobs } = useContext(JobContext);

  const counts = {
    Applied: jobs.filter((j) => j.status === "Applied").length,
    Interviewing: jobs.filter((j) => j.status === "Interviewing").length,
    Offer: jobs.filter((j) => j.status === "Offer").length,
    Rejected: jobs.filter((j) => j.status === "Rejected").length,
  };

  const data = {
    labels: Object.keys(counts),
    datasets: [
      {
        data: Object.values(counts),
        backgroundColor: [
          "rgba(59, 130, 246, 0.8)",   // Blue
          "rgba(251, 191, 36, 0.8)",   // Yellow
          "rgba(16, 185, 129, 0.8)",   // Green
          "rgba(239, 68, 68, 0.8)",    // Red
        ],
        borderColor: [
          "rgba(59, 130, 246, 1)",
          "rgba(251, 191, 36, 1)",
          "rgba(16, 185, 129, 1)",
          "rgba(239, 68, 68, 1)",
        ],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    aspectRatio: 1, 
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "#374151",
          font: { size: 13 },
        },
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const value = context.raw;
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            return `${context.label}: ${value} (${percentage}%)`;
          },
        },
      },
    },
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-8 transition-colors">
      <h2 className="text-3xl font-bold mb-8 text-blue-600 text-center">
        Job Application Stats
      </h2>

      {/* Stats Cards */}
      <div className="flex flex-wrap justify-center gap-6 mb-10">
        <StatsCard title="Applied" count={counts.Applied} color="#3b82f6" />
        <StatsCard title="Interviewing" count={counts.Interviewing} color="#fbbf24" />
        <StatsCard title="Offer" count={counts.Offer} color="#10b981" />
        <StatsCard title="Rejected" count={counts.Rejected} color="#ef4444" />
      </div>

      {}
      <div className="mx-auto w-full max-w-sm h-64">
        <Pie data={data} options={options} />
      </div>
    </div>
  );
}