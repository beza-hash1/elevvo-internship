export const saveJobsToStorage = (jobs) => {
  localStorage.setItem("jobs", JSON.stringify(jobs));
};

export const loadJobsFromStorage = () => {
  const saved = localStorage.getItem("jobs");
  return saved ? JSON.parse(saved) : [];
};