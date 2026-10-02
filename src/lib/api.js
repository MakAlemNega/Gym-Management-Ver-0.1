import { NextResponse } from "next/server";
import { configurationError } from "@/lib/auth";

export function json(data, status = 200) {
  return NextResponse.json({ data }, { status });
}

export function failure(message, status = 400, details) {
  return NextResponse.json(
    { error: { message, ...(details ? { details } : {}) } },
    { status }
  );
}

export function handleRouteError(error) {
  if (error?.name === "ZodError") {
    return failure("Please correct the highlighted fields.", 400, error.flatten());
  }
  if (error?.status) return failure(error.message, error.status);
  if (error?.code === "P2002") return failure("That record already exists.", 409);
  return failure("The request could not be completed.", 500);
}

export function requireConfiguration() {
  const message = configurationError();
  if (message) {
    const error = new Error(message);
    error.status = 503;
    throw error;
  }
}
