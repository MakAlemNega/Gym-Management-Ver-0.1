"use client";

import Link from "next/link";
import { SignIn, SignUp } from "@clerk/nextjs";

const clerkEnabled = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

export default function AuthEntry({ mode }) {
  if (clerkEnabled) {
    return <div className="flex justify-center py-12">{mode === "sign-up" ? <SignUp /> : <SignIn />}</div>;
  }
  return (
    <div className="mx-auto max-w-xl px-5 py-20 text-center">
      <p className="text-xs font-bold uppercase tracking-widest text-lime-700">Configuration required</p>
      <h1 className="mt-3 text-3xl font-black">{mode === "sign-up" ? "Sign-up will be ready with Clerk." : "Sign-in will be ready with Clerk."}</h1>
      <p className="mt-4 leading-7 text-slate-600">Add the Clerk publishable and secret keys from .env.example to enable secure authentication. No placeholder credentials are stored in this application.</p>
      <Link href="/about" className="mt-7 inline-flex bg-slate-950 px-5 py-3 text-sm font-bold text-white">Review setup</Link>
    </div>
  );
}
