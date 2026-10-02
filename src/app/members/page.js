import Link from "next/link";
import MemberDirectory from "@/app/components/members/MemberDirectory";
import PageHeader from "@/app/components/ui/PageHeader";
import EmptyState from "@/app/components/ui/EmptyState";
import { clerkConfigured, getCurrentProfile, isStaff } from "@/lib/auth";
import { databaseConfigured } from "@/lib/db";
import { listMembers } from "@/lib/data/members";

export const dynamic = "force-dynamic";
export const metadata = { title: "Members" };

export default async function MembersPage() {
  if (!clerkConfigured || !databaseConfigured) {
    return <div className="mx-auto max-w-7xl px-5 py-14 sm:px-7"><PageHeader eyebrow="Setup needed" title="Members need a secure data connection" description="Configure Clerk and Supabase before opening the member directory." action={<Link href="/about" className="bg-slate-950 px-4 py-2.5 text-sm font-bold text-white">View setup</Link>} /></div>;
  }
  const profile = await getCurrentProfile();
  if (!isStaff(profile)) {
    return <div className="mx-auto max-w-7xl px-5 py-14 sm:px-7"><EmptyState title="Staff access required" description="Member profiles are private and only available to staff." action={<Link href="/dashboard" className="bg-slate-950 px-4 py-2.5 text-sm font-bold text-white">Go to dashboard</Link>} /></div>;
  }
  const members = await listMembers();
  return <div className="mx-auto max-w-7xl px-5 py-14 sm:px-7"><PageHeader eyebrow="Member management" title="Members" description="Search profiles, review membership status, and add members after they have joined through Clerk." /><div className="mt-8"><MemberDirectory initialMembers={members} /></div></div>;
}
