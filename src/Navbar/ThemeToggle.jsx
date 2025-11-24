import { FiMoon, FiSun } from "react-icons/fi";
import IconButton from "../ui/IconButton";

export default function ThemeToggle({ darkMode, toggleDarkMode }) {
  return (
    <IconButton
      onClick={toggleDarkMode}
      aria-label="Toggle theme"
      className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
    >
      {darkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
    </IconButton>
  );
}
