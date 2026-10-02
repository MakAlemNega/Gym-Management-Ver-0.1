import { failure, json, handleRouteError, requireConfiguration } from "@/lib/api";
import { requireStaffProfile } from "@/lib/auth";
import { listUpcomingClasses } from "@/lib/data/classes";
import { prisma } from "@/lib/db";
import { classSchema, classUpdateSchema } from "@/lib/validation";

export async function GET() {
  try {
    requireConfiguration();
    return json(await listUpcomingClasses());
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST(request) {
  try {
    requireConfiguration();
    await requireStaffProfile();
    const data = classSchema.parse(await request.json());
    return json(await prisma.gymClass.create({ data: { ...data, description: data.description || null, date: new Date(data.date) } }), 201);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function PATCH(request) {
  try {
    requireConfiguration();
    await requireStaffProfile();
    const body = await request.json();
    if (!body.id) return failure("Class id is required.", 400);
    const data = classUpdateSchema.parse(body);
    return json(await prisma.gymClass.update({
      where: { id: body.id },
      data: { ...data, ...(data.date ? { date: new Date(data.date) } : {}) },
    }));
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function DELETE(request) {
  try {
    requireConfiguration();
    await requireStaffProfile();
    const id = new URL(request.url).searchParams.get("id");
    if (!id) return failure("Class id is required.", 400);
    return json(await prisma.gymClass.update({ where: { id }, data: { cancelledAt: new Date() } }));
  } catch (error) {
    return handleRouteError(error);
  }
}
