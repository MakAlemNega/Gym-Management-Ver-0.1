import Link from "next/link";
import { ArrowRight, CalendarDays, ChartNoAxesCombined, ShieldCheck, UsersRound } from "lucide-react";

export default function Home() {
  return (
    <>
      <section className="overflow-hidden bg-slate-950 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-7 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:py-24">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-lime-300">Gym operations, in one place</p>
            <h1 className="mt-5 max-w-3xl text-5xl font-black tracking-tight sm:text-6xl">Less admin. More momentum.</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">Manage memberships, class capacity, and member bookings with a practical workspace made for the people keeping a gym moving.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/sign-up" className="inline-flex items-center justify-center gap-2 bg-lime-300 px-5 py-3.5 text-sm font-extrabold text-slate-950 hover:bg-lime-200">
                Start managing <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/classes" className="inline-flex items-center justify-center border border-slate-600 px-5 py-3.5 text-sm font-bold text-white hover:border-slate-400">Browse classes</Link>
            </div>
          </div>
          <div className="relative min-h-96 overflow-hidden border border-slate-700 bg-slate-900 p-5 sm:p-7">
            <div className="absolute inset-x-0 top-0 h-2 bg-lime-300" />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Today at a glance</p>
                <p className="mt-2 text-xl font-extrabold">Operations overview</p>
              </div>
              <span className="grid h-10 w-10 place-items-center border border-slate-700 bg-slate-800 text-lime-300"><ChartNoAxesCombined className="h-5 w-5" aria-hidden="true" /></span>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-3">
              <div className="border border-slate-700 bg-slate-950 p-4">
                <p className="text-xs font-semibold text-slate-500">Memberships</p><p className="mt-3 text-2xl font-black">Current</p><p className="mt-1 text-xs text-lime-300">Status-ready</p>
              </div>
              <div className="border border-slate-700 bg-slate-950 p-4">
                <p className="text-xs font-semibold text-slate-500">Class calendar</p><p className="mt-3 text-2xl font-black">Clear</p><p className="mt-1 text-xs text-lime-300">Capacity-aware</p>
              </div>
            </div>
            <div className="mt-3 border border-slate-700 bg-slate-950 p-4">
              <div className="flex items-center justify-between">
                <div><p className="text-sm font-bold">Training schedule</p><p className="mt-1 text-xs text-slate-500">Bookings are managed from one secure workspace.</p></div>
                <CalendarDays className="h-5 w-5 text-lime-300" aria-hidden="true" />
              </div>
              <div className="mt-5 h-2 bg-slate-800"><div className="h-2 w-3/5 bg-lime-300" /></div>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-7">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-lime-700">Core workspace</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950">The work that keeps members coming back.</h2>
        </div>
        <div className="mt-10 grid gap-px border border-slate-200 bg-slate-200 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: UsersRound, title: "Member records", copy: "Keep current profiles, status, and membership history organized." },
            { icon: CalendarDays, title: "Class scheduling", copy: "Publish a clear schedule with capacity visible at a glance." },
            { icon: ShieldCheck, title: "Role-aware access", copy: "Give staff and members only the information they should reach." },
            { icon: ChartNoAxesCombined, title: "Operational view", copy: "See the indicators that matter without invented metrics." },
          ].map((feature) => (
            <article key={feature.title} className="bg-white p-6">
              <feature.icon className="h-6 w-6 text-lime-700" aria-hidden="true" />
              <h3 className="mt-5 text-base font-extrabold text-slate-950">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{feature.copy}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-7 lg:grid-cols-2">
          <div><p className="text-xs font-bold uppercase tracking-widest text-lime-700">Simple by design</p><h2 className="mt-3 text-3xl font-extrabold tracking-tight">A clear path from enrolment to booking.</h2></div>
          <ol className="grid gap-5">
            {[
              ["01", "Set up roles", "Assign an application role after a person joins through Clerk."],
              ["02", "Manage memberships", "Create the member record and their active membership from the staff workspace."],
              ["03", "Keep classes moving", "Members see available spaces and can manage their own bookings."],
            ].map(([number, title, copy]) => (
              <li key={number} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-slate-200 pb-5 last:border-0">
                <span className="text-lg font-black text-lime-700">{number}</span><div><h3 className="font-extrabold">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{copy}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="bg-lime-300">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-14 sm:px-7 md:flex-row md:items-center md:justify-between">
          <div><h2 className="text-3xl font-black tracking-tight text-slate-950">Ready for a calmer gym day?</h2><p className="mt-2 text-sm leading-6 text-slate-800">Configure Clerk and Supabase, then use the built-in staff and member workflows.</p></div>
          <Link href="/about" className="inline-flex shrink-0 items-center justify-center gap-2 bg-slate-950 px-5 py-3.5 text-sm font-bold text-white hover:bg-slate-800">See the setup <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}
