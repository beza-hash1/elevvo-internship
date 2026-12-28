import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function ThemeToggle() {
  const { dark, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      className="bg-white text-blue-600 px-3 py-1 rounded font-semibold"
    >
      {dark ? "☀️ Light" : "🌙 Dark"}
    </button>
  );
}