import { useContext } from "react";
import { JobContext } from "../context/JobContext";
import { X } from "lucide-react";

export default function JobCard({ job }) {
  const { deleteJob } = useContext(JobContext);

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md w-64 relative">

      <button
        onClick={() => deleteJob(job.id)}
        className="absolute top-2 right-2 text-red-500 hover:text-red-700"
      >
        <X size={18} />
      </button>

      <h2 className="text-lg font-bold text-gray-800 dark:text-white">
        {job.company}
      </h2>

      <p className="text-gray-600 dark:text-gray-300">
        {job.position}
      </p>

      <p className="text-sm text-gray-500 dark:text-gray-400">
        {job.status}
      </p>
    </div>
  );
}