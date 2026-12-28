import { useContext } from "react";
import { JobContext } from "../context/JobContext";
import JobCard from "../components/JobCard";
import { Link } from "react-router-dom";
import { ClipboardList } from "lucide-react";

export default function Dashboard() {
  const { jobs } = useContext(JobContext);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors flex flex-col">
      
      {/* Welcome + Add Job Section */}
      <div className="flex flex-col items-center justify-center flex-1">
        <h1 className="text-3xl font-bold text-blue-600 mb-6">Job Tracker</h1>
        <Link
          to="/add"
          className="bg-blue-600 text-white px-28 py-16 rounded-3xl font-bold hover:bg-blue-700 transition shadow-xl flex flex-col items-center gap-4 text-2xl w-full max-w-xl"
        >
          <ClipboardList size={40} />
          ➕ Add Job
        </Link>
      </div>

      {}
      <div className="flex flex-wrap gap-4 p-6 justify-start items-end mb-24">
        {jobs.length === 0 ? (
          <div className="text-gray-500 dark:text-gray-300">
            No jobs tracked yet!
          </div>
        ) : (
          jobs.map((job) => <JobCard key={job.id} job={job} />)
        )}
      </div>
    </div>
  );
}