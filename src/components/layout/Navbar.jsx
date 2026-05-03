import { Search, Bell, User } from "lucide-react";
import ThemeToggle from "../ui/ThemeToggle";
import { useTheme } from "../../context/ThemeContext";

export default function Navbar({ title }) {
  const { isDark } = useTheme();

  return (
    <header className={`h-16 flex items-center justify-between px-6 border-b ${
      isDark ? "bg-dark-sidebar border-dark-border" : "bg-white border-light-border"
    }`}>
      <h1 className={`font-display font-700 text-xl ${isDark ? "text-white" : "text-slate-800"}`}>
        {title}
      </h1>

      <div className="flex items-center gap-4">
        {/* Search */}
        <div className={`hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm ${
          isDark ? "bg-dark-card border border-dark-border text-slate-400" : "bg-light-bg border border-light-border text-slate-400"
        }`}>
          <Search size={14} />
          <span className="text-xs">Search...</span>
          <span className={`text-xs px-1.5 py-0.5 rounded font-mono ${isDark ? "bg-dark-border" : "bg-slate-200"}`}>⌘K</span>
        </div>

        {/* Theme Toggle */}
        <ThemeToggle />

        {/* Notifications */}
        <button className={`relative p-2 rounded-lg transition-colors ${
          isDark ? "hover:bg-dark-card text-slate-400 hover:text-white" : "hover:bg-light-bg text-slate-500 hover:text-slate-800"
        }`}>
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-purple rounded-full" />
        </button>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full brand-gradient flex items-center justify-center glow-purple cursor-pointer">
          <User size={14} className="text-white" />
        </div>
      </div>
    </header>
  );
}
