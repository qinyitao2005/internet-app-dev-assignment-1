# 上课点名管理

Internet 应用开发作业 1。计划做一个登记课堂签到的小网站，每条记录包含学生姓名、签到时间和签到方式。

## 当前进度

本次完成了开发环境搭建，使用 Next.js 16、TypeScript、Prisma 6 和 SQLite。首页已经可以打开，SQLite 连接也已验证。下一步是创建签到表。

## 本地运行

本项目在 Windows PowerShell 和 Node.js 24 下验证。首次运行时，在项目根目录依次执行下面两条命令。

```powershell
npm.cmd ci
npm.cmd run dev
```

打开终端显示的 `Local` 地址，看到页面标题「上课点名管理」就说明首页正常启动。按 `Ctrl+C` 可以停止服务。

## 验证数据库连接

在项目根目录运行下面两条命令。

```powershell
npx.cmd --no-install prisma validate
'SELECT 1;' | npx.cmd --no-install prisma db execute --stdin --schema prisma/schema.prisma
```

第一条显示 `is valid`，说明 Prisma 配置通过校验。第二条显示 `Script executed successfully.`，说明 Prisma 能连接 SQLite 并执行 SQL。当前的本地数据库文件是 `prisma/dev.db`，里面还没有签到表。
