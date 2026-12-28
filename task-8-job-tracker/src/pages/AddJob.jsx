import { useState, useContext } from "react";
import { JobContext } from "../context/JobContext";
import { useNavigate } from "react-router-dom";

export default function AddJob() {
  const { addJob } = useContext(JobContext);
  const navigate = useNavigate();

  const [job, setJob] = useState({
    title: "",
    company: "",
    status: "Applied",
    date: "",
    notes: "",
  });

  const handleChange = (e) => {
    setJob({ ...job, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addJob(job);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-6 flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-4 text-blue-600">Add Job</h2>
        <input
          type="text"
          name="title"
          placeholder="Job Title"
          value={job.title}
          onChange={handleChange}
          className="w-full mb-2 p-2 border rounded"
          required
        />
        <input
          type="text"
          name="company"
          placeholder="Company"
          value={job.company}
          onChange={handleChange}
          className="w-full mb-2 p-2 border rounded"
          required
        />
        <select
          name="status"
          value={job.status}
          onChange={handleChange}
          className="w-full mb-2 p-2 border rounded"
        >
          <option>Applied</option>
          <option>Interviewing</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>
        <input
          type="date"
          name="date"
          value={job.date}
          onChange={handleChange}
          className="w-full mb-2 p-2 border rounded"
          required
        />
        <textarea
          name="notes"
          placeholder="Notes"
          value={job.notes}
          onChange={handleChange}
          className="w-full mb-2 p-2 border rounded"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 w-full"
        >
          Add Job
        </button>
      </form>
    </div>
  );
}