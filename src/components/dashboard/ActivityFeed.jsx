import { activityData } from "../../data/mockData";
import { useTheme } from "../../context/ThemeContext";
import { ArrowUpRight, Bot, AlertTriangle, Link2, CheckCircle, FileDown, Zap } from "lucide-react";

const typeConfig = {
  upgrade: { icon: ArrowUpRight, color: "text-emerald-400", bg: "bg-emerald-500/10" },
  ai: { icon: Bot, color: "text-brand-purpleLight", bg: "bg-brand-purple/10" },
  warning: { icon: AlertTriangle, color: "text-amber-400", bg: "bg-amber-500/10" },
  integration: { icon: Link2, color: "text-brand-cyan", bg: "bg-brand-cyan/10" },
  success: { icon: CheckCircle, color: "text-emerald-400", bg: "bg-emerald-500/10" },
  export: { icon: FileDown, color: "text-slate-400", bg: "bg-slate-500/10" },
  default: { icon: Zap, color: "text-brand-purpleLight", bg: "bg-brand-purple/10" },
};

export default function ActivityFeed() {
  const { isDark } = useTheme();

  return (
    <div className={`rounded-2xl p-5 ${isDark ? "bg-dark-card border border-dark-border" : "glass-light"}`}>
      <div className="flex items-center justify-between mb-5">
        <h3 className={`font-display font-700 text-base ${isDark ? "text-white" : "text-slate-800"}`}>
          Recent Activity
        </h3>
        <button className="text-xs text-brand-purple hover:text-brand-purpleLight transition-colors font-500">
          View all
        </button>
      </div>

      <div className="space-y-3">
        {activityData.map((item, i) => {
          const config = typeConfig[item.type] || typeConfig.default;
          const Icon = config.icon;
          return (
            <div
              key={item.id}
              className={`flex items-start gap-3 p-3 rounded-xl transition-all duration-200 animate-slide-up ${
                isDark ? "hover:bg-dark-hover" : "hover:bg-light-hover"
              }`}
              style={{ animationDelay: `${i * 60}ms`, opacity: 0, animationFillMode: "forwards" }}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${config.bg}`}>
                <Icon size={14} className={config.color} />
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-500 truncate ${isDark ? "text-slate-200" : "text-slate-700"}`}>
                  {item.user}
                </p>
                <p className={`text-xs mt-0.5 truncate ${isDark ? "text-slate-500" : "text-slate-400"}`}>
                  {item.action}
                </p>
              </div>
              <span className={`text-xs whitespace-nowrap font-mono ${isDark ? "text-slate-600" : "text-slate-400"}`}>
                {item.time}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
