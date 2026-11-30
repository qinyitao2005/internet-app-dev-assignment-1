"use client";

import type { Attendance } from "@prisma/client";
import { useActionState } from "react";
import { createAttendance, updateAttendance, type RegistrationState } from "./actions";

const initialState: RegistrationState = { revision: 0 };

export function RegistrationForm({ record }: { record?: Attendance }) {
  const [state, submit, pending] = useActionState(
    record ? updateAttendance : createAttendance,
    initialState,
    record ? `/?edit=${record.id}` : "/",
  );
  const fields = state.fields ?? record;
  const { feedback } = state;

  return (
    <form className="registration-form" action={submit}>
      {record && <input type="hidden" name="id" value={record.id} />}
      <fieldset className="registration-fields" key={state.revision} disabled={pending}>
        <label>
          课堂名称
          <input name="className" type="text" placeholder="例如 Internet 应用开发" defaultValue={fields?.className} required />
        </label>
        <label>
          周数
          <input name="weekNumber" type="number" min={1} step={1} placeholder="例如 8" defaultValue={fields?.weekNumber} required />
        </label>
        <label>
          学生姓名
          <input name="studentName" type="text" defaultValue={fields?.studentName} required />
        </label>
        <label>
          学号
          <input name="studentNumber" type="text" defaultValue={fields?.studentNumber} required />
        </label>
        {record && (
          <>
            <label className="check-in-toggle">
              <input name="checkedIn" type="checkbox" defaultChecked={fields?.checkedIn} />
              已签到
            </label>
            <label>
              签到方式
              <input name="checkInMethod" type="text" placeholder="已签到时填写，例如现场点名" defaultValue={fields?.checkInMethod ?? ""} />
            </label>
          </>
        )}
      </fieldset>
      <div className="registration-actions">
        <button type="submit" disabled={pending}>
          {pending ? "保存中…" : record ? "保存修改" : "登记学生"}
        </button>
        {record && <a href="/#registration-heading">取消</a>}
      </div>
      {feedback && (
        <p
          className={`registration-feedback ${feedback.kind}`}
          role={feedback.kind === "error" ? "alert" : "status"}
        >
          {feedback.message}
        </p>
      )}
    </form>
  );
}
