import { prisma } from "@/lib/db";

export async function listMembers(query = "") {
  return prisma.profile.findMany({
    where: query
      ? {
          OR: [
            { name: { contains: query, mode: "insensitive" } },
            { email: { contains: query, mode: "insensitive" } },
          ],
        }
      : undefined,
    include: {
      memberships: { orderBy: { endDate: "desc" }, take: 1 },
      _count: { select: { bookings: true } },
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function getMemberById(id) {
  return prisma.profile.findUnique({
    where: { id },
    include: {
      memberships: { orderBy: { endDate: "desc" } },
      bookings: {
        include: { gymClass: true },
        orderBy: { createdAt: "desc" },
      },
    },
  });
}
