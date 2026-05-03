import { Users, DollarSign, Activity, TrendingDown, TrendingUp } from "lucide-react";
import { useCountUp } from "../../hooks/useCountUp";
import { useTheme } from "../../context/ThemeContext";

const icons = { Users, DollarSign, Activity, TrendingDown, TrendingUp };

export default function StatsCard({ stat, delay = 0 }) {
  const { isDark } = useTheme();
  const Icon = icons[stat.icon];
  const isNumeric = typeof stat.value === "number";
  const count = useCountUp(isNumeric ? stat.value : 0);

  const displayValue = isNumeric
    ? count.toLocaleString()
    : stat.value;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl p-5 animate-slide-up transition-all duration-300 hover:-translate-y-1 ${
        isDark ? "bg-dark-card border border-dark-border hover:border-brand-purple/30" : "glass-light hover:border-brand-purple/30"
      }`}
      style={{ animationDelay: `${delay}ms`, opacity: 0, animationFillMode: "forwards" }}
    >
      {/* Background glow */}
      <div className={`absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-10 ${
        stat.color === "purple" ? "bg-brand-purple" : "bg-brand-cyan"
      }`} />

      <div className="flex items-start justify-between mb-4">
        <div className={`p-2.5 rounded-xl ${
          stat.color === "purple"
            ? "bg-brand-purple/15 text-brand-purpleLight"
            : "bg-brand-cyan/15 text-brand-cyan"
        }`}>
          {Icon && <Icon size={18} />}
        </div>
        <span className={`text-xs font-mono px-2 py-1 rounded-full flex items-center gap-1 ${
          stat.positive
            ? "text-emerald-400 bg-emerald-500/10"
            : "text-red-400 bg-red-500/10"
        }`}>
          <TrendingUp size={10} />
          {stat.change}
        </span>
      </div>

      <div className={`font-display font-700 text-2xl mb-1 ${isDark ? "text-white" : "text-slate-800"}`}>
        {displayValue}
      </div>
      <div className={`text-sm ${isDark ? "text-slate-500" : "text-slate-400"}`}>
        {stat.label}
      </div>
    </div>
  );
}
