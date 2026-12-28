import { useParams } from "react-router-dom";
import { useContext } from "react";
import { JobContext } from "../context/JobContext";

export default function JobDetails() {
  const { id } = useParams();
  const { jobs } = useContext(JobContext);

  const job = jobs.find((j) => j.id == id);

  if (!job) return <p>Job not found</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-blue-600">
        {job.company}
      </h1>

      <p>Position: {job.position}</p>
      <p>Status: {job.status}</p>
    </div>
  );
}