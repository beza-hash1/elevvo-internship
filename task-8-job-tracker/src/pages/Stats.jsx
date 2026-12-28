import { useContext } from "react";
import { JobContext } from "../context/JobContext";
import StatsCard from "../components/StatsCard";
import { FaBriefcase, FaCheckCircle, FaTimesCircle, FaStar } from "react-icons/fa";

export default function Stats() {
  const { jobs = [] } = useContext(JobContext);

  const applied = jobs.filter((job) => job.status === "Applied").length;
  const interviewing = jobs.filter((job) => job.status === "Interviewing").length;
  const offer = jobs.filter((job) => job.status === "Offer").length;
  const rejected = jobs.filter((job) => job.status === "Rejected").length;

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors p-6">
      <h2 className="text-3xl font-bold text-blue-600 mb-6">Job Application Stats</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Applied" value={applied} icon={<FaBriefcase />} />
        <StatsCard title="Interviewing" value={interviewing} icon={<FaCheckCircle />} />
        <StatsCard title="Offer" value={offer} icon={<FaStar />} />
        <StatsCard title="Rejected" value={rejected} icon={<FaTimesCircle />} />
      </div>
    </div>
  );
}