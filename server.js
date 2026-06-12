const { createServer } = require("node:http");
const {
  createReadStream,
  existsSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} = require("node:fs");
const { basename, extname, join, normalize } = require("node:path");
const { randomUUID } = require("node:crypto");

const root = __dirname;
const host = process.env.HOST || "::";
const port = Number(process.env.PORT || 5173);
const storageRoot = join(root, "storage");
const uploadsRoot = join(storageRoot, "uploads");
const uploadIndexFile = join(storageRoot, "uploads.json");
const shareIndexFile = join(storageRoot, "shares.json");
const dbFile = join(storageRoot, "db.json");
const maxUploadBytes = Number(process.env.MAX_UPLOAD_MB || 500) * 1024 * 1024;
const storageProvider = process.env.STORAGE_PROVIDER || "local";
const sessions = new Map();

const defaultDb = {
  users: [
    {
      id: "u-anna",
      name: "Anna Zhang",
      email: "anna.hr@acme.cn",
      password: "admin123",
      role: "hr",
      department: "HR",
      status: "active",
    },
    {
      id: "u-chen",
      name: "Chen Yu",
      email: "chen.finance@acme.cn",
      password: "admin123",
      role: "admin",
      department: "财务",
      status: "active",
    },
    {
      id: "u-li",
      name: "Li Wei",
      email: "li.wei@acme.cn",
      password: "user123",
      role: "user",
      department: "研发中心",
      status: "active",
    },
  ],
  auditLogs: [],
};

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
  ".doc": "application/msword",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ".xls": "application/vnd.ms-excel",
  ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ".zip": "application/zip",
};

function corsHeaders() {
  return {
    "access-control-allow-origin": "*",
    "access-control-allow-methods": "GET,POST,PATCH,OPTIONS",
    "access-control-allow-headers": "content-type",
    "x-content-type-options": "nosniff",
    "referrer-policy": "same-origin",
  };
}

function sendJson(response, status, payload) {
  response.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    ...corsHeaders(),
  });
  response.end(JSON.stringify(payload));
}

function sendHtml(response, status, html) {
  response.writeHead(status, {
    "content-type": "text/html; charset=utf-8",
    "cache-control": "no-store",
    ...corsHeaders(),
  });
  response.end(html);
}

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function publicOrigin(request) {
  const hostHeader = request.headers.host || `localhost:${port}`;
  const proto = request.headers["x-forwarded-proto"] || "http";
  return `${proto}://${hostHeader}`;
}

function ensureStorage() {
  mkdirSync(uploadsRoot, { recursive: true });
  if (!existsSync(uploadIndexFile)) writeFileSync(uploadIndexFile, "[]");
  if (!existsSync(shareIndexFile)) writeFileSync(shareIndexFile, "[]");
  if (!existsSync(dbFile)) writeFileSync(dbFile, JSON.stringify(defaultDb, null, 2));
}

function readDb() {
  ensureStorage();
  try {
    return { ...defaultDb, ...JSON.parse(readFileSync(dbFile, "utf8")) };
  } catch {
    return structuredClone(defaultDb);
  }
}

function writeDb(db) {
  ensureStorage();
  writeFileSync(dbFile, JSON.stringify(db, null, 2));
}

function appendAudit(actor, action, detail, request) {
  const db = readDb();
  db.auditLogs = db.auditLogs || [];
  db.auditLogs.unshift({
    id: randomUUID(),
    actor: actor?.email || "anonymous",
    action,
    detail,
    ip: request.socket.remoteAddress,
    createdAt: new Date().toISOString(),
  });
  db.auditLogs = db.auditLogs.slice(0, 1000);
  writeDb(db);
}

function sendCookie(response, token) {
  response.setHeader("set-cookie", `mail_session=${token}; HttpOnly; Path=/; SameSite=Lax; Max-Age=43200`);
}

function clearCookie(response) {
  response.setHeader("set-cookie", "mail_session=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0");
}

function cookieValue(request, name) {
  const cookie = request.headers.cookie || "";
  return cookie
    .split(";")
    .map((item) => item.trim())
    .find((item) => item.startsWith(`${name}=`))
    ?.split("=")
    .slice(1)
    .join("=");
}

