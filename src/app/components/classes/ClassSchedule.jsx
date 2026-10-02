"use client";

import { CalendarPlus, Clock3, UsersRound } from "lucide-react";
import { useState } from "react";
import Badge from "@/app/components/ui/Badge";
import EmptyState from "@/app/components/ui/EmptyState";

const inputClass = "mt-1 w-full border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-950 focus:border-lime-500 focus:outline-none";
const formatDate = (value) => new Intl.DateTimeFormat("en", { weekday: "short", month: "short", day: "numeric" }).format(new Date(value));

export default function ClassSchedule({ initialClasses, canManage = false, canBook = false }) {
  const [classes, setClasses] = useState(initialClasses);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  async function createClass(event) {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(event.currentTarget).entries());
    setMessage("");
    const response = await fetch("/api/classes", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const result = await response.json();
    if (!response.ok) return setMessage(result.error?.message || "Could not create the class.");
    setClasses([...classes, { ...result.data, _count: { bookings: 0 } }]);
    setOpen(false);
    event.currentTarget.reset();
  }

  async function bookClass(classId) {
    const response = await fetch("/api/bookings", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ classId }) });
    const result = await response.json();
    setMessage(response.ok ? "Your class booking is confirmed." : result.error?.message || "Could not book this class.");
  }

  async function cancelClass(classId) {
    if (!window.confirm("Cancel this class? Existing bookings will stay visible to staff.")) return;
    const response = await fetch("/api/classes?id=" + classId, { method: "DELETE" });
    const result = await response.json();
    if (!response.ok) return setMessage(result.error?.message || "Could not cancel the class.");
    setClasses(classes.map((item) => item.id === classId ? result.data : item));
  }

  return (
    <>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-600">Spaces update as members book. Cancelled classes cannot receive new bookings.</p>
        {canManage && <button type="button" onClick={() => { setOpen(true); setMessage(""); }} className="inline-flex items-center justify-center gap-2 bg-slate-950 px-4 py-2.5 text-sm font-bold text-white hover:bg-slate-800"><CalendarPlus className="h-4 w-4" aria-hidden="true" />Create class</button>}
      </div>
      {message && <p className="mt-4 border-l-4 border-lime-400 bg-lime-50 px-4 py-3 text-sm font-semibold text-slate-800" role="status">{message}</p>}
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {classes.length === 0 ? <div className="md:col-span-2 xl:col-span-3"><EmptyState title="No upcoming classes" description={canManage ? "Create a class to begin building the schedule." : "Check back when the schedule has been published."} /></div> : classes.map((gymClass) => {
          const booked = gymClass._count?.bookings || 0;
          const remaining = gymClass.capacity - booked;
          const cancelled = Boolean(gymClass.cancelledAt);
          const state = cancelled ? ["Cancelled", "danger"] : remaining <= 0 ? ["Full", "danger"] : remaining <= 3 ? ["Almost full", "warning"] : ["Available", "active"];
          return <article key={gymClass.id} className="border border-slate-200 bg-white p-5">
            <div className="flex items-start justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-widest text-lime-700">{formatDate(gymClass.date)}</p><h2 className="mt-2 text-lg font-extrabold">{gymClass.title}</h2></div><Badge tone={state[1]}>{state[0]}</Badge></div>
            {gymClass.description && <p className="mt-3 text-sm leading-6 text-slate-600">{gymClass.description}</p>}
            <div className="mt-5 grid gap-2 border-y border-slate-100 py-4 text-sm text-slate-600"><p className="flex items-center gap-2"><Clock3 className="h-4 w-4 text-slate-400" aria-hidden="true" />{gymClass.startTime} - {gymClass.endTime}</p><p className="flex items-center gap-2"><UsersRound className="h-4 w-4 text-slate-400" aria-hidden="true" />{booked} booked, {Math.max(0, remaining)} spaces</p><p>Trainer: <span className="font-semibold text-slate-800">{gymClass.trainer}</span></p></div>
            <div className="mt-5 flex gap-3">
              {canBook && !cancelled && remaining > 0 && <button type="button" onClick={() => bookClass(gymClass.id)} className="grow bg-lime-300 px-4 py-2.5 text-sm font-extrabold text-slate-950 hover:bg-lime-200">Book class</button>}
              {canManage && <button type="button" onClick={() => cancelClass(gymClass.id)} disabled={cancelled} className="grow border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-700 disabled:cursor-not-allowed disabled:opacity-50">Cancel class</button>}
            </div>
          </article>;
        })}
      </div>
      {open && <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 p-4" role="dialog" aria-modal="true" aria-labelledby="create-class-title">
        <form onSubmit={createClass} className="w-full max-w-xl bg-white p-6 shadow-xl">
          <div className="flex items-start justify-between gap-5"><div><h2 id="create-class-title" className="text-xl font-extrabold">Create class</h2><p className="mt-1 text-sm text-slate-600">Capacity is enforced by the API and database migration.</p></div><button type="button" onClick={() => setOpen(false)} className="text-sm font-bold text-slate-500">Close</button></div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-bold">Class title<input required name="title" className={inputClass} /></label>
            <label className="text-sm font-bold">Trainer<input required name="trainer" className={inputClass} /></label>
            <label className="text-sm font-bold">Date<input required type="date" name="date" className={inputClass} /></label>
            <label className="text-sm font-bold">Capacity<input required type="number" min="1" name="capacity" className={inputClass} /></label>
            <label className="text-sm font-bold">Start time<input required type="time" name="startTime" className={inputClass} /></label>
            <label className="text-sm font-bold">End time<input required type="time" name="endTime" className={inputClass} /></label>
            <label className="text-sm font-bold sm:col-span-2">Description<textarea name="description" rows="3" className={inputClass} /></label>
          </div>
          {message && <p className="mt-4 text-sm font-semibold text-rose-700" role="alert">{message}</p>}
          <div className="mt-6 flex justify-end gap-3"><button type="button" onClick={() => setOpen(false)} className="px-4 py-2.5 text-sm font-bold text-slate-600">Cancel</button><button className="bg-lime-300 px-4 py-2.5 text-sm font-extrabold text-slate-950">Create class</button></div>
        </form>
      </div>}
    </>
  );
}
