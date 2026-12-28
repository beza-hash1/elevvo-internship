import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import AddJob from "./pages/AddJob";
import StatsPage from "./pages/StatsPage";
import Navbar from "./components/Navbar";
import { JobProvider } from "./context/JobContext";

export default function App() {
  return (
    <JobProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/add" element={<AddJob />} />
          <Route path="/stats" element={<StatsPage />} />
        </Routes>
      </Router>
    </JobProvider>
  );
}