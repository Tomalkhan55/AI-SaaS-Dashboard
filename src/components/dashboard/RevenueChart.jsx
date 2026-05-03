import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from "recharts";
import { revenueData } from "../../data/mockData";
import { useTheme } from "../../context/ThemeContext";

const CustomTooltip = ({ active, payload, label, isDark }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className={`px-4 py-3 rounded-xl shadow-xl border text-sm ${
      isDark ? "bg-dark-card border-dark-border" : "bg-white border-light-border"
    }`}>
      <p className={`font-display font-600 mb-2 ${isDark ? "text-white" : "text-slate-800"}`}>{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }} className="font-mono">
          {p.name}: ${p.value.toLocaleString()}
        </p>
      ))}
    </div>
  );
};

export default function RevenueChart() {
  const { isDark } = useTheme();
  const gridColor = isDark ? "#2A2A3E" : "#E5E7EB";
  const textColor = isDark ? "#64748B" : "#9CA3AF";

  return (
    <div className={`rounded-2xl p-5 ${isDark ? "bg-dark-card border border-dark-border" : "glass-light"}`}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className={`font-display font-700 text-base ${isDark ? "text-white" : "text-slate-800"}`}>
            Revenue Overview
          </h3>
          <p className={`text-xs mt-0.5 ${isDark ? "text-slate-500" : "text-slate-400"}`}>
            Monthly revenue vs target
          </p>
        </div>
        <span className="text-xs font-mono px-3 py-1 rounded-full bg-brand-purple/15 text-brand-purpleLight">
          2024
        </span>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={revenueData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="revGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="targetGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#06B6D4" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
          <XAxis dataKey="month" tick={{ fill: textColor, fontSize: 11, fontFamily: "DM Sans" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: textColor, fontSize: 11, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
          <Tooltip content={<CustomTooltip isDark={isDark} />} />
          <Area type="monotone" dataKey="revenue" stroke="#7C3AED" strokeWidth={2} fill="url(#revGradient)" name="Revenue" dot={false} />
          <Area type="monotone" dataKey="target" stroke="#06B6D4" strokeWidth={2} strokeDasharray="4 4" fill="url(#targetGradient)" name="Target" dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
