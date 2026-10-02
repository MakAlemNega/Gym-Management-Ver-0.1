"use client";

import Link from "next/link";
import { Search, UserPlus } from "lucide-react";
import { useMemo, useState } from "react";
import Badge from "@/app/components/ui/Badge";
import EmptyState from "@/app/components/ui/EmptyState";

const inputClass = "mt-1 w-full border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-950 focus:border-lime-500 focus:outline-none";

function membershipTone(membership) {
  if (!membership || membership.status !== "ACTIVE" || new Date(membership.endDate) < new Date()) return "danger";
  return "active";
}

export default function MemberDirectory({ initialMembers }) {
  const [members, setMembers] = useState(initialMembers);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const filtered = useMemo(() => members.filter((member) => [member.name, member.email].some((value) => value.toLowerCase().includes(query.toLowerCase()))), [members, query]);

  async function addMember(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    setMessage("");
    const response = await fetch("/api/members", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const result = await response.json();
    if (!response.ok) {
      setMessage(result.error?.message || "Could not add the member.");
      return;
    }
    setMembers([result.data, ...members]);
    setOpen(false);
    event.currentTarget.reset();
  }

  return (
    <>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative block max-w-md grow">
          <span className="sr-only">Search members</span>
          <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" aria-hidden="true" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name or email" className="w-full border border-slate-300 bg-white py-2.5 pl-10 pr-3 text-sm focus:border-lime-500 focus:outline-none" />
        </label>
        <button type="button" onClick={() => { setOpen(true); setMessage(""); }} className="inline-flex items-center justify-center gap-2 bg-slate-950 px-4 py-2.5 text-sm font-bold text-white hover:bg-slate-800">
          <UserPlus className="h-4 w-4" aria-hidden="true" /> Add member
        </button>
      </div>
      <div className="mt-6 overflow-x-auto border border-slate-200 bg-white">
        {filtered.length === 0 ? <EmptyState title="No matching members" description="Try a broader search or add the first member." /> : (
          <table className="min-w-[720px] w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500">
              <tr><th className="px-5 py-4">Member</th><th className="px-5 py-4">Account</th><th className="px-5 py-4">Membership</th><th className="px-5 py-4">Bookings</th><th className="px-5 py-4"><span className="sr-only">View</span></th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((member) => {
                const membership = member.memberships?.[0];
                return <tr key={member.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4"><p className="font-bold text-slate-950">{member.name}</p><p className="mt-1 text-xs text-slate-500">{member.email}</p></td>
                  <td className="px-5 py-4"><Badge tone={member.active ? "active" : "danger"}>{member.active ? "Active" : "Inactive"}</Badge></td>
                  <td className="px-5 py-4">{membership ? <Badge tone={membershipTone(membership)}>{membership.status}</Badge> : <span className="text-slate-500">None</span>}</td>
                  <td className="px-5 py-4 text-slate-600">{member._count?.bookings || 0}</td>
                  <td className="px-5 py-4 text-right"><Link href={"/members/" + member.id} className="font-bold text-lime-700 hover:text-lime-800">View</Link></td>
                </tr>;
              })}
            </tbody>
          </table>
        )}
      </div>
      {open && <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 p-4" role="dialog" aria-modal="true" aria-labelledby="add-member-title">
        <form onSubmit={addMember} className="w-full max-w-xl bg-white p-6 shadow-xl">
          <div className="flex items-start justify-between gap-5"><div><h2 id="add-member-title" className="text-xl font-extrabold">Add member</h2><p className="mt-1 text-sm text-slate-600">Create the application profile after the person has a Clerk user ID.</p></div><button type="button" onClick={() => setOpen(false)} className="text-sm font-bold text-slate-500 hover:text-slate-950">Close</button></div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-bold">Full name<input required name="name" className={inputClass} /></label>
            <label className="text-sm font-bold">Email<input required type="email" name="email" className={inputClass} /></label>
            <label className="text-sm font-bold">Phone<input name="phone" className={inputClass} /></label>
            <label className="text-sm font-bold">Role<select name="role" defaultValue="MEMBER" className={inputClass}><option value="MEMBER">Member</option><option value="STAFF">Staff</option><option value="ADMIN">Admin</option></select></label>
            <label className="text-sm font-bold sm:col-span-2">Clerk user ID<input required name="clerkUserId" className={inputClass} /></label>
          </div>
          {message && <p className="mt-4 text-sm font-semibold text-rose-700" role="alert">{message}</p>}
          <div className="mt-6 flex justify-end gap-3"><button type="button" onClick={() => setOpen(false)} className="px-4 py-2.5 text-sm font-bold text-slate-600">Cancel</button><button className="bg-lime-300 px-4 py-2.5 text-sm font-extrabold text-slate-950">Save member</button></div>
        </form>
      </div>}
    </>
  );
}
