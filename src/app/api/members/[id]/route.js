import { failure, json, handleRouteError, requireConfiguration } from "@/lib/api";
import { requireAuthenticatedProfile, requireStaffProfile, isStaff } from "@/lib/auth";
import { getMemberById } from "@/lib/data/members";
import { prisma } from "@/lib/db";
import { memberUpdateSchema } from "@/lib/validation";

export async function GET(_request, { params }) {
  try {
    requireConfiguration();
    const { id } = await params;
    const viewer = await requireAuthenticatedProfile();
    if (!isStaff(viewer) && viewer.id !== id) return failure("You cannot view this member.", 403);
    const member = await getMemberById(id);
    if (!member) return failure("Member not found.", 404);
    return json(member);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function PATCH(request, { params }) {
  try {
    requireConfiguration();
    await requireStaffProfile();
    const { id } = await params;
    const data = memberUpdateSchema.parse(await request.json());
    const member = await prisma.profile.update({
      where: { id },
      data: { ...data, phone: data.phone || null },
    });
    return json(member);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function DELETE(_request, { params }) {
  try {
    requireConfiguration();
    await requireStaffProfile();
    const { id } = await params;
    const member = await prisma.profile.update({ where: { id }, data: { active: false } });
    return json(member);
  } catch (error) {
    return handleRouteError(error);
  }
}
