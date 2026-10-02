import { json, handleRouteError, requireConfiguration } from "@/lib/api";
import { requireStaffProfile } from "@/lib/auth";
import { listMembers } from "@/lib/data/members";
import { prisma } from "@/lib/db";
import { memberSchema } from "@/lib/validation";

export async function GET(request) {
  try {
    requireConfiguration();
    await requireStaffProfile();
    const query = new URL(request.url).searchParams.get("query") || "";
    return json(await listMembers(query));
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST(request) {
  try {
    requireConfiguration();
    await requireStaffProfile();
    const data = memberSchema.parse(await request.json());
    return json(await prisma.profile.create({ data: { ...data, phone: data.phone || null } }), 201);
  } catch (error) {
    return handleRouteError(error);
  }
}
