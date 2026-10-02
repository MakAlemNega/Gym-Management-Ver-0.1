import { failure, json, handleRouteError, requireConfiguration } from "@/lib/api";
import { isStaff, requireAuthenticatedProfile, requireStaffProfile } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { membershipSchema, membershipUpdateSchema } from "@/lib/validation";

export async function GET(request) {
  try {
    requireConfiguration();
    const viewer = await requireAuthenticatedProfile();
    const memberId = new URL(request.url).searchParams.get("memberId");
    if (memberId && !isStaff(viewer) && memberId !== viewer.id) return failure("You cannot view this membership.", 403);
    return json(await prisma.membership.findMany({
      where: { memberId: memberId || (isStaff(viewer) ? undefined : viewer.id) },
      orderBy: { endDate: "desc" },
    }));
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST(request) {
  try {
    requireConfiguration();
    await requireStaffProfile();
    const data = membershipSchema.parse(await request.json());
    if (data.status === "ACTIVE") {
      await prisma.membership.updateMany({
        where: { memberId: data.memberId, status: "ACTIVE" },
        data: { status: "EXPIRED" },
      });
    }
    return json(await prisma.membership.create({ data: { ...data, startDate: new Date(data.startDate), endDate: new Date(data.endDate) } }), 201);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function PATCH(request) {
  try {
    requireConfiguration();
    await requireStaffProfile();
    const body = await request.json();
    if (!body.id) return failure("Membership id is required.", 400);
    const data = membershipUpdateSchema.parse(body);
    return json(await prisma.membership.update({
      where: { id: body.id },
      data: {
        ...data,
        ...(data.startDate ? { startDate: new Date(data.startDate) } : {}),
        ...(data.endDate ? { endDate: new Date(data.endDate) } : {}),
      },
    }));
  } catch (error) {
    return handleRouteError(error);
  }
}
