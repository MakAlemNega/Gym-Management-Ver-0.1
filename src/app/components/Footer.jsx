import Link from "next/link";
import AppMark from "./ui/AppMark";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-7 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <AppMark />
          <p className="mt-5 max-w-sm text-sm leading-6 text-slate-400">A focused foundation for managing memberships, schedules, and the day-to-day rhythm of a gym.</p>
        </div>
        <div>
          <h2 className="text-sm font-bold text-white">Explore</h2>
          <div className="mt-4 grid gap-3 text-sm text-slate-400">
            <Link href="/about" className="hover:text-lime-300">About</Link>
            <Link href="/classes" className="hover:text-lime-300">Classes</Link>
            <Link href="/sign-in" className="hover:text-lime-300">Sign in</Link>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-bold text-white">Built for operations</h2>
          <p className="mt-4 text-sm leading-6 text-slate-400">Member records, memberships, and class bookings with a secure path to future payments and attendance.</p>
        </div>
      </div>
      <div className="border-t border-slate-800 px-5 py-5 text-center text-xs text-slate-500">Gym Management demo application</div>
    </footer>
  );
}