function publicUser(user) {
  if (!user) return null;
  const { password, ...safe } = user;
  return safe;
}

function normalizeEmail(value) {
  return String(value || "").trim().toLowerCase();
}

function syncSessionsForUser(user) {
  const safe = publicUser(user);
  sessions.forEach((session) => {
    if (session.user?.id === user.id) session.user = safe;
  });
}

function currentSession(request) {
  const token = cookieValue(request, "mail_session");
  if (!token) return null;
  const session = sessions.get(token);
  if (!session || session.expiresAt < Date.now()) {
    sessions.delete(token);
    return null;
  }
  return session;
}

function requireAuth(request, response) {
  const session = currentSession(request);
  if (!session) {
    sendJson(response, 401, { error: "unauthorized" });
    return null;
  }
  return session;
}

function requireAdmin(request, response) {
  const session = requireAuth(request, response);
  if (!session) return null;
  if (!["admin", "hr"].includes(session.user.role)) {
    sendJson(response, 403, { error: "forbidden" });
    return null;
  }
  return session;
}

async function readJsonBody(request) {
  const body = await receiveBody(request);
  if (!body.length) return {};
  return JSON.parse(body.toString("utf8"));
}

function readUploadIndex() {
  ensureStorage();
  try {
    return JSON.parse(readFileSync(uploadIndexFile, "utf8"));
  } catch {
    return [];
  }
}

function writeUploadIndex(records) {
  ensureStorage();
  writeFileSync(uploadIndexFile, JSON.stringify(records, null, 2));
}

function readShareIndex() {
  ensureStorage();
  try {
    return JSON.parse(readFileSync(shareIndexFile, "utf8"));
  } catch {
    return [];
  }
}

function writeShareIndex(records) {
  ensureStorage();
  writeFileSync(shareIndexFile, JSON.stringify(records, null, 2));
}

function staticPath(urlPath) {
  const cleanPath = normalize(decodeURIComponent(urlPath.split("?")[0])).replace(/^(\.\.[/\\])+/, "");
  const target = cleanPath === "/" ? "/index.html" : cleanPath;
  return join(root, target);
}

function uploadPath(urlPath) {
  const cleanPath = normalize(decodeURIComponent(urlPath.replace(/^\/uploads/, "").split("?")[0])).replace(
    /^(\.\.[/\\])+/,
    "",
  );
  return join(uploadsRoot, cleanPath);
}

function receiveBody(request) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    request.on("data", (chunk) => {
      size += chunk.length;
      if (size > maxUploadBytes) {
        reject(new Error("upload_too_large"));
        request.destroy();
        return;
      }
      chunks.push(chunk);
    });
    request.on("end", () => resolve(Buffer.concat(chunks)));
    request.on("error", reject);
  });
}

function splitBuffer(buffer, separator) {
  const result = [];
  let start = 0;
  let index = buffer.indexOf(separator, start);
  while (index !== -1) {
    result.push(buffer.subarray(start, index));
    start = index + separator.length;
    index = buffer.indexOf(separator, start);
  }
  result.push(buffer.subarray(start));
  return result;
}

function parseContentDisposition(header) {
  const result = {};
  header.split(";").forEach((part) => {
    const [rawKey, ...rawValue] = part.trim().split("=");
    if (!rawValue.length) return;
    result[rawKey.toLowerCase()] = rawValue.join("=").replace(/^"|"$/g, "");
  });
  return result;
}

