export default function Badge({ label, type = "default" }) {
  const styles = {
    active: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20",
    inactive: "bg-red-500/15 text-red-400 border border-red-500/20",
    pro: "bg-brand-purple/15 text-brand-purpleLight border border-brand-purple/20",
    enterprise: "bg-brand-cyan/15 text-brand-cyan border border-brand-cyan/20",
    starter: "bg-slate-500/15 text-slate-400 border border-slate-500/20",
    default: "bg-slate-500/15 text-slate-400 border border-slate-500/20",
  };

  return (
    <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full font-mono ${styles[type.toLowerCase()] || styles.default}`}>
      {label}
    </span>
  );
}
