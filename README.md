# 上课点名管理

Internet 应用开发作业 1。计划做一个登记课堂签到的小网站，每条记录包含课堂名称、周数、学生姓名、学号、签到状态和签到方式。

## 当前进度

开发环境和 SQLite 签到表已建好。项目使用 Next.js 16、TypeScript、Prisma 6 和 SQLite。首页目前显示项目标题。下一步是从数据库读取签到记录并显示列表。

同一课堂、同一周内，一个学号对应一条记录。新记录默认未签到。标记为已签到时需要填写签到方式。

## 本地运行

本项目在 Windows PowerShell 和 Node.js 24 下验证。首次运行时，在项目根目录依次执行下面的命令。

```powershell
npm.cmd ci
npx.cmd --no-install prisma migrate deploy
npx.cmd --no-install prisma generate
npm.cmd run dev
```

打开终端显示的 `Local` 地址，看到「上课点名管理」就说明首页正常启动。按 `Ctrl+C` 可以停止服务。

## 查看签到表

在项目根目录执行下面的命令。

```powershell
npx.cmd --no-install prisma migrate status
npx.cmd --no-install prisma studio
```

第一条显示 `Database schema is up to date!`，说明迁移已应用。第二条打开 Prisma Studio，点左侧的 `Attendance` 就能查看签到表。空表显示 0 条记录。

数据库文件在本地的 `prisma/dev.db`。从 GitHub 克隆项目后，运行上面的迁移命令即可创建签到表。

## 实现步骤

见 [作业 1 实现攻略](作业1实现攻略.md)。