function parseMultipart(buffer, boundary) {
  const separator = Buffer.from(`--${boundary}`);
  return splitBuffer(buffer, separator)
    .slice(1, -1)
    .map((part) => {
      let clean = part;
      if (clean.subarray(0, 2).toString() === "\r\n") clean = clean.subarray(2);
      if (clean.subarray(clean.length - 2).toString() === "\r\n") clean = clean.subarray(0, clean.length - 2);
      const headerEnd = clean.indexOf(Buffer.from("\r\n\r\n"));
      if (headerEnd === -1) return null;
      const headerText = clean.subarray(0, headerEnd).toString("utf8");
      const content = clean.subarray(headerEnd + 4);
      const headers = Object.fromEntries(
        headerText.split("\r\n").map((line) => {
          const [key, ...value] = line.split(":");
          return [key.toLowerCase(), value.join(":").trim()];
        }),
      );
      const disposition = parseContentDisposition(headers["content-disposition"] || "");
      return {
        field: disposition.name,
        filename: disposition.filename,
        type: headers["content-type"] || "application/octet-stream",
        content,
      };
    })
    .filter(Boolean)
    .filter((part) => part.filename && part.content.length);
}

function safeFileName(filename) {
  const cleaned = basename(filename || "file")
    .replace(/[^\w.\-\u4e00-\u9fa5]/g, "_")
    .replace(/_+/g, "_");
  return cleaned || "file";
}

async function saveToTencentCos(file, objectKey) {
  const missing = ["TENCENT_SECRET_ID", "TENCENT_SECRET_KEY", "TENCENT_COS_BUCKET", "TENCENT_COS_REGION"].filter(
    (key) => !process.env[key],
  );
  if (missing.length) {
    const error = new Error(`cos_config_missing:${missing.join(",")}`);
    error.code = "cos_config_missing";
    throw error;
  }

  let COS;
  try {
    COS = require("cos-nodejs-sdk-v5");
  } catch {
    const error = new Error("cos_sdk_missing");
    error.code = "cos_sdk_missing";
    throw error;
  }

  const cos = new COS({
    SecretId: process.env.TENCENT_SECRET_ID,
    SecretKey: process.env.TENCENT_SECRET_KEY,
  });

  await new Promise((resolve, reject) => {
    cos.putObject(
      {
        Bucket: process.env.TENCENT_COS_BUCKET,
        Region: process.env.TENCENT_COS_REGION,
        Key: objectKey,
        Body: file.content,
        ContentType: file.type,
      },
      (error) => (error ? reject(error) : resolve()),
    );
  });

  const publicBase = process.env.TENCENT_COS_PUBLIC_BASE_URL;
  return publicBase
    ? `${publicBase.replace(/\/$/, "")}/${objectKey}`
    : `https://${process.env.TENCENT_COS_BUCKET}.cos.${process.env.TENCENT_COS_REGION}.myqcloud.com/${objectKey}`;
}

async function saveUpload(file) {
  ensureStorage();
  const now = new Date();
  const monthPath = `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, "0")}`;
  const originalName = safeFileName(file.filename);
  const fileId = randomUUID();
  const storedName = `${fileId}${extname(originalName) || ""}`;
  const key = `${monthPath}/${storedName}`;

  let url;
  let provider = storageProvider;
  if (storageProvider === "tencent-cos") {
    url = await saveToTencentCos(file, key);
  } else {
    const targetDir = join(uploadsRoot, monthPath);
    mkdirSync(targetDir, { recursive: true });
    writeFileSync(join(targetDir, storedName), file.content);
    url = `/uploads/${key}`;
    provider = "local";
  }

  const record = {
    id: fileId,
    name: originalName,
    size: file.content.length,
    type: file.type,
    provider,
    key,
    url,
    createdAt: now.toISOString(),
  };
  const records = readUploadIndex();
  records.unshift(record);
  writeUploadIndex(records.slice(0, 500));
  return record;
}

function storageStatus() {
  const cosRequired = ["TENCENT_SECRET_ID", "TENCENT_SECRET_KEY", "TENCENT_COS_BUCKET", "TENCENT_COS_REGION"];
  return {
    provider: storageProvider,
    maxUploadMb: Math.round(maxUploadBytes / 1024 / 1024),
    localUploadUrl: "/api/uploads",
    localPublicBase: "/uploads",
    localPath: uploadsRoot,
    cosReady: cosRequired.every((key) => Boolean(process.env[key])),
    cosRequired,
    cosConfigured: Object.fromEntries(cosRequired.map((key) => [key, Boolean(process.env[key])])),
    uploadCount: readUploadIndex().length,
  };
}

