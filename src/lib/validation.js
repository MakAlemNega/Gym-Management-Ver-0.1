import { z } from "zod";

const dateString = z.string().date();

export const memberSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  clerkUserId: z.string().trim().min(3).max(100),
  role: z.enum(["ADMIN", "STAFF", "MEMBER"]).default("MEMBER"),
});

export const memberUpdateSchema = memberSchema
  .omit({ clerkUserId: true })
  .extend({ active: z.boolean().optional() });

export const membershipSchema = z
  .object({
    memberId: z.string().cuid(),
    membershipType: z.string().trim().min(2).max(80),
    startDate: dateString,
    endDate: dateString,
    status: z.enum(["ACTIVE", "EXPIRED", "CANCELLED"]).default("ACTIVE"),
  })
  .refine((data) => data.endDate >= data.startDate, {
    message: "End date must be on or after the start date.",
    path: ["endDate"],
  });

export const membershipUpdateSchema = z.object({
  membershipType: z.string().trim().min(2).max(80).optional(),
  startDate: dateString.optional(),
  endDate: dateString.optional(),
  status: z.enum(["ACTIVE", "EXPIRED", "CANCELLED"]).optional(),
});

export const classSchema = z
  .object({
    title: z.string().trim().min(2).max(120),
    description: z.string().trim().max(800).optional().or(z.literal("")),
    trainer: z.string().trim().min(2).max(100),
    date: dateString,
    startTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),
    endTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),
    capacity: z.coerce.number().int().min(1).max(500),
  })
  .refine((data) => data.endTime > data.startTime, {
    message: "End time must be after start time.",
    path: ["endTime"],
  });

export const classUpdateSchema = z.object({
  title: z.string().trim().min(2).max(120).optional(),
  description: z.string().trim().max(800).optional().or(z.literal("")),
  trainer: z.string().trim().min(2).max(100).optional(),
  date: dateString.optional(),
  startTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/).optional(),
  endTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/).optional(),
  capacity: z.coerce.number().int().min(1).max(500).optional(),
});
export const bookingSchema = z.object({ classId: z.string().cuid() });
