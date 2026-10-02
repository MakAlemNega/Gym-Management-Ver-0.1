"use client";

import { useState } from "react";

const inputClass = "mt-1 w-full border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-950 focus:border-lime-500 focus:outline-none";

export default function MemberProfileActions({ member }) {
  const [active, setActive] = useState(member.active);
  const [message, setMessage] = useState("");
  const [adding, setAdding] = useState(false);

  async function deactivate() {
    if (!window.confirm("Deactivate this member? They will no longer be able to use the member area.")) return;
    const response = await fetch("/api/members/" + member.id, { method: "DELETE" });
    const result = await response.json();
    if (!response.ok) return setMessage(result.error?.message || "Could not deactivate this member.");
    setActive(false);
    setMessage("Member deactivated.");
  }

  async function addMembership(event) {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(event.currentTarget).entries());
    payload.memberId = member.id;
    const response = await fetch("/api/memberships", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const result = await response.json();
    if (!response.ok) return setMessage(result.error?.message || "Could not create the membership.");
    setAdding(false);
    setMessage("Membership created. Refresh this page to view it in the history.");
  }

  return (
    <section className="border border-slate-200 bg-white p-5">
      <h2 className="font-extrabold">Staff actions</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">Changes are authorized by the server; this interface never supplies a role or identity for the current operator.</p>
      {message && <p className="mt-4 text-sm font-semibold text-slate-700" role="status">{message}</p>}
      <div className="mt-5 flex flex-wrap gap-3">
        {active && <button type="button" onClick={deactivate} className="border border-rose-300 px-4 py-2.5 text-sm font-bold text-rose-700 hover:bg-rose-50">Deactivate member</button>}
        <button type="button" onClick={() => setAdding(!adding)} className="bg-slate-950 px-4 py-2.5 text-sm font-bold text-white">Create membership</button>
      </div>
      {adding && <form onSubmit={addMembership} className="mt-5 grid gap-4 border-t border-slate-200 pt-5 sm:grid-cols-2">
        <label className="text-sm font-bold">Plan<input required name="membershipType" placeholder="Monthly" className={inputClass} /></label>
        <label className="text-sm font-bold">Status<select name="status" defaultValue="ACTIVE" className={inputClass}><option value="ACTIVE">Active</option><option value="EXPIRED">Expired</option><option value="CANCELLED">Cancelled</option></select></label>
        <label className="text-sm font-bold">Start date<input required type="date" name="startDate" className={inputClass} /></label>
        <label className="text-sm font-bold">End date<input required type="date" name="endDate" className={inputClass} /></label>
        <button className="bg-lime-300 px-4 py-2.5 text-sm font-extrabold text-slate-950 sm:col-span-2">Save membership</button>
      </form>}
    </section>
  );
}
