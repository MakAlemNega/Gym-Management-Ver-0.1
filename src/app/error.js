"use client";

export default function GlobalError({ reset }) {
  return <div className="mx-auto max-w-2xl px-5 py-24 text-center"><p className="text-xs font-bold uppercase tracking-widest text-rose-700">Something went wrong</p><h1 className="mt-3 text-3xl font-black">We could not load this part of the application.</h1><p className="mt-4 text-slate-600">Try again. If the issue continues, check the service configuration and server logs.</p><button type="button" onClick={() => reset()} className="mt-7 bg-slate-950 px-5 py-3 text-sm font-bold text-white">Try again</button></div>;
}
