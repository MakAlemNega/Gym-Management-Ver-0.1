import Link from "next/link";
import ClassSchedule from "@/app/components/classes/ClassSchedule";
import PageHeader from "@/app/components/ui/PageHeader";
import { clerkConfigured, getCurrentProfile, isStaff } from "@/lib/auth";
import { databaseConfigured } from "@/lib/db";
import { listUpcomingClasses } from "@/lib/data/classes";

export const dynamic = "force-dynamic";
export const metadata = { title: "Classes" };

export default async function ClassesPage() {
  const configured = clerkConfigured && databaseConfigured;
  const [classes, profile] = configured ? await Promise.all([listUpcomingClasses(), getCurrentProfile()]) : [[], null];
  const staff = isStaff(profile);
  return (
    <div className="mx-auto max-w-7xl px-5 py-14 sm:px-7">
      <PageHeader
        eyebrow={staff ? "Staff schedule" : "Class schedule"}
        title="Upcoming classes"
        description={configured ? "View availability and book your place with an active membership." : "Connect the database to publish the live class schedule."}
        action={!profile && <Link href="/sign-in" className="bg-slate-950 px-4 py-2.5 text-sm font-bold text-white">Sign in to book</Link>}
      />
      <div className="mt-8">
        <ClassSchedule initialClasses={classes} canManage={staff} canBook={Boolean(profile && !staff)} />
      </div>
    </div>
  );
}