async function handleUpload(request, response) {
  const session = requireAuth(request, response);
  if (!session) return;
  const contentType = request.headers["content-type"] || "";
  const boundary = contentType.match(/boundary=(.+)$/)?.[1];
  if (!boundary) {
    sendJson(response, 400, { error: "missing_multipart_boundary" });
    return;
  }
  const body = await receiveBody(request);
  const files = parseMultipart(body, boundary);
  if (!files.length) {
    sendJson(response, 400, { error: "no_files" });
    return;
  }
  try {
    const uploaded = [];
    for (const file of files) uploaded.push(await saveUpload(file));
    appendAudit(session.user, "upload_files", `${uploaded.length} 个文件`, request);
    sendJson(response, 201, { files: uploaded });
  } catch (error) {
    sendJson(response, 500, {
      error: error.code || "upload_failed",
      message: error.message,
    });
  }
}

async function handleLogin(request, response) {
  try {
    const body = await readJsonBody(request);
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const db = readDb();
    const user = db.users.find((item) => item.email.toLowerCase() === email && item.status === "active");
    if (!user || user.password !== password) {
      appendAudit({ email }, "login_failed", "邮箱或密码错误", request);
      sendJson(response, 401, { error: "invalid_credentials" });
      return;
    }
    const token = randomUUID();
    sessions.set(token, {
      user: publicUser(user),
      createdAt: Date.now(),
      expiresAt: Date.now() + 12 * 60 * 60 * 1000,
    });
    sendCookie(response, token);
    appendAudit(user, "login_success", "登录后台", request);
    sendJson(response, 200, { user: publicUser(user) });
  } catch (error) {
    sendJson(response, 400, { error: "bad_request", message: error.message });
  }
}

function handleLogout(request, response) {
  const token = cookieValue(request, "mail_session");
  const session = currentSession(request);
  if (token) sessions.delete(token);
  clearCookie(response);
  appendAudit(session?.user, "logout", "退出登录", request);
  sendJson(response, 200, { ok: true });
}

async function handleUpdateUser(request, response, userId) {
  const session = requireAdmin(request, response);
  if (!session) return;
  try {
    const body = await readJsonBody(request);
    const db = readDb();
    const user = db.users.find((item) => item.id === userId);
    if (!user) {
      sendJson(response, 404, { error: "user_not_found" });
      return;
    }

    const email = normalizeEmail(body.email ?? user.email);
    const duplicated = db.users.some((item) => item.id !== user.id && normalizeEmail(item.email) === email);
    if (!email || duplicated) {
      sendJson(response, 400, { error: duplicated ? "email_exists" : "email_required" });
      return;
    }
    if (session.user.id === user.id && body.status && body.status !== "active") {
      sendJson(response, 400, { error: "cannot_disable_self" });
      return;
    }

    user.name = String(body.name ?? user.name).trim() || user.name;
    user.email = email;
    user.role = ["admin", "hr", "user"].includes(body.role) ? body.role : user.role;
    user.department = String(body.department ?? user.department).trim() || user.department;
    user.status = ["active", "disabled"].includes(body.status) ? body.status : user.status;
    writeDb(db);
    syncSessionsForUser(user);
    appendAudit(session.user, "update_user", user.email, request);
    sendJson(response, 200, { user: publicUser(user) });
  } catch (error) {
    sendJson(response, 400, { error: "bad_request", message: error.message });
  }
}

async function handleResetUserPassword(request, response, userId) {
  const session = requireAdmin(request, response);
  if (!session) return;
  try {
    const body = await readJsonBody(request);
    const db = readDb();
    const user = db.users.find((item) => item.id === userId);
    if (!user) {
      sendJson(response, 404, { error: "user_not_found" });
      return;
    }
    const password =
      String(body.password || "").trim() ||
      `Mail@${randomUUID()
        .replace(/-/g, "")
        .slice(0, 10)}`;
    user.password = password;
    user.passwordUpdatedAt = new Date().toISOString();
    writeDb(db);
    appendAudit(session.user, "reset_user_password", user.email, request);
    sendJson(response, 200, { user: publicUser(user), password });
  } catch (error) {
    sendJson(response, 400, { error: "bad_request", message: error.message });
  }
}

