# 上课点名管理

Internet 应用开发作业 1。

## 需求分析

课堂点名需要记录每名学生在某次课的出勤。项目用课堂名称和周数区分点名场次，支持填写姓名和学号进行登记，再查看名单、更新签到情况或删除误录记录。同一课堂、同一周内，同一学号只登记一次。

## 方案设计

- **页面**由 Next.js 服务端组件读取签到列表，表单负责收集登记和修改信息。
- **服务端**用 Server Actions 校验输入并通过 Prisma 增删改记录。写入后更新首页，删除前要求确认。
- **数据库**用 SQLite 保存 `Attendance` 表。课堂名称、周数和学号设为组合唯一，学号用文本保留前导零。新记录默认未签到，登记方式为「学生填报」。标记为已签到时填写签到方式。

## 实现技术

Next.js 16 和 TypeScript 实现页面与 Server Actions，Prisma 6 负责访问 SQLite。

首次运行使用 Node.js 24，在项目根目录用 Windows PowerShell 执行以下命令。

```powershell
npm.cmd ci
'SELECT 1;' | npx.cmd --no-install prisma db execute --stdin --schema prisma/schema.prisma
npx.cmd --no-install prisma migrate deploy
npx.cmd --no-install prisma generate
npm.cmd run dev
```

第二条先打开本地 SQLite 文件，随后应用建表迁移。启动后打开终端显示的 `Local` 地址。

## 实现效果

- 首页显示签到列表，空表时提示「暂无签到记录」。
- 登记学生后，列表立即出现一条「未签到」记录，刷新后仍能看到。
- 重复登记、无效周数和空白必填项会提示错误。
- 从首页登记的记录，登记方式为「学生填报」。
- 每行可修改学生信息、签到状态和签到方式，也可确认删除该条记录。

## 制作流程

1. **跑通老师的部门管理样例。** 新增一个部门，刷新确认记录还在。顺着代码看浏览器怎样提交表单，Next.js 怎样通过 Prisma 写入 SQLite，以及首页怎样读回最新列表。
2. **从空项目搭建开发环境。** 确定「上课点名管理」为作业选题，安装依赖，配置 Next.js 和 Prisma，验证最小首页可以打开、SQLite 能执行 SQL。
3. **设计并创建签到表。** 在 [Prisma 模型](prisma/schema.prisma) 中把课堂名称和周数分开存，学号用文本保留前导零。再通过 [建表迁移](prisma/migrations/20261130081025_init_attendance/migration.sql) 创建 `Attendance` 表。同一课堂、同一周、同一学号只能登记一次。新记录默认未签到，标记为已签到时需填写方式。
4. **接通首页读取。** 在 [Prisma 连接文件](lib/prisma.ts) 创建客户端，让 [首页](app/page.tsx) 用 `prisma.attendance.findMany()` 查询并显示列表。用临时记录验证了空表提示和刷新后的显示。
5. **先做登记表单。** 在列表上方放课堂名称、周数、姓名和学号四个输入项。先预览输入项和布局，确认后再启用登记按钮。
6. **接通登记保存。** 将 [登记表单](app/registration-form.tsx) 接到 [服务端操作](app/actions.ts)。提交后先校验输入，再写入 SQLite 并更新列表。实际验证了刷新后记录仍在，重复登记、无效周数和空白姓名会显示提示。
7. **添加修改和删除。** 在每条记录右侧加操作入口，通过记录编号更新或删除指定行。同时为签到表增加登记方式，原有和新增记录都默认「学生填报」。

制作过程参考了[实现指南（自制）](作业1实现攻略.md)。
