import { useContext } from "react";
import { JobContext } from "../context/JobContext";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function JobChart() {
  const { jobs } = useContext(JobContext);

  const data = [
    {
      name: "Applied",
      value: jobs.filter((j) => j.status === "Applied").length,
    },
    {
      name: "Interview",
      value: jobs.filter((j) => j.status === "Interview").length,
    },
    {
      name: "Offer",
      value: jobs.filter((j) => j.status === "Offer").length,
    },
    {
      name: "Rejected",
      value: jobs.filter((j) => j.status === "Rejected").length,
    },
  ];

  const COLORS = ["#3b82f6", "#facc15", "#22c55e", "#ef4444"];

  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-5 mb-8">

      <h2 className="text-lg font-bold mb-4">
        Application Progress
      </h2>

      <div className="w-full h-64">
        <ResponsiveContainer>
          <PieChart>

            <Pie
              data={data}
              dataKey="value"
              outerRadius={90}
              label
            >
              {data.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index]}
                />
              ))}
            </Pie>

            <Tooltip />

          </PieChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}