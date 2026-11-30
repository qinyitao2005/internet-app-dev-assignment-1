"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

type AttendanceFields = {
  className: string;
  weekNumber: string;
  studentName: string;
  studentNumber: string;
  checkedIn: boolean;
  checkInMethod: string;
};

export type RegistrationState = {
  revision: number;
  fields?: AttendanceFields;
  feedback?: { kind: "error" | "success"; message: string };
};

function readText(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function positiveInteger(value: string) {
  const number = Number(value);
  return /^\d+$/.test(value) && number >= 1 && number <= 2_147_483_647 ? number : null;
}

async function saveAttendance(
  previousState: RegistrationState,
  formData: FormData,
  id: number | null,
): Promise<RegistrationState> {
  const fields: AttendanceFields = {
    className: readText(formData, "className"),
    weekNumber: readText(formData, "weekNumber"),
    studentName: readText(formData, "studentName"),
    studentNumber: readText(formData, "studentNumber"),
    checkedIn: id !== null && formData.has("checkedIn"),
    checkInMethod: readText(formData, "checkInMethod"),
  };
  const revision = previousState.revision + 1;

  function invalid(message: string): RegistrationState {
    return { revision, fields, feedback: { kind: "error", message } };
  }

  if (!fields.className || !fields.studentName || !fields.studentNumber) {
    return invalid("请填写课堂名称、学生姓名和学号。");
  }

  const weekNumber = positiveInteger(fields.weekNumber);
  if (weekNumber === null) {
    return invalid("请输入有效的周数（正整数）。");
  }

  if (fields.checkedIn && !fields.checkInMethod) {
    return invalid("标记为已签到时，请填写签到方式。");
  }

  const data = {
    ...fields,
    weekNumber,
    checkInMethod: fields.checkedIn ? fields.checkInMethod : null,
  };

  try {
    if (id === null) {
      await prisma.attendance.create({ data });
    } else {
      const updated = await prisma.attendance.updateMany({ where: { id }, data });
      if (updated.count === 0) return invalid("这条记录已不存在。");
    }
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return invalid("这个学号在该课堂的这一周已经登记过。");
    }
    throw error;
  }

  revalidatePath("/");
  if (id !== null) redirect("/");
  return { revision, feedback: { kind: "success", message: "登记成功。" } };
}

export async function createAttendance(previousState: RegistrationState, formData: FormData) {
  return saveAttendance(previousState, formData, null);
}

export async function updateAttendance(previousState: RegistrationState, formData: FormData) {
  const id = positiveInteger(readText(formData, "id"));
  if (id === null) {
    return { ...previousState, feedback: { kind: "error", message: "记录编号无效。" } } satisfies RegistrationState;
  }
  return saveAttendance(previousState, formData, id);
}

export async function deleteAttendance(_previousError: string | null, formData: FormData) {
  const id = positiveInteger(readText(formData, "id"));
  if (id === null) return "记录编号无效。";

  const deleted = await prisma.attendance.deleteMany({ where: { id } });
  revalidatePath("/");
  return deleted.count > 0 ? null : "这条记录已不存在。";
}
