import Link from "next/link";
import { CalendarDays, CreditCard, UsersRound } from "lucide-react";
import PageHeader from "@/app/components/ui/PageHeader";
import EmptyState from "@/app/components/ui/EmptyState";
import { clerkConfigured, getCurrentProfile, isStaff } from "@/lib/auth";
import { databaseConfigured, prisma } from "@/lib/db";
import { listUpcomingClasses } from "@/lib/data/classes";

export const dynamic = "force-dynamic";
export const metadata = { title: "Dashboard" };

function SetupState() {
  return <div className="mx-auto max-w-7xl px-5 py-14 sm:px-7"><PageHeader eyebrow="Setup needed" title="Your workspace is almost ready" description="Add Clerk and Supabase variables, then run the database migration to unlock the operational dashboard." action={<Link href="/about" className="bg-slate-950 px-4 py-2.5 text-sm font-bold text-white">View setup</Link>} /></div>;
}

export default async function DashboardPage() {
  if (!clerkConfigured || !databaseConfigured) return <SetupState />;
  const profile = await getCurrentProfile();
  if (!profile) return <div className="mx-auto max-w-7xl px-5 py-14 sm:px-7"><EmptyState title="Sign in to continue" description="This workspace uses secure Clerk sessions." action={<Link href="/sign-in" className="bg-slate-950 px-4 py-2.5 text-sm font-bold text-white">Sign in</Link>} /></div>;
  if (!isStaff(profile)) {
    const upcoming = await prisma.booking.findMany({ where: { memberId: profile.id, status: "BOOKED", gymClass: { date: { gte: new Date() } } }, include: { gymClass: true }, orderBy: { createdAt: "desc" } });
    return <div className="mx-auto max-w-7xl px-5 py-14 sm:px-7"><PageHeader eyebrow="Member area" title={"Welcome, " + profile.name} description="Keep an eye on your membership and upcoming classes." action={<Link href="/classes" className="bg-slate-950 px-4 py-2.5 text-sm font-bold text-white">Browse classes</Link>} /><div className="mt-8 grid gap-4 md:grid-cols-2"><div className="border border-slate-200 bg-white p-6"><CreditCard className="h-6 w-6 text-lime-700" aria-hidden="true" /><p className="mt-5 text-sm text-slate-500">Membership</p><p className="mt-1 text-xl font-extrabold">{profile.memberships[0]?.membershipType || "No active membership"}</p></div><div className="border border-slate-200 bg-white p-6"><CalendarDays className="h-6 w-6 text-lime-700" aria-hidden="true" /><p className="mt-5 text-sm text-slate-500">Upcoming bookings</p><p className="mt-1 text-xl font-extrabold">{upcoming.length}</p></div></div><div className="mt-8">{upcoming.length ? <div className="border border-slate-200 bg-white">{upcoming.map((booking) => <div key={booking.id} className="border-b border-slate-100 p-5 last:border-0"><p className="font-bold">{booking.gymClass.title}</p><p className="mt-1 text-sm text-slate-600">{new Date(booking.gymClass.date).toLocaleDateString()} at {booking.gymClass.startTime}</p></div>)}</div> : <EmptyState title="No bookings yet" description="Available classes will appear in the schedule." action={<Link href="/classes" className="bg-slate-950 px-4 py-2.5 text-sm font-bold text-white">View classes</Link>} />}</div></div>;
  }
  const [memberCount, activeMemberships, classes] = await Promise.all([
    prisma.profile.count({ where: { active: true } }),
    prisma.membership.count({ where: { status: "ACTIVE", endDate: { gte: new Date() } } }),
    listUpcomingClasses(),
  ]);
  const classesToday = classes.filter((item) => new Date(item.date).toDateString() === new Date().toDateString()).length;
  return <div className="mx-auto max-w-7xl px-5 py-14 sm:px-7"><PageHeader eyebrow="Staff workspace" title="Operations dashboard" description="A current, non-fabricated view of the records in your gym database." action={<Link href="/members" className="bg-slate-950 px-4 py-2.5 text-sm font-bold text-white">Manage members</Link>} /><div className="mt-8 grid gap-4 md:grid-cols-3">{[[UsersRound, "Active members", memberCount], [CreditCard, "Active memberships", activeMemberships], [CalendarDays, "Classes today", classesToday]].map(([Icon, label, value]) => <div key={label} className="border border-slate-200 bg-white p-6"><Icon className="h-6 w-6 text-lime-700" aria-hidden="true" /><p className="mt-6 text-sm font-semibold text-slate-500">{label}</p><p className="mt-1 text-3xl font-black">{value}</p></div>)}</div><section className="mt-8"><h2 className="text-lg font-extrabold">Upcoming classes</h2>{classes.length ? <div className="mt-4 divide-y divide-slate-100 border border-slate-200 bg-white">{classes.slice(0, 5).map((item) => <div key={item.id} className="flex items-center justify-between gap-4 p-5"><div><p className="font-bold">{item.title}</p><p className="mt-1 text-sm text-slate-600">{new Date(item.date).toLocaleDateString()} at {item.startTime}</p></div><p className="text-sm font-bold text-slate-700">{item._count.bookings}/{item.capacity}</p></div>)}</div> : <div className="mt-4"><EmptyState title="No upcoming classes" description="Create the first class to populate the schedule." action={<Link href="/classes" className="bg-slate-950 px-4 py-2.5 text-sm font-bold text-white">Manage classes</Link>} /></div>}</section></div>;
}
