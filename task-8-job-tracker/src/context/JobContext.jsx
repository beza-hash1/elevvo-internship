import { createContext, useState, useEffect } from "react";
import { loadJobsFromStorage, saveJobsToStorage } from "../utils/storage";

export const JobContext = createContext();

export function JobProvider({ children }) {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const saved = loadJobsFromStorage();
    if (saved) setJobs(saved);
  }, []);

  useEffect(() => {
    saveJobsToStorage(jobs);
  }, [jobs]);

  const addJob = (job) => {
    setJobs([...jobs, { ...job, id: Date.now() }]);
  };

  const deleteJob = (id) => {
    setJobs(jobs.filter((j) => j.id !== id));
  };

  const importJobs = (importedJobs) => {
    setJobs(importedJobs);
  };

  const exportJobs = () => {
    const blob = new Blob([JSON.stringify(jobs, null, 2)], {
      type: "application/json",
    });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "jobs.json";
    link.click();
  };

  return (
    <JobContext.Provider
      value={{ jobs, addJob, deleteJob, importJobs, exportJobs }}
    >
      {children}
    </JobContext.Provider>
  );
}