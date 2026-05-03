import StatsCard from "../components/dashboard/StatsCard";
import RevenueChart from "../components/dashboard/RevenueChart";
import UserGrowthChart from "../components/dashboard/UserGrowthChart";
import ActivityFeed from "../components/dashboard/ActivityFeed";
import { statsData } from "../data/mockData";
import { useTheme } from "../context/ThemeContext";

export default function Overview() {
  const { isDark } = useTheme();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="animate-fade-in">
        <h2 className={`font-display font-700 text-2xl ${isDark ? "text-white" : "text-slate-800"}`}>
          Good morning, <span className="brand-gradient-text">Admin</span> 👋
        </h2>
        <p className={`text-sm mt-1 ${isDark ? "text-slate-500" : "text-slate-400"}`}>
          Here's what's happening with NexusAI today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statsData.map((stat, i) => (
          <StatsCard key={stat.id} stat={stat} delay={i * 80} />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2">
          <RevenueChart />
        </div>
        <div>
          <UserGrowthChart />
        </div>
      </div>

      {/* Activity */}
      <ActivityFeed />
    </div>
  );
}
