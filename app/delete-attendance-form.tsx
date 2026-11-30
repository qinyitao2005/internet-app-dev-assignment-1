"use client";

import { useActionState } from "react";
import { deleteAttendance } from "./actions";

export function DeleteAttendanceForm({ id, studentName }: { id: number; studentName: string }) {
  const [error, submit, pending] = useActionState(deleteAttendance, null);

  return (
    <details className="record-delete" open={error ? true : undefined}>
      <summary aria-label={`删除 ${studentName} 的记录`}>删除</summary>
      <form className="record-delete-form" action={submit}>
        <input type="hidden" name="id" value={id} />
        <button type="submit" disabled={pending}>{pending ? "删除中…" : "确认删除"}</button>
        {error && <p role="alert" className="registration-feedback error">{error}</p>}
      </form>
    </details>
  );
}
