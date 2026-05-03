import { useState } from "react";
import { usersData } from "../data/mockData";
import Badge from "../components/ui/Badge";
import { useTheme } from "../context/ThemeContext";
import { Search, Filter, UserPlus } from "lucide-react";

export default function Users() {
  const { isDark } = useTheme();
  const [search, setSearch] = useState("");
  const [planFilter, setPlanFilter] = useState("All");

  const plans = ["All", "Starter", "Pro", "Enterprise"];

  const filtered = usersData.filter((u) => {
    const matchSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchPlan = planFilter === "All" || u.plan === planFilter;
    return matchSearch && matchPlan;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between animate-fade-in">
        <div>
          <h2 className={`font-display font-700 text-2xl ${isDark ? "text-white" : "text-slate-800"}`}>
            Users
          </h2>
          <p className={`text-sm mt-1 ${isDark ? "text-slate-500" : "text-slate-400"}`}>
            {usersData.length} total users
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl brand-gradient text-white text-sm font-500 hover:opacity-90 transition-opacity glow-purple">
          <UserPlus size={15} />
          Add User
        </button>
      </div>

      {/* Filters */}
      <div className={`rounded-2xl p-4 flex flex-col sm:flex-row gap-3 ${
        isDark ? "bg-dark-card border border-dark-border" : "glass-light"
      }`}>
        <div className={`flex items-center gap-2 flex-1 px-3 py-2 rounded-xl ${
          isDark ? "bg-dark-bg border border-dark-border" : "bg-light-bg border border-light-border"
        }`}>
          <Search size={14} className={isDark ? "text-slate-500" : "text-slate-400"} />
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={`flex-1 bg-transparent text-sm outline-none font-body ${
              isDark ? "text-slate-200 placeholder:text-slate-600" : "text-slate-700 placeholder:text-slate-400"
            }`}
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter size={14} className={isDark ? "text-slate-500" : "text-slate-400"} />
          <div className="flex gap-1">
            {plans.map((p) => (
              <button
                key={p}
                onClick={() => setPlanFilter(p)}
                className={`px-3 py-1.5 rounded-lg text-xs font-500 transition-all ${
                  planFilter === p
                    ? "brand-gradient text-white"
                    : isDark
                    ? "text-slate-400 hover:bg-dark-hover"
                    : "text-slate-500 hover:bg-light-hover"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className={`rounded-2xl overflow-hidden ${isDark ? "bg-dark-card border border-dark-border" : "glass-light"}`}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`text-xs font-display font-600 uppercase tracking-wider ${
                isDark ? "bg-dark-bg text-slate-500 border-b border-dark-border" : "bg-light-bg text-slate-400 border-b border-light-border"
              }`}>
                <th className="text-left px-5 py-3">User</th>
                <th className="text-left px-5 py-3">Plan</th>
                <th className="text-left px-5 py-3">Status</th>
                <th className="text-left px-5 py-3">Joined</th>
                <th className="text-left px-5 py-3">Spend</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((user, i) => (
                <tr
                  key={user.id}
                  className={`border-b transition-colors animate-slide-up ${
                    isDark
                      ? "border-dark-border hover:bg-dark-hover"
                      : "border-light-border hover:bg-light-hover"
                  }`}
                  style={{ animationDelay: `${i * 40}ms`, opacity: 0, animationFillMode: "forwards" }}
                >
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full brand-gradient flex items-center justify-center text-white text-xs font-display font-700 flex-shrink-0">
                        {user.avatar}
                      </div>
                      <div>
                        <p className={`text-sm font-500 ${isDark ? "text-slate-200" : "text-slate-700"}`}>
                          {user.name}
                        </p>
                        <p className={`text-xs font-mono ${isDark ? "text-slate-500" : "text-slate-400"}`}>
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <Badge label={user.plan} type={user.plan} />
                  </td>
                  <td className="px-5 py-3.5">
                    <Badge label={user.status} type={user.status} />
                  </td>
                  <td className={`px-5 py-3.5 text-sm font-mono ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                    {user.joined}
                  </td>
                  <td className={`px-5 py-3.5 text-sm font-mono font-600 ${
                    isDark ? "text-brand-purpleLight" : "text-brand-purple"
                  }`}>
                    {user.spend}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className={`text-center py-12 ${isDark ? "text-slate-600" : "text-slate-400"}`}>
            <p className="font-display font-600">No users found</p>
          </div>
        )}
      </div>
    </div>
  );
}
