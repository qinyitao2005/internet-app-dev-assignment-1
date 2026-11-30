-- Add a registration source for existing records and future student registrations.
ALTER TABLE "Attendance" ADD COLUMN "registrationMethod" TEXT NOT NULL DEFAULT '学生填报';
