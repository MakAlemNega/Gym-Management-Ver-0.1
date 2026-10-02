import { failure, json, handleRouteError, requireConfiguration } from "@/lib/api";
import { isStaff, requireAuthenticatedProfile } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { bookingSchema } from "@/lib/validation";

export async function GET(request) {
  try {
    requireConfiguration();
    const viewer = await requireAuthenticatedProfile();
    const classId = new URL(request.url).searchParams.get("classId");
    if (classId && isStaff(viewer)) {
      return json(await prisma.booking.findMany({
        where: { classId },
        include: { member: { select: { id: true, name: true, email: true } } },
      }));
    }
    return json(await prisma.booking.findMany({
      where: { memberId: viewer.id },
      include: { gymClass: true },
      orderBy: { createdAt: "desc" },
    }));
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST(request) {
  try {
    requireConfiguration();
    const viewer = await requireAuthenticatedProfile();
    const data = bookingSchema.parse(await request.json());
    const activeMembership = await prisma.membership.findFirst({
      where: { memberId: viewer.id, status: "ACTIVE", endDate: { gte: new Date() } },
    });
    if (!activeMembership) return failure("An active membership is required to book a class.", 403);

    const booking = await prisma.$transaction(async (tx) => {
      const gymClass = await tx.gymClass.findUnique({
        where: { id: data.classId },
        include: { _count: { select: { bookings: { where: { status: "BOOKED" } } } } },
      });
      if (!gymClass) {
        const error = new Error("Class not found.");
        error.status = 404;
        throw error;
      }
      if (gymClass.cancelledAt) {
        const error = new Error("This class has been cancelled.");
        error.status = 409;
        throw error;
      }
      if (gymClass._count.bookings >= gymClass.capacity) {
        const error = new Error("This class is full.");
        error.status = 409;
        throw error;
      }
      return tx.booking.create({ data: { memberId: viewer.id, classId: data.classId } });
    }, { isolationLevel: "Serializable" });
    return json(booking, 201);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function DELETE(request) {
  try {
    requireConfiguration();
    const viewer = await requireAuthenticatedProfile();
    const id = new URL(request.url).searchParams.get("id");
    if (!id) return failure("Booking id is required.", 400);
    const booking = await prisma.booking.findUnique({ where: { id } });
    if (!booking) return failure("Booking not found.", 404);
    if (!isStaff(viewer) && booking.memberId !== viewer.id) return failure("You cannot cancel this booking.", 403);
    return json(await prisma.booking.update({ where: { id }, data: { status: "CANCELLED" } }));
  } catch (error) {
    return handleRouteError(error);
  }
}
