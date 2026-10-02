"use client";

import { ClerkProvider } from "@clerk/nextjs";

const clerkEnabled = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

export default function Providers({ children }) {
  if (!clerkEnabled) return children;
  return <ClerkProvider>{children}</ClerkProvider>;
}
