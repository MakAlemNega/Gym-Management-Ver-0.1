const toneClasses = {
  active: "bg-emerald-100 text-emerald-800 ring-emerald-200",
  warning: "bg-amber-100 text-amber-800 ring-amber-200",
  danger: "bg-rose-100 text-rose-800 ring-rose-200",
  neutral: "bg-slate-100 text-slate-700 ring-slate-200",
  dark: "bg-slate-800 text-slate-100 ring-slate-700",
};

export default function Badge({ children, tone = "neutral" }) {
  return (
    <span className={"inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold ring-1 ring-inset " + toneClasses[tone]}>
      {children}
    </span>
  );
}
