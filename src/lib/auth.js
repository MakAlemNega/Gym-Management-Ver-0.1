import { auth } from "@clerk/nextjs/server";
import { databaseConfigured, prisma } from "@/lib/db";

export const clerkConfigured = Boolean(
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && process.env.CLERK_SECRET_KEY
);

export function isStaff(profile) {
  return profile?.role === "ADMIN" || profile?.role === "STAFF";
}

export async function getCurrentProfile() {
  if (!clerkConfigured || !databaseConfigured) {
    return null;
  }

  const { userId } = await auth();
  if (!userId) return null;

  return prisma.profile.findUnique({
    where: { clerkUserId: userId },
    include: {
      memberships: {
        where: { status: "ACTIVE", endDate: { gte: new Date() } },
        orderBy: { endDate: "desc" },
        take: 1,
      },
    },
  });
}

export async function requireAuthenticatedProfile() {
  const profile = await getCurrentProfile();
  if (!profile) {
    const error = new Error("Authentication is required.");
    error.status = 401;
    throw error;
  }
  if (!profile.active) {
    const error = new Error("This member account is inactive.");
    error.status = 403;
    throw error;
  }
  return profile;
}

export async function requireStaffProfile() {
  const profile = await requireAuthenticatedProfile();
  if (!isStaff(profile)) {
    const error = new Error("Staff access is required.");
    error.status = 403;
    throw error;
  }
  return profile;
}

export function configurationError() {
  if (!clerkConfigured) return "Clerk is not configured.";
  if (!databaseConfigured) return "The database is not configured.";
  return null;
}
