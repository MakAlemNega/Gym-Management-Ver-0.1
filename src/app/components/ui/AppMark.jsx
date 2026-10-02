import Link from "next/link";

export default function AppMark({ compact = false }) {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-300"
      aria-label="Gym Management home"
    >
      <span className="grid h-9 w-9 place-items-center bg-lime-300 text-lg font-black text-slate-950">
        G
      </span>
      {!compact && (
        <span className="leading-tight">
          <span className="block text-sm font-extrabold tracking-wide text-white">GYM</span>
          <span className="block text-xs font-medium text-slate-400">MANAGEMENT</span>
        </span>
      )}
    </Link>
  );
}
