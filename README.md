# 公司云邮

一个可本地运行、可继续二开的企业邮箱前端系统。界面采用成熟 Webmail 工作台布局，并加入企业邮箱常见的多域名、多用户、DNS 检测、邮件组、邮件路由、安全策略、审计合规、备份灾备、个人设置和 HR 日历视图。

## 运行

推荐用本地服务运行，这样上传接口和对象存储接口都可用：

```bash
node server.js
```

打开 `http://localhost:5173`，健康检查地址是 `http://localhost:5173/healthz`。服务默认监听 IPv6/IPv4 双栈，`http://127.0.0.1:5173` 也可以访问。

如果关闭了终端或上一轮服务被系统清掉，就需要重新启动。macOS 可以直接双击 `start.command`，或者后台启动：

```bash
sh ./start-background.sh
```

停止后台服务：

```bash
sh ./stop.sh
```

如果 `localhost` 打不开，试试 `http://127.0.0.1:5173`。

macOS 可以双击 `start.command`，它会用独立 Terminal 启动服务，并打开/提示访问地址。也可以在当前目录后台启动：

```bash
sh ./start-background.sh
```

停止后台服务：

```bash
sh ./stop.sh
```

`install-launch-agent.sh` 是 launchd 常驻服务脚本，某些外置卷或权限环境可能不允许 launchd 从项目目录直接启动，优先使用 `start.command`。

也可以直接用浏览器打开 `index.html`，但这种方式只能看前端，不能使用 `/api/uploads` 上传接口。

## 登录

默认账号：

- HR：`anna.hr@acme.cn` / `admin123`
- 管理员：`chen.finance@acme.cn` / `admin123`
- 普通成员：`li.wei@acme.cn` / `user123`

后端会话接口：

```bash
POST /api/auth/login
POST /api/auth/logout
GET /api/auth/me
GET /api/admin/users
PATCH /api/admin/users/:id
POST /api/admin/users/:id/reset-password
GET /api/admin/audit-logs
```

用户和审计数据保存在 `storage/db.json`。目前是本地 JSON 数据库，适合演示和继续二开；正式商用应替换为 PostgreSQL/MySQL 等数据库，并启用密码哈希、MFA、CSRF 防护和细粒度权限。

## 存储

默认上传到本地目录 `storage/uploads`，上传记录保存在 `storage/uploads.json`。

上传接口：

```bash
POST /api/uploads
GET /api/uploads
POST /api/share-links
GET /share/:id?token=xxx
GET /api/storage/status
```

写信窗口里上传附件后，超过后台“附件上限”的文件会自动转为网盘分享链接；也可以手动点击“创建链接”把普通附件改为网盘链接发送。分享链接记录保存在 `storage/shares.json`。

切换腾讯云 COS：

```bash
STORAGE_PROVIDER=tencent-cos \
TENCENT_SECRET_ID=xxx \
TENCENT_SECRET_KEY=xxx \
TENCENT_COS_BUCKET=xxx \
TENCENT_COS_REGION=ap-shanghai \
node server.js
```

如果要用 COS 自定义域名或 CDN，设置 `TENCENT_COS_PUBLIC_BASE_URL`。运行前需要安装腾讯云 COS Node SDK：`npm install cos-nodejs-sdk-v5`。

## 已包含

- 邮件列表、邮件正文、星标、归档、草稿、快速回复、写信和本地投递模拟。
- 邮件级富文本编辑器：撤销、重做、标题、代码块、加粗、斜体、下划线、颜色、列表、缩进、对齐、引用、表格、模板、链接、图片链接、图片上传、清除格式、复制粘贴格式、签名和附件上传。
- 多域名、多用户、角色、容量、MFA 状态和邮件组管理。
- 公共邮箱/共享邮箱：后台可授权指定个人邮箱，用户登录自己的账号后无需公共邮箱密码即可切换查看和代发。
- 域名 MX/SPF/DKIM/DMARC 检测状态展示。
- HR 周历视图，可新增会议、面试、截止事项和值班安排，并支持富文本说明。
- 企业安全策略、附件上限、保留周期、默认容量、通知、品牌名和富文本签名设置。
- 租户许可、服务健康、邮件路由、SSO、开放 API、合规审计、法律保全、异地备份、灾备参数、对象存储和上传记录。

## 生产上线必接

- 后端 API、数据库、账号登录、RBAC 权限模型、租户隔离和审计日志落库。
- SMTP/IMAP/POP3、邮件队列、投递回执、退信处理或第三方邮件网关。
- DNS 自动验证、反垃圾、病毒扫描、DLP、归档存证、密钥管理和备份存储。
- CalDAV/Exchange/企业微信/钉钉日历同步。
- 运维部署：HTTPS、反向代理、监控告警、日志采集、灾备演练和安全扫描。
