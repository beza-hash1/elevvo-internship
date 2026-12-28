import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Sun, Moon, Upload, Download, BookOpen } from "lucide-react";
import { useContext } from "react";
import { JobContext } from "../context/JobContext";

export default function Navbar() {
  const { jobs, setJobs } = useContext(JobContext);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  const handleExport = () => {
    const dataStr = JSON.stringify(jobs, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "job-applications.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const importedJobs = JSON.parse(event.target.result);
        if (Array.isArray(importedJobs)) setJobs(importedJobs);
      } catch {
        alert("Invalid JSON file");
      }
    };
    reader.readAsText(file);
  };

  return (
    <nav className="flex justify-between items-center p-4 bg-blue-600 text-white shadow-md">
      <div className="flex items-center gap-6 font-bold text-lg">
        <Link to="/" className="hover:text-gray-200">
  Dashboard
</Link>

<Link to="/stats" className="hover:text-gray-200">
  Stats
</Link>
      </div>

      <div className="flex items-center gap-4">
        <label className="cursor-pointer p-2 rounded hover:bg-blue-500 transition">
          <Upload size={20} />
          <input type="file" accept="application/json" onChange={handleImport} className="hidden" />
        </label>

        <button onClick={handleExport} className="p-2 rounded hover:bg-blue-500 transition">
          <Download size={20} />
        </button>

        <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded hover:bg-blue-500 transition">
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
    </nav>
  );
}