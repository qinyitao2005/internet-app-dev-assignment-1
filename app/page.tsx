import { prisma } from "@/lib/prisma";
import { DeleteAttendanceForm } from "./delete-attendance-form";
import { RegistrationForm } from "./registration-form";

// 每次打开首页都查数据库，刷新后能看到 Prisma Studio 中的改动。
export const dynamic = "force-dynamic";

export default async function HomePage({ searchParams }: PageProps<"/">) {
  const { edit } = await searchParams;
  const records = await prisma.attendance.findMany({
    orderBy: [{ className: "asc" }, { weekNumber: "asc" }, { studentNumber: "asc" }],
  });
  const editingRecord = records.find((record) => String(record.id) === edit);

  return (
    <main>
      <h1>上课点名管理</h1>
      <section className="registration" aria-labelledby="registration-heading">
        <h2 id="registration-heading">{editingRecord ? "修改签到记录" : "学生登记"}</h2>
        {edit && !editingRecord && <p role="status">这条记录已不存在。</p>}
        <RegistrationForm key={editingRecord?.id ?? "new"} record={editingRecord} />
      </section>
      <section aria-labelledby="attendance-heading">
        <h2 id="attendance-heading">签到记录</h2>
        {records.length === 0 ? (
          <p>暂无签到记录。</p>
        ) : (
          <div className="table-scroll" tabIndex={0} role="region" aria-label="签到记录表">
            <table aria-labelledby="attendance-heading">
              <thead>
                <tr>
                  <th scope="col">课堂名称</th>
                  <th scope="col">周数</th>
                  <th scope="col">学生姓名</th>
                  <th scope="col">学号</th>
                  <th scope="col">登记方式</th>
                  <th scope="col">签到状态</th>
                  <th scope="col">签到方式</th>
                  <th scope="col">操作</th>
                </tr>
              </thead>
              <tbody>
                {records.map((record) => (
                  <tr key={record.id}>
                    <td>{record.className}</td>
                    <td>第 {record.weekNumber} 周</td>
                    <td>{record.studentName}</td>
                    <td>{record.studentNumber}</td>
                    <td>{record.registrationMethod}</td>
                    <td>{record.checkedIn ? "已签到" : "未签到"}</td>
                    <td>{record.checkInMethod ?? "—"}</td>
                    <td>
                      <div className="record-actions">
                        <a href={`/?edit=${record.id}#registration-heading`} aria-label={`修改 ${record.studentName} 的记录`}>修改</a>
                        <DeleteAttendanceForm id={record.id} studentName={record.studentName} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
