import { useTheme } from "../context/ThemeContext";
import ThemeToggle from "../components/ui/ThemeToggle";
import { Bell, Shield, CreditCard, Globe, Key, Save } from "lucide-react";

const Toggle = ({ enabled, isDark }) => (
  <div className={`w-10 h-5 rounded-full relative transition-colors cursor-pointer ${enabled ? "bg-brand-purple" : isDark ? "bg-dark-border" : "bg-slate-200"}`}>
    <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all shadow-sm ${enabled ? "left-5" : "left-0.5"}`} />
  </div>
);

export default function Settings() {
  const { isDark } = useTheme();

  const cardClass = `rounded-2xl p-5 ${isDark ? "bg-dark-card border border-dark-border" : "glass-light"}`;
  const labelClass = `text-sm font-500 ${isDark ? "text-slate-200" : "text-slate-700"}`;
  const subClass = `text-xs mt-0.5 ${isDark ? "text-slate-500" : "text-slate-400"}`;
  const inputClass = `w-full px-3 py-2 rounded-xl text-sm font-body outline-none transition-colors ${
    isDark
      ? "bg-dark-bg border border-dark-border text-slate-200 focus:border-brand-purple/50"
      : "bg-light-bg border border-light-border text-slate-700 focus:border-brand-purple/40"
  }`;

  const sections = [
    { icon: Bell, label: "Email Notifications", sub: "Get notified when users upgrade or churn", enabled: true },
    { icon: Bell, label: "Slack Alerts", sub: "Send alerts to your Slack workspace", enabled: false },
    { icon: Shield, label: "Two-Factor Auth", sub: "Add an extra layer of security", enabled: true },
    { icon: Globe, label: "Public API Access", sub: "Allow third-party API access", enabled: false },
  ];

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Header */}
      <div className="animate-fade-in">
        <h2 className={`font-display font-700 text-2xl ${isDark ? "text-white" : "text-slate-800"}`}>Settings</h2>
        <p className={`text-sm mt-1 ${isDark ? "text-slate-500" : "text-slate-400"}`}>Manage your account and preferences</p>
      </div>

      {/* Profile */}
      <div className={`${cardClass} animate-slide-up`} style={{ animationDelay: "0ms", opacity: 0, animationFillMode: "forwards" }}>
        <h3 className={`font-display font-700 text-base mb-4 flex items-center gap-2 ${isDark ? "text-white" : "text-slate-800"}`}>
          <Key size={16} className="text-brand-purple" /> Profile
        </h3>
        <div className="flex items-center gap-4 mb-5">
          <div className="w-14 h-14 rounded-2xl brand-gradient flex items-center justify-center glow-purple text-white font-display font-700 text-xl">
            A
          </div>
          <div>
            <p className={`font-display font-700 ${isDark ? "text-white" : "text-slate-800"}`}>Admin User</p>
            <p className={`text-sm font-mono ${isDark ? "text-slate-500" : "text-slate-400"}`}>admin@nexusai.com</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={`text-xs font-600 mb-1.5 block ${isDark ? "text-slate-400" : "text-slate-500"}`}>Full Name</label>
            <input className={inputClass} defaultValue="Admin User" />
          </div>
          <div>
            <label className={`text-xs font-600 mb-1.5 block ${isDark ? "text-slate-400" : "text-slate-500"}`}>Email</label>
            <input className={inputClass} defaultValue="admin@nexusai.com" />
          </div>
        </div>
      </div>

      {/* Appearance */}
      <div className={`${cardClass} animate-slide-up`} style={{ animationDelay: "80ms", opacity: 0, animationFillMode: "forwards" }}>
        <h3 className={`font-display font-700 text-base mb-4 flex items-center gap-2 ${isDark ? "text-white" : "text-slate-800"}`}>
          <Globe size={16} className="text-brand-cyan" /> Appearance
        </h3>
        <div className="flex items-center justify-between">
          <div>
            <p className={labelClass}>Dark Mode</p>
            <p className={subClass}>Switch between dark and light theme</p>
          </div>
          <ThemeToggle />
        </div>
      </div>

      {/* Notifications & Security */}
      <div className={`${cardClass} animate-slide-up`} style={{ animationDelay: "160ms", opacity: 0, animationFillMode: "forwards" }}>
        <h3 className={`font-display font-700 text-base mb-4 flex items-center gap-2 ${isDark ? "text-white" : "text-slate-800"}`}>
          <Bell size={16} className="text-brand-purple" /> Notifications & Security
        </h3>
        <div className="space-y-4">
          {sections.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${isDark ? "bg-dark-bg" : "bg-light-bg"}`}>
                    <Icon size={14} className={isDark ? "text-slate-400" : "text-slate-500"} />
                  </div>
                  <div>
                    <p className={labelClass}>{s.label}</p>
                    <p className={subClass}>{s.sub}</p>
                  </div>
                </div>
                <Toggle enabled={s.enabled} isDark={isDark} />
              </div>
            );
          })}
        </div>
      </div>

      {/* Plan */}
      <div className={`${cardClass} animate-slide-up`} style={{ animationDelay: "240ms", opacity: 0, animationFillMode: "forwards" }}>
        <h3 className={`font-display font-700 text-base mb-4 flex items-center gap-2 ${isDark ? "text-white" : "text-slate-800"}`}>
          <CreditCard size={16} className="text-brand-cyan" /> Plan & Billing
        </h3>
        <div className={`p-4 rounded-xl ${isDark ? "bg-dark-bg border border-brand-purple/20" : "bg-light-bg border border-brand-purple/15"}`}>
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className={`font-display font-700 ${isDark ? "text-white" : "text-slate-800"}`}>Pro Plan</p>
              <p className={`text-xs font-mono mt-0.5 ${isDark ? "text-slate-500" : "text-slate-400"}`}>$240 / month · Renews Jan 1, 2025</p>
            </div>
            <span className="text-xs px-2.5 py-1 rounded-full bg-brand-purple/15 text-brand-purpleLight font-mono">Active</span>
          </div>
          <button className="w-full py-2 rounded-xl brand-gradient text-white text-sm font-500 hover:opacity-90 transition-opacity">
            Upgrade to Enterprise
          </button>
        </div>
      </div>

      {/* Save */}
      <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl brand-gradient text-white text-sm font-500 hover:opacity-90 transition-opacity glow-purple">
        <Save size={15} />
        Save Changes
      </button>
    </div>
  );
}
