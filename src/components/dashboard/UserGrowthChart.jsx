import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { userGrowthData } from "../../data/mockData";
import { useTheme } from "../../context/ThemeContext";

const CustomTooltip = ({ active, payload, label, isDark }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className={`px-4 py-3 rounded-xl shadow-xl border text-sm ${
      isDark ? "bg-dark-card border-dark-border" : "bg-white border-light-border"
    }`}>
      <p className={`font-display font-600 mb-1 ${isDark ? "text-white" : "text-slate-800"}`}>{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: p.color }} className="font-mono text-xs">
          {p.name}: {p.value.toLocaleString()}
        </p>
      ))}
    </div>
  );
};

export default function UserGrowthChart() {
  const { isDark } = useTheme();
  const gridColor = isDark ? "#2A2A3E" : "#E5E7EB";
  const textColor = isDark ? "#64748B" : "#9CA3AF";

  return (
    <div className={`rounded-2xl p-5 ${isDark ? "bg-dark-card border border-dark-border" : "glass-light"}`}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className={`font-display font-700 text-base ${isDark ? "text-white" : "text-slate-800"}`}>
            User Growth
          </h3>
          <p className={`text-xs mt-0.5 ${isDark ? "text-slate-500" : "text-slate-400"}`}>
            Total vs active users (8 weeks)
          </p>
        </div>
        <div className="flex gap-3 text-xs font-mono">
          <span className="flex items-center gap-1.5 text-brand-purpleLight">
            <span className="w-2 h-2 rounded-sm bg-brand-purple inline-block" /> Total
          </span>
          <span className="flex items-center gap-1.5 text-brand-cyan">
            <span className="w-2 h-2 rounded-sm bg-brand-cyan inline-block" /> Active
          </span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={userGrowthData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }} barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
          <XAxis dataKey="week" tick={{ fill: textColor, fontSize: 11, fontFamily: "DM Sans" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: textColor, fontSize: 11, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip isDark={isDark} />} />
          <Bar dataKey="users" fill="#7C3AED" radius={[4, 4, 0, 0]} name="Total" opacity={0.85} />
          <Bar dataKey="active" fill="#06B6D4" radius={[4, 4, 0, 0]} name="Active" opacity={0.85} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
