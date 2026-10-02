import Link from "next/link";

export default function NotFound() {
  return <div className="mx-auto max-w-2xl px-5 py-24 text-center"><p className="text-xs font-bold uppercase tracking-widest text-lime-700">Not found</p><h1 className="mt-3 text-4xl font-black">That page is not available.</h1><p className="mt-4 text-slate-600">It may have moved, or you may not have access to it.</p><Link href="/" className="mt-7 inline-flex bg-slate-950 px-5 py-3 text-sm font-bold text-white">Back home</Link></div>;
}