async function handleCreateShareLinks(request, response) {
  const session = requireAuth(request, response);
  if (!session) return;
  try {
    const body = await readJsonBody(request);
    const files = Array.isArray(body.files) ? body.files : [];
    const expiresDays = Math.min(365, Math.max(1, Number(body.expiresDays || 30)));
    if (!files.length) {
      sendJson(response, 400, { error: "files_required" });
      return;
    }

    const now = new Date();
    const expiresAt = new Date(now.getTime() + expiresDays * 24 * 60 * 60 * 1000).toISOString();
    const origin = publicOrigin(request);
    const records = readShareIndex();
    const links = files.map((file) => {
      const id = randomUUID().slice(0, 8);
      const token = randomUUID().replace(/-/g, "");
      const record = {
        id,
        token,
        fileId: file.id || "",
        key: file.key || "",
        name: safeFileName(file.name || "file"),
        size: Number(file.size) || 0,
        type: file.type || "application/octet-stream",
        provider: file.provider || storageProvider,
        fileUrl: file.url || "",
        createdBy: session.user.email,
        createdAt: now.toISOString(),
        expiresAt,
      };
      records.unshift(record);
      return {
        id,
        fileId: record.fileId,
        key: record.key,
        fileUrl: record.fileUrl,
        expiresAt,
        shareUrl: `${origin}/share/${id}?token=${token}`,
      };
    });
    writeShareIndex(records.slice(0, 1000));
    appendAudit(session.user, "create_share_links", `${links.length} 个网盘链接`, request);
    sendJson(response, 201, { links });
  } catch (error) {
    sendJson(response, 400, { error: "bad_request", message: error.message });
  }
}

function handleSharePage(request, response, shareId) {
  const requestUrl = new URL(request.url || "/", publicOrigin(request));
  const token = requestUrl.searchParams.get("token") || "";
  const record = readShareIndex().find((item) => item.id === shareId && item.token === token);
  if (!record) {
    sendHtml(response, 404, "<!doctype html><meta charset=\"utf-8\"><title>分享不存在</title><p>分享链接不存在或令牌不正确。</p>");
    return;
  }
  if (new Date(record.expiresAt).getTime() < Date.now()) {
    sendHtml(response, 410, "<!doctype html><meta charset=\"utf-8\"><title>分享已过期</title><p>分享链接已过期。</p>");
    return;
  }
  const href = record.fileUrl || "#";
  sendHtml(
    response,
    200,
    `<!doctype html>
      <html lang="zh-CN">
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1">
          <title>${escapeHtml(record.name)} - 网盘分享</title>
          <style>
            body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f6f8fb;color:#17212b;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif}
            main{width:min(520px,calc(100vw - 32px));padding:24px;background:#fff;border:1px solid #d9e0e8;border-radius:8px;box-shadow:0 14px 40px rgba(24,32,43,.12)}
            h1{margin:0 0 8px;font-size:22px;line-height:1.3;overflow-wrap:anywhere}
            p{margin:0 0 18px;color:#687583}
            a{display:inline-flex;align-items:center;min-height:40px;padding:0 14px;color:#fff;background:#1a73e8;border-radius:7px;text-decoration:none;font-weight:700}
          </style>
        </head>
        <body>
          <main>
            <h1>${escapeHtml(record.name)}</h1>
            <p>大小 ${Math.round((Number(record.size) || 0) / 1024)} KB · 过期时间 ${escapeHtml(record.expiresAt.slice(0, 10))}</p>
            <a href="${escapeHtml(href)}" download>下载文件</a>
          </main>
        </body>
      </html>`,
  );
}

