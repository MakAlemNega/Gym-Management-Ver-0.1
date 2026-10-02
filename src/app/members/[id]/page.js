import Link from "next/link";
import { notFound } from "next/navigation";
import Badge from "@/app/components/ui/Badge";
import EmptyState from "@/app/components/ui/EmptyState";
import MemberProfileActions from "@/app/components/members/MemberProfileActions";
import PageHeader from "@/app/components/ui/PageHeader";
import { clerkConfigured, getCurrentProfile, isStaff } from "@/lib/auth";
import { databaseConfigured } from "@/lib/db";
import { getMemberById } from "@/lib/data/members";

export const dynamic = "force-dynamic";

const formatDate = (value) => new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(value));

export default async function MemberDetailPage({ params }) {
  if (!clerkConfigured || !databaseConfigured) return <div className="mx-auto max-w-7xl px-5 py-14 sm:px-7"><EmptyState title="Setup needed" description="Configure the identity provider and database before loading a private profile." /></div>;
  const { id } = await params;
  const profile = await getCurrentProfile();
  if (!profile) return <div className="mx-auto max-w-7xl px-5 py-14 sm:px-7"><EmptyState title="Sign in to continue" description="Profiles are protected." action={<Link href="/sign-in" className="bg-slate-950 px-4 py-2.5 text-sm font-bold text-white">Sign in</Link>} /></div>;
  if (!isStaff(profile) && profile.id !== id) notFound();
  const member = await getMemberById(id);
  if (!member) notFound();
  const staff = isStaff(profile);
  return <div className="mx-auto max-w-7xl px-5 py-14 sm:px-7"><PageHeader eyebrow={staff ? "Member profile" : "My profile"} title={member.name} description={member.email} action={staff && <Link href="/members" className="text-sm font-bold text-lime-700">Back to members</Link>} /><div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_.8fr]"><div className="grid gap-6"><section className="border border-slate-200 bg-white p-6"><h2 className="font-extrabold">Account information</h2><dl className="mt-5 grid gap-4 sm:grid-cols-2"><div><dt className="text-xs font-bold uppercase tracking-wider text-slate-500">Phone</dt><dd className="mt-1 text-sm font-semibold">{member.phone || "Not provided"}</dd></div><div><dt className="text-xs font-bold uppercase tracking-wider text-slate-500">Account</dt><dd className="mt-1"><Badge tone={member.active ? "active" : "danger"}>{member.active ? "Active" : "Inactive"}</Badge></dd></div></dl></section><section className="border border-slate-200 bg-white p-6"><h2 className="font-extrabold">Membership history</h2>{member.memberships.length ? <div className="mt-5 divide-y divide-slate-100">{member.memberships.map((membership) => <div key={membership.id} className="flex items-center justify-between gap-3 py-4 first:pt-0"><div><p className="font-bold">{membership.membershipType}</p><p className="mt-1 text-sm text-slate-600">{formatDate(membership.startDate)} - {formatDate(membership.endDate)}</p></div><Badge tone={membership.status === "ACTIVE" ? "active" : membership.status === "EXPIRED" ? "warning" : "danger"}>{membership.status}</Badge></div>)}</div> : <p className="mt-4 text-sm text-slate-600">No membership records yet.</p>}</section><section className="border border-slate-200 bg-white p-6"><h2 className="font-extrabold">Bookings</h2>{member.bookings.length ? <div className="mt-5 divide-y divide-slate-100">{member.bookings.map((booking) => <div key={booking.id} className="py-4 first:pt-0"><p className="font-bold">{booking.gymClass.title}</p><p className="mt-1 text-sm text-slate-600">{formatDate(booking.gymClass.date)} at {booking.gymClass.startTime} - {booking.status}</p></div>)}</div> : <p className="mt-4 text-sm text-slate-600">No bookings yet.</p>}</section></div>{staff && <MemberProfileActions member={member} />}</div></div>;
}
