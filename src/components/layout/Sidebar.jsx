import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard, Users, Bot, Settings,
  ChevronLeft, ChevronRight, Zap, Bell
} from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const navItems = [
  { to: "/", icon: LayoutDashboard, label: "Overview" },
  { to: "/users", icon: Users, label: "Users" },
  { to: "/ai", icon: Bot, label: "AI Assistant" },
  { to: "/settings", icon: Settings, label: "Settings" },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const { isDark } = useTheme();

  return (
    <aside
      className={`relative flex flex-col h-full transition-all duration-300 ${
        collapsed ? "w-16" : "w-60"
      } ${isDark ? "bg-dark-sidebar border-r border-dark-border" : "bg-light-sidebar border-r border-light-border"}`}
    >
      {/* Logo */}
      <div className={`flex items-center gap-3 px-4 py-5 ${collapsed ? "justify-center" : ""}`}>
        <div className="w-8 h-8 rounded-lg brand-gradient flex items-center justify-center flex-shrink-0 glow-purple">
          <Zap size={16} className="text-white" />
        </div>
        {!collapsed && (
          <span className="font-display font-700 text-lg brand-gradient-text tracking-tight">
            NexusAI
          </span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-4 space-y-1">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                collapsed ? "justify-center" : ""
              } ${
                isActive
                  ? "brand-gradient text-white shadow-lg glow-purple"
                  : isDark
                  ? "text-slate-400 hover:text-white hover:bg-dark-hover"
                  : "text-slate-500 hover:text-slate-800 hover:bg-light-hover"
              }`
            }
          >
            <Icon size={18} className="flex-shrink-0" />
            {!collapsed && (
              <span className="font-body text-sm font-500">{label}</span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom */}
      {!collapsed && (
        <div className={`mx-3 mb-4 p-3 rounded-xl ${isDark ? "bg-dark-card border border-dark-border" : "bg-light-bg border border-light-border"}`}>
          <div className="flex items-center gap-2 mb-2">
            <Bell size={14} className="text-brand-purple" />
            <span className={`text-xs font-display font-600 ${isDark ? "text-white" : "text-slate-700"}`}>
              Pro Plan
            </span>
          </div>
          <div className={`text-xs mb-2 ${isDark ? "text-slate-500" : "text-slate-400"}`}>
            API Usage: 8,420 / 10,000
          </div>
          <div className={`w-full h-1.5 rounded-full ${isDark ? "bg-dark-border" : "bg-slate-200"}`}>
            <div className="h-full w-[84%] rounded-full brand-gradient" />
          </div>
        </div>
      )}

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className={`absolute -right-3 top-20 w-6 h-6 rounded-full flex items-center justify-center z-10 transition-all ${
          isDark ? "bg-dark-card border border-dark-border text-slate-400 hover:text-white" : "bg-white border border-light-border text-slate-400 hover:text-slate-800"
        }`}
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </aside>
  );
}