const server = createServer(async (request, response) => {
  if (request.method === "OPTIONS") {
    response.writeHead(204, corsHeaders());
    response.end();
    return;
  }

  if (request.url === "/healthz") {
    sendJson(response, 200, {
      ok: true,
      service: "company-mail-web",
      time: new Date().toISOString(),
    });
    return;
  }

  if (request.url === "/api/auth/login" && request.method === "POST") {
    await handleLogin(request, response);
    return;
  }

  if (request.url === "/api/auth/logout" && request.method === "POST") {
    handleLogout(request, response);
    return;
  }

  if (request.url === "/api/auth/me" && request.method === "GET") {
    const session = currentSession(request);
    sendJson(response, session ? 200 : 401, session ? { user: session.user } : { error: "unauthorized" });
    return;
  }

  if (request.url === "/api/admin/users" && request.method === "GET") {
    const session = requireAdmin(request, response);
    if (!session) return;
    sendJson(response, 200, { users: readDb().users.map(publicUser) });
    return;
  }

  const userUpdateMatch = (request.url || "").match(/^\/api\/admin\/users\/([^/?]+)(?:\?.*)?$/);
  if (userUpdateMatch && request.method === "PATCH") {
    await handleUpdateUser(request, response, decodeURIComponent(userUpdateMatch[1]));
    return;
  }

  const passwordResetMatch = (request.url || "").match(/^\/api\/admin\/users\/([^/?]+)\/reset-password(?:\?.*)?$/);
  if (passwordResetMatch && request.method === "POST") {
    await handleResetUserPassword(request, response, decodeURIComponent(passwordResetMatch[1]));
    return;
  }

  if (request.url === "/api/admin/audit-logs" && request.method === "GET") {
    const session = requireAdmin(request, response);
    if (!session) return;
    sendJson(response, 200, { logs: readDb().auditLogs || [] });
    return;
  }

  if (request.url === "/api/storage/status" && request.method === "GET") {
    const session = requireAdmin(request, response);
    if (!session) return;
    sendJson(response, 200, storageStatus());
    return;
  }

  if (request.url === "/api/share-links" && request.method === "POST") {
    await handleCreateShareLinks(request, response);
    return;
  }

  if (request.url === "/api/uploads" && request.method === "GET") {
    const session = requireAuth(request, response);
    if (!session) return;
    sendJson(response, 200, { files: readUploadIndex() });
    return;
  }

  if (request.url === "/api/uploads" && request.method === "POST") {
    await handleUpload(request, response);
    return;
  }

  const shareMatch = (request.url || "").match(/^\/share\/([^/?]+)(?:\?.*)?$/);
  if (shareMatch && request.method === "GET") {
    handleSharePage(request, response, decodeURIComponent(shareMatch[1]));
    return;
  }

  if ((request.url === "/admin" || (request.url || "").startsWith("/admin/")) && request.method === "GET") {
    const adminIndexPath = join(root, "index.html");
    response.writeHead(200, {
      "content-type": mimeTypes[".html"],
      "cache-control": "no-cache",
      "x-frame-options": "SAMEORIGIN",
      ...corsHeaders(),
    });
    createReadStream(adminIndexPath).pipe(response);
    return;
  }

  if ((request.url || "").startsWith("/uploads/")) {
    const filePath = uploadPath(request.url || "");
    if (!filePath.startsWith(uploadsRoot) || !existsSync(filePath) || !statSync(filePath).isFile()) {
      sendJson(response, 404, { error: "not_found" });
      return;
    }
    response.writeHead(200, {
      "content-type": mimeTypes[extname(filePath)] || "application/octet-stream",
      "cache-control": "public, max-age=31536000, immutable",
      ...corsHeaders(),
    });
    createReadStream(filePath).pipe(response);
    return;
  }

  const filePath = staticPath(request.url || "/");
  if (!filePath.startsWith(root) || !existsSync(filePath) || !statSync(filePath).isFile()) {
    sendJson(response, 404, { error: "not_found" });
    return;
  }

  response.writeHead(200, {
    "content-type": mimeTypes[extname(filePath)] || "application/octet-stream",
    "cache-control": "no-cache",
    "x-frame-options": "SAMEORIGIN",
    ...corsHeaders(),
  });
  createReadStream(filePath).pipe(response);
});

server.listen(port, host, () => {
  const displayHost = host === "::" ? "localhost" : host;
  console.log(`Company Mail web app running at http://${displayHost}:${port}`);
});
