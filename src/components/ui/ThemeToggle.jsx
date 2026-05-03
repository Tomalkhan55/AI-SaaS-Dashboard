import { Sun, Moon } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

export default function ThemeToggle() {
  const { isDark, toggle } = useTheme();

  return (
    <button
      onClick={toggle}
      className={`relative w-14 h-7 rounded-full transition-all duration-300 focus:outline-none ${
        isDark ? "bg-brand-purple" : "bg-brand-cyan"
      }`}
    >
      <span
        className={`absolute top-1 w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300 shadow-md ${
          isDark
            ? "left-1 bg-dark-card text-brand-purpleLight"
            : "left-8 bg-white text-brand-cyan"
        }`}
      >
        {isDark ? <Moon size={11} /> : <Sun size={11} />}
      </span>
    </button>
  );
}
