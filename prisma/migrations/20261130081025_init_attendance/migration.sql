-- CreateTable
CREATE TABLE "Attendance" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "className" TEXT NOT NULL,
    "weekNumber" INTEGER NOT NULL,
    "studentName" TEXT NOT NULL,
    "studentNumber" TEXT NOT NULL,
    "checkedIn" BOOLEAN NOT NULL DEFAULT false,
    "checkInMethod" TEXT,
    CONSTRAINT "Attendance_weekNumber_check"
        CHECK (typeof("weekNumber") = 'integer' AND "weekNumber" >= 1),
    CONSTRAINT "Attendance_checkInMethod_check"
        CHECK (
            ("checkedIn" = 0 AND "checkInMethod" IS NULL)
            OR ("checkedIn" = 1 AND "checkInMethod" IS NOT NULL AND length(trim("checkInMethod")) > 0)
        )
);

-- CreateIndex
CREATE UNIQUE INDEX "Attendance_className_weekNumber_studentNumber_key"
    ON "Attendance"("className", "weekNumber", "studentNumber");
