CREATE TYPE "Role" AS ENUM ('ADMIN', 'STAFF', 'MEMBER');
CREATE TYPE "MembershipStatus" AS ENUM ('ACTIVE', 'EXPIRED', 'CANCELLED');
CREATE TYPE "BookingStatus" AS ENUM ('BOOKED', 'CANCELLED');

CREATE TABLE "Profile" (
  "id" TEXT NOT NULL,
  "clerkUserId" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "phone" TEXT,
  "role" "Role" NOT NULL DEFAULT 'MEMBER',
  "active" BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Profile_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Membership" (
  "id" TEXT NOT NULL,
  "memberId" TEXT NOT NULL,
  "membershipType" TEXT NOT NULL,
  "startDate" TIMESTAMP(3) NOT NULL,
  "endDate" TIMESTAMP(3) NOT NULL,
  "status" "MembershipStatus" NOT NULL DEFAULT 'ACTIVE',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Membership_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "GymClass" (
  "id" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "description" TEXT,
  "trainer" TEXT NOT NULL,
  "date" TIMESTAMP(3) NOT NULL,
  "startTime" TEXT NOT NULL,
  "endTime" TEXT NOT NULL,
  "capacity" INTEGER NOT NULL,
  "cancelledAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "GymClass_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Booking" (
  "id" TEXT NOT NULL,
  "memberId" TEXT NOT NULL,
  "classId" TEXT NOT NULL,
  "status" "BookingStatus" NOT NULL DEFAULT 'BOOKED',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Booking_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Profile_clerkUserId_key" ON "Profile"("clerkUserId");
CREATE UNIQUE INDEX "Profile_email_key" ON "Profile"("email");
CREATE INDEX "Membership_memberId_status_idx" ON "Membership"("memberId", "status");
CREATE INDEX "GymClass_date_idx" ON "GymClass"("date");
CREATE UNIQUE INDEX "Booking_memberId_classId_key" ON "Booking"("memberId", "classId");
CREATE INDEX "Booking_classId_status_idx" ON "Booking"("classId", "status");

ALTER TABLE "Membership" ADD CONSTRAINT "Membership_memberId_fkey" FOREIGN KEY ("memberId") REFERENCES "Profile"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "Booking" ADD CONSTRAINT "Booking_memberId_fkey" FOREIGN KEY ("memberId") REFERENCES "Profile"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Booking" ADD CONSTRAINT "Booking_classId_fkey" FOREIGN KEY ("classId") REFERENCES "GymClass"("id") ON DELETE CASCADE ON UPDATE CASCADE;

CREATE OR REPLACE FUNCTION enforce_class_capacity()
RETURNS TRIGGER AS $$
DECLARE
  class_capacity INTEGER;
  current_bookings INTEGER;
BEGIN
  IF NEW."status" <> 'BOOKED' THEN
    RETURN NEW;
  END IF;

  PERFORM 1 FROM "GymClass" WHERE "id" = NEW."classId" FOR UPDATE;
  SELECT "capacity" INTO class_capacity FROM "GymClass" WHERE "id" = NEW."classId";
  SELECT COUNT(*) INTO current_bookings FROM "Booking"
    WHERE "classId" = NEW."classId" AND "status" = 'BOOKED'
      AND (TG_OP = 'INSERT' OR "id" <> NEW."id");

  IF current_bookings >= class_capacity THEN
    RAISE EXCEPTION 'Class capacity has been reached';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER "Booking_capacity_guard"
BEFORE INSERT OR UPDATE OF "status", "classId" ON "Booking"
FOR EACH ROW EXECUTE FUNCTION enforce_class_capacity();
