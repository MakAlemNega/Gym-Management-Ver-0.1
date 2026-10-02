import Link from "next/link";
import { CheckCircle2, Database, KeyRound, ShieldCheck } from "lucide-react";

export const metadata = { title: "About" };

export default function AboutPage() {
  const foundations = [
    { icon: KeyRound, title: "Identity with Clerk", text: "Authentication is delegated to Clerk. Application roles are enforced server-side from the profile record, never from browser form data." },
    { icon: Database, title: "Supabase PostgreSQL", text: "Prisma keeps database access inside server modules and provides a portable schema plus migration." },
    { icon: ShieldCheck, title: "Rules that hold", text: "The data model blocks duplicate bookings and the APIs re-check role, ownership, membership, capacity, and cancellation state." },
  ];
  return (
    <div className="mx-auto max-w-7xl px-5 py-14 sm:px-7 lg:py-20">
      <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-widest text-lime-700">Built as a foundation</p><h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950">Gym management that leaves room to grow.</h1><p className="mt-5 text-lg leading-8 text-slate-600">This application starts with the everyday essentials: private member records, memberships, classes, and bookings. The structure keeps future payments, attendance, trainers, equipment, reports, and notifications within reach.</p></div>
      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {foundations.map((item) => <article key={item.title} className="border border-slate-200 bg-white p-7"><item.icon className="h-7 w-7 text-lime-700" aria-hidden="true" /><h2 className="mt-5 text-lg font-extrabold">{item.title}</h2><p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p></article>)}
      </div>
      <section className="mt-14 border-l-4 border-lime-400 bg-white p-7">
        <h2 className="text-xl font-extrabold">What needs configuring</h2>
        <ul className="mt-5 grid gap-3 text-sm leading-6 text-slate-700">
          {["Add Clerk publishable and secret keys.", "Point DATABASE_URL and DIRECT_URL to your Supabase PostgreSQL database.", "Run the Prisma migration and generate the database client.", "Create the first profile and assign it ADMIN in the database."].map((item) => <li key={item} className="flex gap-3"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime-700" aria-hidden="true" />{item}</li>)}
        </ul>
        <Link href="/sign-up" className="mt-7 inline-flex bg-slate-950 px-4 py-3 text-sm font-bold text-white hover:bg-slate-800">Create an account</Link>
      </section>
    </div>
  );
}
