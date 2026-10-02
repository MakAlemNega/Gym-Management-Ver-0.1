"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import AppMark from "./ui/AppMark";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/classes", label: "Classes" },
];
const clerkEnabled = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

export default function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-30 border-b border-slate-800 bg-slate-950">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-7">
        <AppMark />
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-semibold text-slate-300 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-300">
              {link.label}
            </Link>
          ))}
          {clerkEnabled ? <><SignedOut><Link href="/sign-in" className="text-sm font-semibold text-slate-200 hover:text-white">Sign in</Link><Link href="/sign-up" className="bg-lime-300 px-4 py-2 text-sm font-extrabold text-slate-950 transition hover:bg-lime-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-300">Get started</Link></SignedOut><SignedIn><Link href="/dashboard" className="text-sm font-semibold text-slate-200 hover:text-white">Dashboard</Link><UserButton /></SignedIn></> : <><Link href="/sign-in" className="text-sm font-semibold text-slate-200 hover:text-white">Sign in</Link><Link href="/sign-up" className="bg-lime-300 px-4 py-2 text-sm font-extrabold text-slate-950 transition hover:bg-lime-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-300">Get started</Link></>}
        </nav>
        <button type="button" className="grid h-10 w-10 place-items-center text-white md:hidden" aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-slate-800 bg-slate-950 px-5 py-4 md:hidden" aria-label="Mobile navigation">
          <div className="mx-auto grid max-w-7xl gap-1">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="px-3 py-3 text-sm font-semibold text-slate-200 hover:bg-slate-900" onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
            <Link href="/sign-in" className="px-3 py-3 text-sm font-semibold text-slate-200" onClick={() => setOpen(false)}>Sign in</Link>
            <Link href="/sign-up" className="mt-2 bg-lime-300 px-3 py-3 text-center text-sm font-extrabold text-slate-950" onClick={() => setOpen(false)}>Get started</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
