import { prisma } from "@/lib/db";

export async function listUpcomingClasses() {
  return prisma.gymClass.findMany({
    where: { date: { gte: new Date() } },
    include: {
      _count: { select: { bookings: { where: { status: "BOOKED" } } } },
    },
    orderBy: [{ date: "asc" }, { startTime: "asc" }],
  });
}

export async function getClassById(id) {
  return prisma.gymClass.findUnique({
    where: { id },
    include: {
      bookings: {
        where: { status: "BOOKED" },
        include: { member: { select: { id: true, name: true, email: true } } },
      },
    },
  });
}
