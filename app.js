const STORAGE_KEY = "company-mail-suite-v1";

const seedState = {
  activeView: "mail",
  activeFolder: "inbox",
  activeAdminSection: "overview",
  currentUserId: "u-anna",
  currentMailboxId: "u-anna",
  selectedMailId: "m-001",
  selectedDate: "2026-06-09",
  calendarScope: "all",
  search: "",
  composeOpen: false,
  editingUserId: "",
  editingSharedMailboxId: "",
  tenant: {
    companyName: "Acme 科技有限公司",
    edition: "Enterprise Plus",
    licenseSeats: 100,
    usedSeats: 66,
    expiresAt: "2027-06-30",
    billingStatus: "paid",
    dataRegion: "中国华东双可用区",
    supportSla: "99.95%",
    loginUrl: "mail.acme.cn",
    apiBaseUrl: "api.mail.acme.cn",
  },
  mailRouting: {
    inboundHost: "mx1.mail.acme.cn",
    outboundHost: "smtp-relay.mail.acme.cn",
    tlsMode: "强制 TLS",
    queueDepth: 18,
    spamScore: 4.2,
    outboundIpPool: "生产池 A",
    webhookUrl: "https://ops.acme.cn/mail/webhook",
  },
  serviceHealth: [
    { id: "h-webmail", name: "Webmail", status: "good", latency: "42 ms", uptime: "99.99%" },
    { id: "h-smtp", name: "SMTP 投递", status: "good", latency: "68 ms", uptime: "99.97%" },
    { id: "h-imap", name: "IMAP/POP", status: "good", latency: "73 ms", uptime: "99.96%" },
    { id: "h-archive", name: "归档审计", status: "warn", latency: "队列 18", uptime: "99.91%" },
  ],
  settings: {
    desktopNotice: true,
    autoArchive: false,
    externalTag: true,
    hrVisibility: true,
    forceMfa: true,
    dlp: true,
    retentionDays: 365,
    maxAttachmentMb: 50,
    defaultQuotaGb: 20,
    signatureHtml:
      "<p><strong>Anna Zhang</strong><br>HR Business Partner<br>Acme 科技有限公司</p>",
    brandName: "公司云邮",
    forceTls: true,
    outboundReview: true,
    mailEncryption: true,
    legalHold: true,
    backupEnabled: true,
    apiAccess: true,
    ssoEnabled: true,
    auditExport: true,
    sessionHours: 12,
    passwordRotationDays: 90,
    archiveYears: 7,
    backupRpoMinutes: 15,
    backupRtoMinutes: 60,
    shareExpireDays: 30,
    storageProvider: "local",
    uploadEndpoint: "/api/uploads",
    storageStatusEndpoint: "/api/storage/status",
    cosBucket: "acme-mail-1250000000",
    cosRegion: "ap-shanghai",
    cosPublicBaseUrl: "",
  },
  uploads: [],
  auth: {
    status: "checking",
    user: null,
    error: "",
  },
  domains: [
    {
      id: "d-acme",
      name: "acme.cn",
      primary: true,
      status: "active",
      mx: true,
      spf: true,
      dkim: true,
      dmarc: true,
      users: 42,
    },
    {
      id: "d-ops",
      name: "ops.acme.cn",
      primary: false,
      status: "active",
      mx: true,
      spf: true,
      dkim: false,
      dmarc: true,
      users: 18,
    },
    {
      id: "d-global",
      name: "acmeglobal.com",
      primary: false,
      status: "pending",
      mx: false,
      spf: true,
      dkim: false,
      dmarc: false,
      users: 6,
    },
  ],
  users: [
    {
      id: "u-anna",
      name: "Anna Zhang",
      mailbox: "anna.hr",
      domainId: "d-acme",
      department: "HR",
      role: "hr",
      status: "active",
      quotaGb: 20,
      usedGb: 7.8,
      mfa: true,
    },
    {
      id: "u-li",
      name: "Li Wei",
      mailbox: "li.wei",
      domainId: "d-acme",
      department: "研发中心",
      role: "user",
      status: "active",
      quotaGb: 20,
      usedGb: 12.2,
      mfa: true,
    },
    {
      id: "u-chen",
      name: "Chen Yu",
      mailbox: "chen.finance",
      domainId: "d-acme",
      department: "财务",
      role: "admin",
      status: "active",
      quotaGb: 30,
      usedGb: 19.4,
      mfa: true,
    },
    {
      id: "u-mia",
      name: "Mia Wang",
      mailbox: "mia.sales",
      domainId: "d-ops",
      department: "销售",
      role: "user",
      status: "active",
      quotaGb: 20,
      usedGb: 5.6,
      mfa: false,
    },
    {
      id: "u-jason",
      name: "Jason Liu",
      mailbox: "jason.ops",
      domainId: "d-global",
      department: "运维",
      role: "user",
      status: "disabled",
      quotaGb: 15,
      usedGb: 2.1,
      mfa: false,
    },
  ],
  sharedMailboxes: [
    {
      id: "sm-service",
      type: "shared",
      name: "客户服务公共邮箱",
      mailbox: "service",
      domainId: "d-acme",
      department: "客服",
      status: "active",
      quotaGb: 100,
      usedGb: 18.6,
      delegates: ["u-anna", "u-mia"],
      allowSendAs: true,
    },
    {
      id: "sm-hr",
      type: "shared",
      name: "HR 公共邮箱",
      mailbox: "hr",
      domainId: "d-acme",
      department: "HR",
      status: "active",
      quotaGb: 80,
      usedGb: 11.3,
      delegates: ["u-anna", "u-chen"],
      allowSendAs: true,
    },
  ],
  groups: [
    { id: "g-all", address: "all@acme.cn", name: "全员公告", members: 66, moderation: true },
    { id: "g-hr", address: "hr@acme.cn", name: "人力资源", members: 8, moderation: false },
    { id: "g-sales", address: "sales@ops.acme.cn", name: "销售团队", members: 21, moderation: false },
  ],
  mails: [
    {
      id: "m-sm-001",
      ownerId: "sm-service",
      folder: "inbox",
      fromName: "客户王女士",
      from: "wang.customer@example.com",
      to: ["service@acme.cn"],
      subject: "合同附件下载失败，请协助处理",
      body:
        "您好，\n\n我们在下载合同附件时提示链接已过期。请客服同事帮忙重新生成网盘链接，并同步给项目负责人。\n\n谢谢。",
      date: "2026-06-10T08:20:00",
      read: false,
      starred: false,
      priority: "high",
      labels: ["公共邮箱", "客户"],
      attachments: [],
    },
    {
      id: "m-sm-002",
      ownerId: "sm-hr",
      folder: "inbox",
      fromName: "候选人 Zhao Lin",
      from: "zhao.lin@example.com",
      to: ["hr@acme.cn"],
      subject: "补充作品集链接",
      body:
        "HR 团队好，\n\n这是我补充的作品集链接，请转给面试官。若还需要其他材料，我今天可以继续补充。\n\n谢谢。",
      date: "2026-06-10T07:45:00",
      read: false,
      starred: true,
      priority: "normal",
      labels: ["公共邮箱", "招聘"],
      attachments: [],
    },
    {
      id: "m-001",
      ownerId: "u-anna",
      folder: "inbox",
      fromName: "Chen Yu",
      from: "chen.finance@acme.cn",
      to: ["anna.hr@acme.cn"],
      subject: "本周入职流程和预算确认",
      body:
        "Anna，\n\n本周 3 位新同事入职的预算已经完成初审。请在今天下班前确认电脑、门禁和欢迎邮件模板是否都已经就绪。\n\n财务侧会在周三下午同步报销流程材料，HR 可直接放进新人日历。\n\n谢谢。",
      date: "2026-06-09T09:15:00",
      read: false,
      starred: true,
      priority: "high",
      labels: ["HR", "财务"],
      attachments: ["onboarding-budget.xlsx"],
    },
    {
      id: "m-002",
      ownerId: "u-anna",
      folder: "inbox",
      fromName: "Mia Wang",
      from: "mia.sales@ops.acme.cn",
      to: ["anna.hr@acme.cn", "sales@ops.acme.cn"],
      subject: "销售团队候选人终面安排",
      body:
        "Anna，\n\n销售总监希望把两位候选人的终面放在周四上午。请帮忙查看会议室和面试官日程，我已经把简历放在附件里。\n\n如果时间冲突，可以优先保留 10:30 的候选人。",
      date: "2026-06-09T08:40:00",
      read: true,
      starred: false,
      priority: "normal",
      labels: ["招聘"],
      attachments: ["sales-candidates.pdf"],
    },
    {
      id: "m-003",
      ownerId: "u-anna",
      folder: "inbox",
      fromName: "系统管理员",
      from: "postmaster@acme.cn",
      to: ["anna.hr@acme.cn"],
      subject: "ops.acme.cn 的 DKIM 记录需要补充",
      body:
        "检测到子域 ops.acme.cn 尚未启用 DKIM。为提升外发到客户邮箱的送达率，请在 DNS 控制台添加 TXT 记录。\n\n当前 MX 与 SPF 已通过，DKIM 补齐后会自动进入复检队列。",
      date: "2026-06-08T17:22:00",
      read: false,
      starred: false,
      priority: "high",
      labels: ["域名", "安全"],
      attachments: [],
    },
    {
      id: "m-004",
      ownerId: "u-anna",
      folder: "sent",
      fromName: "Anna Zhang",
      from: "anna.hr@acme.cn",
      to: ["all@acme.cn"],
      subject: "六月绩效沟通窗口",
      body:
        "各位同事好，\n\n六月绩效沟通窗口已经开放，请各部门负责人在本周五前完成一对一沟通安排，并在日历中标记。\n\nHR 会每天汇总冲突时段。",
      date: "2026-06-07T11:05:00",
      read: true,
      starred: false,
      priority: "normal",
      labels: ["公告"],
      attachments: [],
    },
    {
      id: "m-005",
      ownerId: "u-anna",
      folder: "drafts",
      fromName: "Anna Zhang",
      from: "anna.hr@acme.cn",
      to: ["li.wei@acme.cn"],
      subject: "研发中心培训材料",
      body: "Li Wei，你好，\n\n我整理了培训材料目录，晚点补充讲师名单。",
      date: "2026-06-06T16:30:00",
      read: true,
      starred: false,
      priority: "normal",
      labels: ["草稿"],
      attachments: [],
    },
    {
      id: "m-006",
      ownerId: "u-anna",
      folder: "archive",
      fromName: "Li Wei",
      from: "li.wei@acme.cn",
      to: ["anna.hr@acme.cn"],
      subject: "研发中心 OKR 复盘名单",
      body: "复盘人员名单已经确认，包含 12 位组长和 3 位项目负责人。",
      date: "2026-06-03T14:10:00",
      read: true,
      starred: false,
      priority: "normal",
      labels: ["OKR"],
      attachments: [],
    },
    {
      id: "m-101",
      ownerId: "u-li",
      folder: "inbox",
      fromName: "Anna Zhang",
      from: "anna.hr@acme.cn",
      to: ["li.wei@acme.cn"],
      subject: "请确认新员工导师安排",
      body: "本周入职的新同事需要研发导师，请确认你这边的安排。",
      date: "2026-06-09T10:05:00",
      read: false,
      starred: false,
      priority: "normal",
      labels: ["HR"],
      attachments: [],
    },
  ],
  events: [
    {
      id: "e-001",
      title: "新人入职资料核验",
      date: "2026-06-09",
      start: "09:30",
      end: "10:30",
      ownerId: "u-anna",
      department: "HR",
      type: "meeting",
      visibility: "hr",
      location: "A 座 12F",
    },
    {
      id: "e-002",
      title: "销售候选人一面",
      date: "2026-06-09",
      start: "11:00",
      end: "12:00",
      ownerId: "u-mia",
      department: "销售",
      type: "interview",
      visibility: "hr",
      location: "线上会议",
    },
    {
      id: "e-003",
      title: "研发中心 OKR 复盘",
      date: "2026-06-10",
      start: "14:00",
      end: "15:30",
      ownerId: "u-li",
      department: "研发中心",
      type: "meeting",
      visibility: "team",
      location: "梧桐会议室",
    },
    {
      id: "e-004",
      title: "薪资批量复核截止",
      date: "2026-06-11",
      start: "16:00",
      end: "17:00",
      ownerId: "u-chen",
      department: "财务",
      type: "deadline",
      visibility: "hr",
      location: "财务系统",
    },
    {
      id: "e-005",
      title: "客服值班交接",
      date: "2026-06-12",
      start: "09:00",
      end: "09:30",
      ownerId: "u-jason",
      department: "运维",
      type: "shift",
      visibility: "team",
      location: "NOC",
    },
    {
      id: "e-006",
      title: "管理层周会",
      date: "2026-06-12",
      start: "15:00",
      end: "16:00",
      ownerId: "u-anna",
      department: "HR",
      type: "meeting",
      visibility: "hr",
      location: "董事会议室",
    },
  ],
};

let state = loadState();
let activeEditorName = "";

function appMode() {
  return window.location.pathname.startsWith("/admin") ? "admin" : "mail";
}

function isAdminMode() {
  return appMode() === "admin";
}

const folderConfig = [
  { id: "inbox", label: "收件箱", icon: "inbox" },
  { id: "starred", label: "星标邮件", icon: "star" },
  { id: "sent", label: "已发送", icon: "send" },
  { id: "drafts", label: "草稿箱", icon: "file-pen-line" },
  { id: "archive", label: "归档", icon: "archive" },
  { id: "spam", label: "隔离区", icon: "shield-alert" },
];

const viewConfig = [
  { id: "mail", label: "邮箱", icon: "mail" },
  { id: "calendar", label: "日历", icon: "calendar-days" },
  { id: "settings", label: "设置", icon: "settings" },
];

const adminNavGroups = [
  {
    title: "",
    items: [{ id: "overview", label: "概览", icon: "layout-dashboard" }],
  },
  {
    title: "组织与用户",
    items: [
      { id: "users", label: "账号管理", icon: "users-round" },
      { id: "shared", label: "公共邮箱", icon: "mailbox" },
      { id: "groups", label: "邮件组", icon: "contact-round" },
    ],
  },
  {
    title: "安全管理",
    items: [
      { id: "domains", label: "域名与 DNS", icon: "globe-2" },
      { id: "security", label: "安全策略", icon: "shield-check" },
      { id: "audit", label: "审计日志", icon: "history" },
    ],
  },
  {
    title: "邮箱工具",
    items: [
      { id: "routing", label: "邮件路由", icon: "route" },
      { id: "storage", label: "对象存储", icon: "database" },
      { id: "backup", label: "备份灾备", icon: "hard-drive-upload" },
    ],
  },
  {
    title: "企业定制",
    items: [
      { id: "enterprise", label: "企业设置", icon: "settings" },
      { id: "integrations", label: "高级应用", icon: "plug" },
    ],
  },
];

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return structuredClone(seedState);
    const parsed = JSON.parse(saved);
    const base = structuredClone(seedState);
    return {
      ...base,
      ...parsed,
      settings: { ...seedState.settings, ...(parsed.settings || {}) },
      domains: mergeById(base.domains, parsed.domains),
      users: mergeById(base.users, parsed.users),
      sharedMailboxes: mergeById(base.sharedMailboxes, parsed.sharedMailboxes),
      groups: mergeById(base.groups, parsed.groups),
      mails: mergeById(base.mails, parsed.mails),
      events: mergeById(base.events, parsed.events),
    };
  } catch {
    return structuredClone(seedState);
  }
}

function mergeById(seedItems = [], savedItems = []) {
  const result = [];
  const seen = new Set();
  (Array.isArray(savedItems) ? savedItems : []).forEach((item) => {
    if (!item?.id || seen.has(item.id)) return;
    seen.add(item.id);
    result.push(item);
  });
  seedItems.forEach((item) => {
    if (!item?.id || seen.has(item.id)) return;
    seen.add(item.id);
    result.push(item);
  });
  return result;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function uid(prefix) {
  if (window.crypto?.randomUUID) return `${prefix}-${window.crypto.randomUUID().slice(0, 8)}`;
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

function domainById(id) {
  return state.domains.find((domain) => domain.id === id) || state.domains[0];
}

function userById(id) {
  return state.users.find((user) => user.id === id) || state.users[0];
}

function mailboxById(id) {
  return (
    state.users.find((user) => user.id === id) ||
    (state.sharedMailboxes || []).find((mailbox) => mailbox.id === id) ||
    null
  );
}

function authenticatedUser() {
  if (state.auth?.user) {
    const matched = state.users.find((user) => addressFor(user).toLowerCase() === state.auth.user.email.toLowerCase());
    if (matched) return matched;
  }
  return userById(state.currentUserId);
}

function currentUser() {
  const loginUser = authenticatedUser();
  const selected = mailboxById(state.currentMailboxId || state.currentUserId);
  if (selected && canAccessMailbox(selected, loginUser)) return selected;
  state.currentMailboxId = loginUser.id;
  return loginUser;
}

function canAccessMailbox(mailbox, loginUser = authenticatedUser()) {
  if (!mailbox || !loginUser) return false;
  if (mailbox.id === loginUser.id) return true;
  if (mailbox.type === "shared") {
    if (mailbox.status !== "active") return false;
    return mailbox.delegates?.includes(loginUser.id);
  }
  return false;
}

function availableMailboxes() {
  const loginUser = authenticatedUser();
  const own = [loginUser];
  const shared = (state.sharedMailboxes || []).filter((mailbox) => canAccessMailbox(mailbox, loginUser));
  return [...own, ...shared];
}

function addressFor(account) {
  return `${account.mailbox}@${domainById(account.domainId).name}`;
}

function userByAddress(address) {
  const normalized = address.trim().toLowerCase();
  return [...state.users, ...(state.sharedMailboxes || [])].find((user) => addressFor(user).toLowerCase() === normalized);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function sanitizeHtml(value) {
  const template = document.createElement("template");
  template.innerHTML = String(value || "");
  const allowedTags = new Set([
    "A",
    "B",
    "BR",
    "DIV",
    "EM",
    "FONT",
    "I",
    "IMG",
    "LI",
    "OL",
    "P",
    "PRE",
    "SPAN",
    "STRONG",
    "TABLE",
    "TBODY",
    "TD",
    "TH",
    "THEAD",
    "TR",
    "U",
    "UL",
  ]);
  const allowedAttrs = new Set([
    "alt",
    "border",
    "cellpadding",
    "cellspacing",
    "color",
    "colspan",
    "href",
    "rel",
    "rowspan",
    "src",
    "target",
  ]);
  const walker = document.createTreeWalker(template.content, NodeFilter.SHOW_ELEMENT);
  const removals = [];

  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!allowedTags.has(node.tagName)) {
      removals.push(node);
      continue;
    }

    [...node.attributes].forEach((attr) => {
      const name = attr.name.toLowerCase();
      if (!allowedAttrs.has(name)) {
        node.removeAttribute(attr.name);
        return;
      }
      if (name === "href" && !/^(https?:|mailto:)/i.test(attr.value)) {
        node.removeAttribute(attr.name);
      }
    });

    if (node.tagName === "A") {
      node.setAttribute("target", "_blank");
      node.setAttribute("rel", "noopener noreferrer");
    }
    if (node.tagName === "IMG" && !/^(https?:|data:image\/|\/uploads\/)/i.test(node.getAttribute("src") || "")) {
      node.removeAttribute("src");
    }
  }

  removals.forEach((node) => node.replaceWith(document.createTextNode(node.textContent || "")));
  return template.innerHTML.trim();
}

function plainToHtml(value) {
  const escaped = escapeHtml(value || "");
  return escaped
    .split(/\n{2,}/)
    .map((paragraph) => `<p>${paragraph.replace(/\n/g, "<br>")}</p>`)
    .join("");
}

function contentToHtml(value) {
  const text = String(value || "");
  if (/<[a-z][\s\S]*>/i.test(text)) return sanitizeHtml(text);
  return plainToHtml(text);
}

function contentToText(value) {
  const template = document.createElement("template");
  template.innerHTML = contentToHtml(value);
  return (template.content.textContent || "").replace(/\s+/g, " ").trim();
}

function attachmentName(file) {
  return typeof file === "string" ? file : file?.name || "附件";
}

function attachmentUrl(file) {
  return typeof file === "string" ? "" : file?.shareUrl || file?.url || "";
}

function attachmentDelivery(file) {
  if (typeof file === "string") return "attachment";
  return file?.delivery === "drive" || file?.shareUrl ? "drive" : "attachment";
}

function attachmentLimitBytes() {
  return Math.max(1, Number(state.settings.maxAttachmentMb) || 50) * 1024 * 1024;
}

function editorContent(selector) {
  const editor = document.querySelector(selector);
  return sanitizeHtml(editor?.innerHTML || "");
}

function editorText(selector) {
  const editor = document.querySelector(selector);
  return (editor?.textContent || "").replace(/\s+/g, " ").trim();
}

function uploadEndpoint() {
  return state.settings.uploadEndpoint || "/api/uploads";
}

function absoluteAssetUrl(url) {
  if (!url) return "";
  if (/^https?:\/\//i.test(url)) return url;
  return `${window.location.origin}${url.startsWith("/") ? "" : "/"}${url}`;
}

function renderUploadList(files = []) {
  if (!files.length) return `<div class="upload-empty">尚未上传文件</div>`;
  return files
    .map(
      (file) => {
        const delivery = attachmentDelivery(file);
        const url = attachmentUrl(file);
        return `
        <div class="upload-item" data-upload-id="${escapeHtml(file.id)}">
          ${delivery === "drive" ? icon("cloud") : file.type?.startsWith("image/") ? icon("image") : icon("paperclip")}
          <div>
            <strong>${escapeHtml(file.name)}</strong>
            <span>
              ${formatFileSize(file.size)} · ${escapeHtml(file.provider || "local")}
              · ${delivery === "drive" ? "网盘链接" : "普通附件"}
            </span>
          </div>
          <div class="upload-actions">
            ${
              url
                ? `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" title="打开">${icon("external-link", "打开")}</a>`
                : ""
            }
            ${
              file.url && !file.shareUrl
                ? `<button class="icon-button" type="button" data-create-share-link="${escapeHtml(file.id)}" title="创建网盘链接">${icon("link", "创建网盘链接")}</button>`
                : ""
            }
          </div>
        </div>
      `;
      },
    )
    .join("");
}

function formatFileSize(size) {
  const bytes = Number(size) || 0;
  if (bytes >= 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  if (bytes >= 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${bytes} B`;
}

function renderRichEditor(name, options = {}) {
  const {
    id = name,
    label = "",
    value = "",
    placeholder = "",
    minHeight = 180,
    compact = false,
  } = options;
  return `
    <div class="rich-editor ${compact ? "compact" : ""}" data-editor-wrap="${escapeHtml(name)}">
      ${label ? `<label class="editor-label" for="${escapeHtml(id)}">${escapeHtml(label)}</label>` : ""}
      <div class="editor-toolbar" aria-label="${escapeHtml(label || "编辑器工具栏")}">
        <button class="icon-button" type="button" data-editor-command="undo" title="撤销">${icon("undo-2", "撤销")}</button>
        <button class="icon-button" type="button" data-editor-command="redo" title="重做">${icon("redo-2", "重做")}</button>
        <span class="toolbar-separator"></span>
        <button class="icon-button" type="button" data-editor-command="bold" title="加粗">${icon("bold", "加粗")}</button>
        <button class="icon-button" type="button" data-editor-command="italic" title="斜体">${icon("italic", "斜体")}</button>
        <button class="icon-button" type="button" data-editor-command="underline" title="下划线">${icon("underline", "下划线")}</button>
        <select class="editor-select" data-editor-format title="段落格式">
          <option value="P">正文</option>
          <option value="H2">标题</option>
          <option value="H3">小标题</option>
          <option value="PRE">代码块</option>
        </select>
        <label class="editor-color" title="文字颜色">
          ${icon("palette", "文字颜色")}
          <input type="color" value="#17212b" data-editor-color />
        </label>
        <span class="toolbar-separator"></span>
        <button class="icon-button" type="button" data-editor-command="insertUnorderedList" title="项目符号">${icon("list", "项目符号")}</button>
        <button class="icon-button" type="button" data-editor-command="insertOrderedList" title="编号列表">${icon("list-ordered", "编号列表")}</button>
        <button class="icon-button" type="button" data-editor-command="outdent" title="减少缩进">${icon("outdent", "减少缩进")}</button>
        <button class="icon-button" type="button" data-editor-command="indent" title="增加缩进">${icon("indent", "增加缩进")}</button>
        <button class="icon-button" type="button" data-editor-command="justifyLeft" title="左对齐">${icon("align-left", "左对齐")}</button>
        <button class="icon-button" type="button" data-editor-command="justifyCenter" title="居中">${icon("align-center", "居中")}</button>
        <button class="icon-button" type="button" data-editor-command="justifyRight" title="右对齐">${icon("align-right", "右对齐")}</button>
        <button class="icon-button" type="button" data-editor-command="formatBlock:blockquote" title="引用">${icon("quote", "引用")}</button>
        <button class="icon-button" type="button" data-editor-command="insertTable" title="插入表格">${icon("table", "插入表格")}</button>
        <button class="icon-button" type="button" data-editor-command="insertTemplate" title="插入模板">${icon("file-text", "插入模板")}</button>
        <label class="icon-button" title="上传图片">
          ${icon("image-plus", "上传图片")}
          <input class="sr-only" type="file" accept="image/*" data-editor-image-upload />
        </label>
        <button class="icon-button" type="button" data-editor-command="insertImageUrl" title="图片链接">${icon("image", "图片链接")}</button>
        <button class="icon-button" type="button" data-editor-command="createLink" title="插入链接">${icon("link", "插入链接")}</button>
        <button class="icon-button" type="button" data-editor-command="removeFormat" title="清除格式">${icon("eraser", "清除格式")}</button>
      </div>
      <div
        id="${escapeHtml(id)}"
        class="editor-surface"
        role="textbox"
        aria-multiline="true"
        contenteditable="true"
        data-editor="${escapeHtml(name)}"
        data-placeholder="${escapeHtml(placeholder)}"
        style="min-height: ${Number(minHeight) || 180}px"
      >${contentToHtml(value)}</div>
    </div>
  `;
}

function icon(name, label = "") {
  return `<i data-lucide="${name}" aria-hidden="true"></i>${label ? `<span class="sr-only">${escapeHtml(label)}</span>` : ""}`;
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2400);
}

function formatDateTime(value) {
  return new Intl.DateTimeFormat("zh-CN", {
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function formatDay(dateString) {
  return new Intl.DateTimeFormat("zh-CN", {
    month: "numeric",
    day: "numeric",
    weekday: "short",
  }).format(parseDate(dateString));
}

function parseDate(dateString) {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function isoDate(date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

function addDays(date, amount) {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  return next;
}

function weekDates(dateString) {
  const date = parseDate(dateString);
  const weekday = date.getDay() || 7;
  const monday = addDays(date, 1 - weekday);
  return Array.from({ length: 7 }, (_, index) => isoDate(addDays(monday, index)));
}

function roleLabel(role) {
  return { admin: "管理员", hr: "HR", user: "成员" }[role] || "成员";
}

function canManage() {
  return ["admin", "hr"].includes(state.auth?.user?.role);
}

function folderLabel(id) {
  return folderConfig.find((folder) => folder.id === id)?.label || "邮箱";
}

function filteredMails() {
  const user = currentUser();
  const query = state.search.trim().toLowerCase();
  return state.mails
    .filter((mail) => mail.ownerId === user.id)
    .filter((mail) => {
      if (state.activeFolder === "starred") return mail.starred;
      return mail.folder === state.activeFolder;
    })
    .filter((mail) => {
      if (!query) return true;
      return [mail.subject, mail.from, mail.fromName, contentToText(mail.body), mail.to.join(" "), mail.labels.join(" ")]
        .join(" ")
        .toLowerCase()
        .includes(query);
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}

function unreadCount(folderId) {
  const user = currentUser();
  return state.mails.filter((mail) => {
    const folderMatch = folderId === "starred" ? mail.starred : mail.folder === folderId;
    return mail.ownerId === user.id && folderMatch && !mail.read;
  }).length;
}

function renderApp() {
  if (state.auth?.status === "checking") return renderLoadingScreen();
  if (!state.auth?.user) return renderLoginView();
  if (isAdminMode()) return renderAdminShell();
  const user = currentUser();
  return `
    <div class="app-shell">
      ${renderSidebar(user)}
      <main class="main">
        ${renderTopbar(user)}
        <section class="content">
          ${state.activeView === "mail" ? renderMailView() : ""}
          ${state.activeView === "calendar" ? renderCalendarView() : ""}
          ${state.activeView === "settings" ? renderSettingsView() : ""}
        </section>
      </main>
      ${state.composeOpen ? renderComposeModal() : ""}
      ${state.editingUserId ? renderUserEditModal() : ""}
      ${state.editingSharedMailboxId ? renderSharedMailboxEditModal() : ""}
    </div>
  `;
}

function renderAdminShell() {
  const loginUser = authenticatedUser();
  if (!canManage()) {
    return `
      <main class="auth-shell">
        <section class="auth-card">
          <div class="brand auth-brand">
            <div class="brand-mark">${icon("shield-alert")}</div>
            <div>
              <div class="brand-name">公司云邮管理后台</div>
              <div class="brand-domain">权限不足</div>
            </div>
          </div>
          <h1 class="auth-title">无法进入管理后台</h1>
          <p class="auth-subtitle">当前账号没有管理员或 HR 权限，请使用管理员账号登录。</p>
          <button class="text-button auth-submit" type="button" data-logout>${icon("log-out")}重新登录</button>
        </section>
      </main>
    `;
  }
  return `
    <div class="admin-shell">
      ${renderAdminSidebar()}
      <main class="admin-main">
        ${renderAdminTopbar(loginUser)}
        <section class="admin-content">
          ${renderAdminSection()}
        </section>
      </main>
      ${state.editingUserId ? renderUserEditModal() : ""}
      ${state.editingSharedMailboxId ? renderSharedMailboxEditModal() : ""}
    </div>
  `;
}

function renderLoadingScreen() {
  const admin = isAdminMode();
  return `
    <main class="auth-shell">
      <section class="auth-card">
        <div class="brand auth-brand">
          <div class="brand-mark">${icon(admin ? "building-2" : "mail-check")}</div>
          <div>
            <div class="brand-name">${admin ? "公司云邮管理后台" : "公司云邮"}</div>
            <div class="brand-domain">正在检查登录状态</div>
          </div>
        </div>
      </section>
    </main>
  `;
}

function renderLoginView() {
  const admin = isAdminMode();
  return `
    <main class="auth-shell">
      <section class="auth-card">
        <div class="brand auth-brand">
          <div class="brand-mark">${icon(admin ? "building-2" : "mail-check")}</div>
          <div>
            <div class="brand-name">${admin ? "公司云邮管理后台" : "公司云邮"}</div>
            <div class="brand-domain">${admin ? "企业邮箱统一管理" : "企业邮箱工作台"}</div>
          </div>
        </div>
        <h1 class="auth-title">${admin ? "管理员登录" : "邮箱登录"}</h1>
        <p class="auth-subtitle">${admin ? "登录后可管理组织账号、域名 DNS、安全策略、审计日志和邮箱工具。" : "登录后进入收件箱、日历、写信和个人设置。"}</p>
        <form class="auth-form" data-login-form>
          <div class="field">
            <label for="login-email">企业邮箱</label>
            <input id="login-email" name="email" type="email" value="anna.hr@acme.cn" autocomplete="username" required />
          </div>
          <div class="field">
            <label for="login-password">密码</label>
            <input id="login-password" name="password" type="password" value="admin123" autocomplete="current-password" required />
          </div>
          ${state.auth?.error ? `<div class="auth-error">${escapeHtml(state.auth.error)}</div>` : ""}
          <button class="text-button auth-submit" type="submit">${icon("log-in")}${admin ? "进入管理后台" : "进入邮箱"}</button>
        </form>
        <div class="login-hints">
          <span>HR: anna.hr@acme.cn / admin123</span>
          <span>管理员: chen.finance@acme.cn / admin123</span>
          <span>成员: li.wei@acme.cn / user123</span>
        </div>
      </section>
    </main>
  `;
}

function renderSidebar(user) {
  const mailboxes = availableMailboxes();
  return `
    <aside class="side-nav">
      <div class="brand">
        <div class="brand-mark">${icon("mail-check")}</div>
        <div>
          <div class="brand-name">公司云邮</div>
          <div class="brand-domain">${escapeHtml(domainById(user.domainId).name)}</div>
        </div>
      </div>
      <button class="compose-button" type="button" data-open-compose>
        ${icon("square-pen")}
        <span>写邮件</span>
      </button>
      <nav class="nav-group" aria-label="主导航">
        <div class="nav-title">工作台</div>
        ${viewConfig
          .map(
            (view) => `
              <button class="nav-button ${state.activeView === view.id ? "active" : ""}" type="button" data-view="${view.id}" title="${view.label}">
                ${icon(view.icon)}
                <span>${view.label}</span>
                <span></span>
              </button>
            `,
          )
          .join("")}
        ${
          canManage()
            ? `
              <a class="nav-button nav-link" href="/admin" title="管理后台">
                ${icon("building-2")}
                <span>管理后台</span>
                <span></span>
              </a>
            `
            : ""
        }
      </nav>
      <nav class="nav-group" aria-label="邮箱文件夹">
        <div class="nav-title">邮箱</div>
        ${folderConfig
          .map((folder) => {
            const count = unreadCount(folder.id);
            return `
              <button class="folder-button ${state.activeView === "mail" && state.activeFolder === folder.id ? "active" : ""}" type="button" data-folder="${folder.id}" title="${folder.label}">
                ${icon(folder.icon)}
                <span>${folder.label}</span>
                <span class="count-pill">${count || ""}</span>
              </button>
            `;
          })
          .join("")}
      </nav>
      <div class="mailbox-switcher">
        <label for="mailbox-user">当前邮箱</label>
        <select id="mailbox-user" data-switch-user>
          ${mailboxes
            .map(
              (item) => `
                <option value="${item.id}" ${item.id === user.id ? "selected" : ""}>
                  ${item.type === "shared" ? "公共 · " : ""}${escapeHtml(item.name)} · ${escapeHtml(addressFor(item))}
                </option>
              `,
            )
            .join("")}
        </select>
      </div>
    </aside>
  `;
}

function renderAdminSidebar() {
  return `
    <aside class="admin-nav">
      <div class="admin-brand">
        <div class="admin-brand-mark">th</div>
        <div>
          <strong>公司云邮</strong>
          <span>管理后台</span>
        </div>
      </div>
      <nav class="admin-nav-groups" aria-label="管理导航">
        ${adminNavGroups
          .map(
            (group) => `
              <div class="admin-nav-group">
                ${group.title ? `<div class="admin-nav-title">${escapeHtml(group.title)}</div>` : ""}
                ${group.items
                  .map(
                    (item) => `
                      <button class="admin-nav-button ${state.activeAdminSection === item.id ? "active" : ""}" type="button" data-admin-section="${escapeHtml(item.id)}">
                        ${icon(item.icon)}
                        <span>${escapeHtml(item.label)}</span>
                        ${icon("chevron-right")}
                      </button>
                    `,
                  )
                  .join("")}
              </div>
            `,
          )
          .join("")}
      </nav>
      <div class="admin-nav-foot">
        <a class="admin-mail-link" href="/">${icon("mail")}进入邮箱</a>
        <span>进阶功能 Pro</span>
      </div>
    </aside>
  `;
}

function renderAdminTopbar(user) {
  const userMail = user.email || addressFor(user);
  return `
    <header class="admin-topbar">
      <div class="admin-topbar-title">
        <h1>${escapeHtml(adminSectionTitle())}</h1>
        <span>${escapeHtml(adminSectionSubtitle())}</span>
      </div>
      <div class="admin-topbar-actions">
        <label class="admin-search">
          ${icon("search")}
          <input id="global-search" type="search" value="${escapeHtml(state.search)}" placeholder="搜索账号、域名、日志" autocomplete="off" />
        </label>
        <a class="ghost-button" href="/">${icon("mail")}进入邮箱</a>
        <button class="icon-button" type="button" data-refresh-storage title="检查存储">${icon("refresh-cw", "检查存储")}</button>
        <button class="icon-button" type="button" data-logout title="退出登录">${icon("log-out", "退出登录")}</button>
        <div class="identity compact">
          <div class="avatar">${escapeHtml(user.name.slice(0, 1).toUpperCase())}</div>
          <div class="identity-text">
            <div class="identity-name">${escapeHtml(user.name)}</div>
            <div class="identity-mail">${escapeHtml(userMail)}</div>
          </div>
        </div>
      </div>
    </header>
  `;
}

function adminSectionTitle() {
  return adminNavGroups.flatMap((group) => group.items).find((item) => item.id === state.activeAdminSection)?.label || "概览";
}

function adminSectionSubtitle() {
  return (
    {
      overview: "企业邮箱运行概况、待处理事项和常用入口",
      users: "员工邮箱、角色、容量、状态和密码维护",
      shared: "公共邮箱授权、代发权限和容量管理",
      groups: "邮件组、群发审核和成员规模",
      domains: "域名解析、MX/SPF/DKIM/DMARC 状态",
      security: "MFA、外部邮件标识、DLP 和保留策略",
      audit: "管理员操作、登录、投递和合规审计",
      routing: "入站网关、外发中继、队列与回调",
      storage: "附件上传、网盘链接和对象存储",
      backup: "归档、法律保全、异地备份和灾备目标",
      enterprise: "企业资料、套餐席位、默认容量和品牌设置",
      integrations: "SSO、SCIM、开放 API 和高级应用",
    }[state.activeAdminSection] || "企业邮箱统一管理"
  );
}

function renderAdminSection() {
  const section = state.activeAdminSection;
  if (section === "users") return renderAdminUsersSection();
  if (section === "shared") return renderAdminSharedSection();
  if (section === "groups") return renderAdminGroupsSection();
  if (section === "domains") return renderAdminDomainsSection();
  if (section === "security") return renderAdminSecuritySection();
  if (section === "audit") return renderAdminAuditSection();
  if (section === "routing") return renderAdminRoutingSection();
  if (section === "storage") return renderAdminStorageSection();
  if (section === "backup") return renderAdminBackupSection();
  if (section === "enterprise") return renderAdminEnterpriseSection();
  if (section === "integrations") return renderAdminIntegrationsSection();
  return renderAdminOverviewSection();
}

function renderTopbar(user) {
  const loginUser = authenticatedUser();
  const identityNote =
    user.type === "shared"
      ? `${addressFor(user)} · 登录人 ${loginUser.name}`
      : addressFor(user);
  return `
    <header class="topbar">
      <label class="search-box">
        ${icon("search")}
        <input id="global-search" type="search" value="${escapeHtml(state.search)}" placeholder="搜索邮件、联系人、日程、域名" autocomplete="off" />
      </label>
      <div class="topbar-actions">
        <button class="icon-button" type="button" data-reset-demo title="恢复演示数据">${icon("rotate-ccw", "恢复演示数据")}</button>
        <button class="icon-button" type="button" data-logout title="退出登录">${icon("log-out", "退出登录")}</button>
        <div class="identity">
          <div class="avatar">${escapeHtml(user.name.slice(0, 1).toUpperCase())}</div>
          <div class="identity-text">
            <div class="identity-name">${user.type === "shared" ? "公共邮箱 · " : ""}${escapeHtml(user.name)}</div>
            <div class="identity-mail">${escapeHtml(identityNote)}</div>
          </div>
        </div>
      </div>
    </header>
  `;
}

function renderMailView() {
  const mails = filteredMails();
  if (!mails.some((mail) => mail.id === state.selectedMailId)) {
    state.selectedMailId = mails[0]?.id || "";
  }
  const selected = state.mails.find((mail) => mail.id === state.selectedMailId);
  return `
    <div class="mail-layout">
      <section class="mail-list-pane">
        <div class="mail-toolbar">
          <div class="toolbar-title">
            <h1>${folderLabel(state.activeFolder)}</h1>
            <p>${mails.length} 封邮件 · ${currentUser().department}</p>
          </div>
          <div class="icon-row">
            <button class="icon-button" type="button" data-bulk-read title="全部标为已读">${icon("mail-open", "全部标为已读")}</button>
            <button class="icon-button" type="button" data-open-compose title="写邮件">${icon("square-pen", "写邮件")}</button>
          </div>
        </div>
        <div class="mail-list">
          ${
            mails.length
              ? mails.map(renderMailRow).join("")
              : `<div class="empty-state">当前文件夹没有匹配邮件</div>`
          }
        </div>
      </section>
      <section class="mail-detail-pane">
        ${selected ? renderMailDetail(selected) : `<div class="empty-state">请选择一封邮件</div>`}
      </section>
    </div>
  `;
}

function renderMailRow(mail) {
  return `
    <article class="mail-row ${mail.read ? "" : "unread"} ${mail.id === state.selectedMailId ? "active" : ""}" data-mail-id="${mail.id}">
      <button class="star-button ${mail.starred ? "active" : ""}" type="button" data-toggle-star="${mail.id}" title="${mail.starred ? "取消星标" : "添加星标"}">
        ${icon("star")}
      </button>
      <div class="mail-summary">
        <div class="mail-meta-line">
          <div class="sender">${escapeHtml(mail.fromName)}</div>
          ${mail.priority === "high" ? `<span class="label priority">重要</span>` : ""}
          ${mail.labels.slice(0, 2).map((label) => `<span class="label">${escapeHtml(label)}</span>`).join("")}
        </div>
        <div class="subject">${escapeHtml(mail.subject)}</div>
        <div class="snippet">${escapeHtml(contentToText(mail.body).slice(0, 120))}</div>
      </div>
      <time class="mail-time">${formatDateTime(mail.date)}</time>
    </article>
  `;
}

function renderMailDetail(mail) {
  return `
    <article class="mail-detail">
      <div class="detail-head">
        <div>
          <h2>${escapeHtml(mail.subject)}</h2>
          <div class="sender-card">
            <div class="avatar">${escapeHtml(mail.fromName.slice(0, 1).toUpperCase())}</div>
            <div class="sender-info">
              <strong>${escapeHtml(mail.fromName)}</strong>
              <span>${escapeHtml(mail.from)} 至 ${escapeHtml(mail.to.join(", "))}</span>
              <span>${formatDateTime(mail.date)}</span>
            </div>
          </div>
        </div>
        <div class="icon-row">
          <button class="icon-button" type="button" data-toggle-star="${mail.id}" title="${mail.starred ? "取消星标" : "添加星标"}">${icon("star", "星标")}</button>
          <button class="icon-button" type="button" data-archive-mail="${mail.id}" title="归档">${icon("archive", "归档")}</button>
          <button class="icon-button" type="button" data-open-compose data-reply-to="${mail.id}" title="回复">${icon("reply", "回复")}</button>
        </div>
      </div>
      <div class="body-copy rich-content">${contentToHtml(mail.body)}</div>
      ${
        mail.attachments.length
          ? `<div class="attachment-row">${mail.attachments
              .map((file) => {
                const url = attachmentUrl(file);
                const name = attachmentName(file);
                const delivery = attachmentDelivery(file);
                const label = delivery === "drive" ? "网盘" : "附件";
                return url
                  ? `<a class="attachment ${delivery}" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${icon(delivery === "drive" ? "cloud" : "paperclip")} <span>${escapeHtml(name)}</span><small>${label}</small></a>`
                  : `<span class="attachment">${icon("paperclip")} <span>${escapeHtml(name)}</span><small>${label}</small></span>`;
              })
              .join("")}</div>`
          : ""
      }
      <form class="quick-reply" data-quick-reply="${mail.id}">
        ${renderRichEditor("quick-reply-body", {
          id: `quick-reply-${mail.id}`,
          placeholder: "快速回复",
          minHeight: 120,
          compact: true,
        })}
        <div>
          <button class="text-button" type="submit">${icon("send")}发送回复</button>
        </div>
      </form>
    </article>
  `;
}

function renderComposeModal() {
  const reply = state.replyToId ? state.mails.find((mail) => mail.id === state.replyToId) : null;
  const replyBody = reply
    ? `<p><br></p><p>---- 原邮件 ----</p>${contentToHtml(reply.body)}`
    : state.settings.signatureHtml;
  return `
    <section class="compose-modal" aria-label="写邮件">
      <div class="compose-head">
        <strong>${reply ? "回复邮件" : "新邮件"}</strong>
        <button class="icon-button" type="button" data-close-compose title="关闭">${icon("x", "关闭")}</button>
      </div>
      <form data-compose-form>
        <div class="compose-body">
          <input name="to" value="${reply ? escapeHtml(reply.from) : ""}" placeholder="收件人，多个地址用逗号分隔" required />
          <input name="cc" placeholder="抄送" />
          <input name="subject" value="${reply ? escapeHtml(`回复：${reply.subject}`) : ""}" placeholder="主题" required />
          ${renderRecipientHints()}
          <div class="compose-options">
            <label><input type="checkbox" name="important" /> 重要</label>
            <label><input type="checkbox" name="receipt" /> 已读回执</label>
            <label><input type="checkbox" name="encrypted" ${state.settings.mailEncryption ? "checked" : ""} /> 加密发送</label>
          </div>
          ${renderRichEditor("compose-body", {
            id: "compose-body",
            value: replyBody,
            placeholder: "邮件正文",
            minHeight: 260,
          })}
          <input name="attachments" type="hidden" value="" />
          ${renderUploadDropzone("compose-attachments", "附件上传", "支持合同、表格、图片、压缩包等文件")}
          ${renderDriveTools()}
          <input class="sr-only" id="compose-files" name="files" type="file" multiple data-file-input />
        </div>
        <div class="compose-foot">
          <button class="text-button" type="submit">${icon("send")}发送</button>
          <div class="icon-row">
            <label class="icon-button" for="compose-files" title="添加附件">${icon("paperclip", "添加附件")}</label>
            <button class="icon-button" type="button" data-save-draft title="保存草稿">${icon("save", "保存草稿")}</button>
          </div>
        </div>
      </form>
    </section>
  `;
}

function renderDriveTools() {
  return `
    <div class="drive-tools">
      <div>
        <strong>网盘发送</strong>
        <span>超过 ${state.settings.maxAttachmentMb} MB 的文件自动转为分享链接，发送时会附在正文末尾。</span>
      </div>
      <div class="icon-row">
        <button class="ghost-button" type="button" data-create-compose-shares>${icon("link")}创建链接</button>
        <button class="ghost-button" type="button" data-insert-compose-shares>${icon("file-up")}插入正文</button>
      </div>
    </div>
  `;
}

function renderUploadDropzone(id, title, description) {
  return `
    <div class="upload-zone" data-upload-zone="${escapeHtml(id)}">
      <label class="upload-box">
        ${icon("cloud-upload")}
        <span>${escapeHtml(title)}</span>
        <small>${escapeHtml(description)}</small>
        <input class="sr-only" type="file" multiple data-upload-input="${escapeHtml(id)}" />
      </label>
      <div class="upload-list" data-upload-list="${escapeHtml(id)}">${renderUploadList(state.uploads.slice(0, 8))}</div>
    </div>
  `;
}

function renderRecipientHints() {
  return `
    <div class="recipient-hints" aria-label="常用联系人">
      ${state.users
        .slice(0, 5)
        .map(
          (user) => `
            <button type="button" class="recipient-chip" data-recipient="${escapeHtml(addressFor(user))}">
              <span>${escapeHtml(user.name)}</span>
              <small>${escapeHtml(addressFor(user))}</small>
            </button>
          `,
        )
        .join("")}
      ${state.groups
        .slice(0, 2)
        .map(
          (group) => `
            <button type="button" class="recipient-chip" data-recipient="${escapeHtml(group.address)}">
              <span>${escapeHtml(group.name)}</span>
              <small>${escapeHtml(group.address)}</small>
            </button>
          `,
        )
        .join("")}
      ${(state.sharedMailboxes || [])
        .slice(0, 2)
        .map(
          (mailbox) => `
            <button type="button" class="recipient-chip" data-recipient="${escapeHtml(addressFor(mailbox))}">
              <span>公共 · ${escapeHtml(mailbox.name)}</span>
              <small>${escapeHtml(addressFor(mailbox))}</small>
            </button>
          `,
        )
        .join("")}
    </div>
  `;
}

function renderCalendarView() {
  const week = weekDates(state.selectedDate);
  const visibleEvents = calendarEvents();
  return `
    <section class="workspace-pane">
      <div class="workspace-toolbar">
        <div>
          <h1>HR 日历</h1>
          <p>${formatDay(week[0])} - ${formatDay(week[6])} · ${visibleEvents.length} 项安排</p>
        </div>
        <div class="icon-row">
          <button class="icon-button" type="button" data-shift-week="-7" title="上一周">${icon("chevron-left", "上一周")}</button>
          <input type="date" value="${state.selectedDate}" data-calendar-date />
          <button class="icon-button" type="button" data-shift-week="7" title="下一周">${icon("chevron-right", "下一周")}</button>
        </div>
      </div>
      <div class="workspace-body">
        <div class="metric-grid">
          <div class="metric"><strong>${visibleEvents.filter((item) => item.type === "interview").length}</strong><span>面试安排</span></div>
          <div class="metric"><strong>${visibleEvents.filter((item) => item.department === "HR").length}</strong><span>HR 事项</span></div>
          <div class="metric"><strong>${new Set(visibleEvents.map((item) => item.ownerId)).size}</strong><span>关联成员</span></div>
          <div class="metric"><strong>${visibleEvents.filter((item) => item.type === "deadline").length}</strong><span>截止事项</span></div>
        </div>
        <div class="split-grid">
          <div class="calendar-grid">
            ${week.map((date) => renderDayColumn(date, visibleEvents.filter((event) => event.date === date))).join("")}
          </div>
          <aside class="panel">
            <h2>新增工作安排</h2>
            ${renderEventForm()}
          </aside>
        </div>
      </div>
    </section>
  `;
}

function calendarEvents() {
  const query = state.search.trim().toLowerCase();
  const user = authenticatedUser();
  return state.events
    .filter((event) => {
      if (state.calendarScope === "mine") return event.ownerId === user.id;
      if (user.role === "hr" || user.role === "admin") return event.visibility !== "private" || event.ownerId === user.id;
      return event.ownerId === user.id || event.visibility === "team";
    })
    .filter((event) => {
      if (!query) return true;
      const owner = userById(event.ownerId);
      return [event.title, event.department, event.location, owner.name].join(" ").toLowerCase().includes(query);
    })
    .sort((a, b) => `${a.date} ${a.start}`.localeCompare(`${b.date} ${b.start}`));
}

function renderDayColumn(date, events) {
  return `
    <section class="day-column">
      <div class="day-head">
        ${formatDay(date)}
        <span>${events.length} 项</span>
      </div>
      <div class="event-list">
        ${
          events.length
            ? events.map(renderEventCard).join("")
            : `<div class="event-meta">无安排</div>`
        }
      </div>
    </section>
  `;
}

function renderEventCard(event) {
  const owner = userById(event.ownerId);
  return `
    <article class="event-card ${event.type}">
      <div class="event-time">${event.start} - ${event.end}</div>
      <div class="event-title">${escapeHtml(event.title)}</div>
      <div class="event-meta">${escapeHtml(owner.name)} · ${escapeHtml(event.department)}</div>
      <div class="event-meta">${escapeHtml(event.location)} · ${escapeHtml(event.visibility === "hr" ? "HR 可见" : event.visibility === "team" ? "团队可见" : "私密")}</div>
      ${event.description ? `<div class="event-meta">${escapeHtml(contentToText(event.description).slice(0, 64))}</div>` : ""}
    </article>
  `;
}

function renderEventForm() {
  return `
    <form class="form-grid" data-event-form>
      <div class="field full">
        <label for="event-title">标题</label>
        <input id="event-title" name="title" required placeholder="例如：候选人终面" />
      </div>
      <div class="field">
        <label for="event-owner">成员</label>
        <select id="event-owner" name="ownerId">
          ${state.users.map((user) => `<option value="${user.id}">${escapeHtml(user.name)} · ${escapeHtml(user.department)}</option>`).join("")}
        </select>
      </div>
      <div class="field">
        <label for="event-type">类型</label>
        <select id="event-type" name="type">
          <option value="meeting">会议</option>
          <option value="interview">面试</option>
          <option value="deadline">截止</option>
          <option value="shift">值班</option>
        </select>
      </div>
      <div class="field">
        <label for="event-date">日期</label>
        <input id="event-date" type="date" name="date" value="${state.selectedDate}" required />
      </div>
      <div class="field">
        <label for="event-start">开始</label>
        <input id="event-start" type="time" name="start" value="09:00" required />
      </div>
      <div class="field">
        <label for="event-end">结束</label>
        <input id="event-end" type="time" name="end" value="10:00" required />
      </div>
      <div class="field">
        <label for="event-visibility">可见范围</label>
        <select id="event-visibility" name="visibility">
          <option value="hr">HR 可见</option>
          <option value="team">团队可见</option>
          <option value="private">私密</option>
        </select>
      </div>
      <div class="field full">
        <label for="event-location">地点</label>
        <input id="event-location" name="location" placeholder="会议室或线上会议" />
      </div>
      <div class="full">
        ${renderRichEditor("event-description", {
          id: "event-description",
          label: "说明",
          placeholder: "会议议程、面试备注或交接事项",
          minHeight: 130,
          compact: true,
        })}
      </div>
      <div class="full">
        <button class="text-button" type="submit">${icon("calendar-plus")}添加日程</button>
      </div>
    </form>
  `;
}

function renderAdminView() {
  return renderAdminOverviewSection();
}

function renderAdminOverviewSection() {
  const activeUsers = state.users.filter((user) => user.status === "active").length;
  const securedDomains = state.domains.filter((domain) => domain.mx && domain.spf && domain.dkim && domain.dmarc).length;
  return `
    <section class="admin-section">
      <div class="admin-hero">
        <div>
          <h2>企业邮箱控制台</h2>
          <p>统一管理账号、域名、安全策略、审计合规和邮箱基础设施。</p>
          <div class="admin-hero-actions">
            <button class="text-button" type="button" data-admin-section="users">${icon("user-plus")}分配账号</button>
            <button class="ghost-button" type="button" data-admin-section="domains">${icon("globe-2")}检查域名</button>
          </div>
        </div>
        <div class="admin-hero-status">
          <strong>${escapeHtml(state.tenant.edition)}</strong>
          <span>到期 ${escapeHtml(state.tenant.expiresAt)} · 已用 ${state.tenant.usedSeats}/${state.tenant.licenseSeats}</span>
          <progress value="${state.tenant.usedSeats}" max="${state.tenant.licenseSeats}"></progress>
        </div>
      </div>
      <div class="metric-grid admin-metrics">
        <div class="metric"><strong>${state.domains.length}</strong><span>企业域名</span></div>
        <div class="metric"><strong>${activeUsers}</strong><span>启用账号</span></div>
        <div class="metric"><strong>${state.groups.length}</strong><span>邮件组</span></div>
        <div class="metric"><strong>${securedDomains}/${state.domains.length}</strong><span>安全记录完整</span></div>
      </div>
      <div class="admin-dashboard-grid">
        <div class="panel admin-panel-wide">
          <h2>待处理事项</h2>
          <div class="settings-list">
            <div class="setting-row"><div><strong>还剩 ${state.tenant.licenseSeats - state.tenant.usedSeats} 个账号可分配</strong><span>添加或导入员工通讯录，分配邮箱账号。</span></div><button class="ghost-button" type="button" data-admin-section="users">前往账号管理</button></div>
            <div class="setting-row"><div><strong>ops.acme.cn DKIM 待配置</strong><span>补齐 DKIM 可提升外发到客户邮箱的送达率。</span></div><button class="ghost-button" type="button" data-admin-section="domains">查看解析</button></div>
            <div class="setting-row"><div><strong>归档审计队列 ${state.mailRouting.queueDepth}</strong><span>队列正常，建议保持 DLP 和审计导出开启。</span></div>${statusPill("good", "稳定")}</div>
          </div>
        </div>
        <div class="panel">
          <h2>企业信息</h2>
          ${renderTenantPanel()}
        </div>
        <div class="panel">
          <h2>服务健康</h2>
          ${renderServiceHealth()}
        </div>
        <div class="panel">
          <h2>常用功能</h2>
          ${renderAdminQuickActions()}
        </div>
      </div>
    </section>
  `;
}

function renderAdminQuickActions() {
  const actions = [
    ["users", "账号管理", "user-round-plus"],
    ["domains", "域名解析", "globe-2"],
    ["audit", "数据统计", "chart-column"],
    ["backup", "邮件归档", "archive"],
    ["security", "IP 登录限制", "badge-alert"],
    ["storage", "对象存储", "database"],
  ];
  return `
    <div class="admin-action-grid">
      ${actions
        .map(
          ([section, label, iconName]) => `
            <button class="admin-action" type="button" data-admin-section="${section}">
              ${icon(iconName)}
              <span>${label}</span>
            </button>
          `,
        )
        .join("")}
    </div>
  `;
}

function renderAdminUsersSection() {
  return `
    <section class="admin-section">
      <div class="admin-two-column">
        <div class="panel admin-panel-wide">
          <h2>账号管理</h2>
          ${renderUserTable()}
        </div>
        <div class="panel">
          <h2>新增账号</h2>
          ${renderUserForm()}
        </div>
      </div>
    </section>
  `;
}

function renderAdminSharedSection() {
  return `
    <section class="admin-section">
      <div class="admin-two-column">
        <div class="panel admin-panel-wide">
          <h2>公共邮箱</h2>
          ${renderSharedMailboxTable()}
        </div>
        <div class="panel">
          <h2>新增公共邮箱</h2>
          ${renderSharedMailboxForm()}
        </div>
      </div>
    </section>
  `;
}

function renderAdminGroupsSection() {
  return `
    <section class="admin-section">
      <div class="panel">
        <h2>邮件组</h2>
        ${renderGroupTable()}
      </div>
    </section>
  `;
}

function renderAdminDomainsSection() {
  return `
    <section class="admin-section">
      <div class="admin-two-column">
        <div class="panel admin-panel-wide">
          <h2>域名与 DNS</h2>
          ${renderDomainTable()}
        </div>
        <div class="panel">
          <h2>新增域名</h2>
          ${renderDomainForm()}
        </div>
      </div>
    </section>
  `;
}

function renderAdminSecuritySection() {
  return `
    <section class="admin-section">
      <div class="admin-two-column">
        <div class="panel">
          <h2>安全策略</h2>
          ${renderSecuritySettings()}
        </div>
        <div class="panel">
          <h2>合规策略</h2>
          ${renderCompliancePanel()}
        </div>
      </div>
    </section>
  `;
}

function renderAdminAuditSection() {
  return `
    <section class="admin-section">
      <div class="admin-two-column">
        <div class="panel admin-panel-wide">
          <h2>审计日志</h2>
          <div class="user-list">${renderAuditLogs()}</div>
        </div>
        <div class="panel">
          <h2>统计摘要</h2>
          <div class="settings-list">
            <div class="setting-row"><div><strong>管理员操作</strong><span>${state.auditLogs?.length || 0} 条近期记录</span></div>${statusPill("good", "已留痕")}</div>
            <div class="setting-row"><div><strong>登录失败防护</strong><span>连续失败后进入风控队列</span></div>${statusPill("good", "启用")}</div>
            <div class="setting-row"><div><strong>导出审计</strong><span>支持按账号、IP、动作、时间范围检索</span></div>${statusPill(state.settings.auditExport ? "good" : "warn", state.settings.auditExport ? "启用" : "关闭")}</div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderAdminRoutingSection() {
  return `
    <section class="admin-section">
      <div class="admin-two-column">
        <div class="panel">
          <h2>邮件路由</h2>
          ${renderRoutingPanel()}
        </div>
        <div class="panel">
          <h2>服务健康</h2>
          ${renderServiceHealth()}
        </div>
      </div>
    </section>
  `;
}

function renderAdminStorageSection() {
  return `
    <section class="admin-section">
      <div class="admin-two-column">
        <div class="panel">
          <h2>对象存储</h2>
          ${renderStoragePanel()}
        </div>
        <div class="panel admin-panel-wide">
          <h2>上传记录</h2>
          ${renderUploadHistory()}
        </div>
      </div>
    </section>
  `;
}

function renderAdminBackupSection() {
  return `
    <section class="admin-section">
      <div class="admin-two-column">
        <div class="panel">
          <h2>备份与灾备</h2>
          ${renderBackupPanel()}
        </div>
        <div class="panel">
          <h2>归档与保全</h2>
          ${renderCompliancePanel()}
        </div>
      </div>
    </section>
  `;
}

function renderAdminEnterpriseSection() {
  return `
    <section class="admin-section">
      <div class="admin-two-column">
        <div class="panel">
          <h2>租户与许可</h2>
          ${renderTenantPanel()}
        </div>
        <div class="panel">
          <h2>企业默认项</h2>
          ${renderEnterpriseDefaults()}
        </div>
      </div>
    </section>
  `;
}

function renderAdminIntegrationsSection() {
  return `
    <section class="admin-section">
      <div class="admin-two-column">
        <div class="panel">
          <h2>SSO 与开放 API</h2>
          ${renderIntegrationPanel()}
        </div>
        <div class="panel">
          <h2>高级应用</h2>
          <div class="settings-list">
            <div class="setting-row"><div><strong>AI 邮件安全网关</strong><span>基于内容和行为识别异常邮件。</span></div>${statusPill("good", "上线")}</div>
            <div class="setting-row"><div><strong>智能翻译与回复</strong><span>可按部门逐步开放。</span></div>${statusPill("warn", "试用")}</div>
            <div class="setting-row"><div><strong>企业微信/钉钉同步</strong><span>组织和日历待接入。</span></div>${statusPill("warn", "待配置")}</div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderEnterpriseDefaults() {
  return `
    <div class="settings-list">
      <div class="field">
        <label for="admin-brand-name">产品名称</label>
        <input id="admin-brand-name" data-setting-text="brandName" value="${escapeHtml(state.settings.brandName)}" />
      </div>
      <div class="setting-row">
        <div><strong>默认邮箱容量</strong><span data-setting-value="defaultQuotaGb" data-unit="GB">${state.settings.defaultQuotaGb} GB</span></div>
        <input type="range" min="5" max="100" step="5" value="${state.settings.defaultQuotaGb}" data-setting-range="defaultQuotaGb" data-min="5" data-max="100" />
      </div>
      <div class="setting-row">
        <div><strong>会话有效期</strong><span data-setting-value="sessionHours" data-unit="小时">${state.settings.sessionHours} 小时</span></div>
        <input type="range" min="1" max="24" step="1" value="${state.settings.sessionHours}" data-setting-range="sessionHours" data-min="1" data-max="24" />
      </div>
      <div class="setting-row">
        <div><strong>密码轮换</strong><span data-setting-value="passwordRotationDays" data-unit="天">${state.settings.passwordRotationDays} 天</span></div>
        <input type="range" min="30" max="365" step="30" value="${state.settings.passwordRotationDays}" data-setting-range="passwordRotationDays" data-min="30" data-max="365" />
      </div>
      <button class="ghost-button" type="button" data-save-settings>${icon("save")}保存设置</button>
    </div>
  `;
}

function renderTenantPanel() {
  const tenant = state.tenant;
  return `
    <div class="settings-list">
      <div class="setting-row"><div><strong>${escapeHtml(tenant.companyName)}</strong><span>${escapeHtml(tenant.edition)} · ${escapeHtml(tenant.dataRegion)}</span></div>${statusPill("good", "已订阅")}</div>
      <div class="setting-row"><div><strong>账号席位</strong><span>${tenant.usedSeats}/${tenant.licenseSeats} 已使用</span></div><progress value="${tenant.usedSeats}" max="${tenant.licenseSeats}"></progress></div>
      <div class="setting-row"><div><strong>到期时间</strong><span>${escapeHtml(tenant.expiresAt)} · SLA ${escapeHtml(tenant.supportSla)}</span></div>${icon("badge-check")}</div>
      <div class="setting-row"><div><strong>登录入口</strong><span>${escapeHtml(tenant.loginUrl)}</span></div>${icon("external-link")}</div>
    </div>
  `;
}

function renderServiceHealth() {
  return `
    <div class="health-grid">
      ${state.serviceHealth
        .map(
          (item) => `
            <div class="health-item">
              <div>
                <strong>${escapeHtml(item.name)}</strong>
                <span>${escapeHtml(item.latency)} · ${escapeHtml(item.uptime)}</span>
              </div>
              ${statusPill(item.status, item.status === "good" ? "正常" : "排队")}
            </div>
          `,
        )
        .join("")}
    </div>
  `;
}

function renderRoutingPanel() {
  const routing = state.mailRouting;
  return `
    <div class="settings-list">
      <div class="setting-row"><div><strong>入站网关</strong><span>${escapeHtml(routing.inboundHost)}</span></div>${statusPill("good", "MX")}</div>
      <div class="setting-row"><div><strong>外发中继</strong><span>${escapeHtml(routing.outboundHost)} · ${escapeHtml(routing.outboundIpPool)}</span></div>${statusPill("good", "SMTP")}</div>
      <div class="setting-row"><div><strong>TLS 模式</strong><span>${escapeHtml(routing.tlsMode)}</span></div>${statusPill(state.settings.forceTls ? "good" : "warn", state.settings.forceTls ? "强制" : "兼容")}</div>
      <div class="setting-row"><div><strong>队列深度</strong><span>${routing.queueDepth} 封待投递 · 垃圾阈值 ${routing.spamScore}</span></div>${statusPill(routing.queueDepth < 50 ? "good" : "warn", routing.queueDepth < 50 ? "稳定" : "拥堵")}</div>
      <div class="setting-row"><div><strong>事件回调</strong><span>${escapeHtml(routing.webhookUrl)}</span></div>${icon("webhook")}</div>
    </div>
  `;
}

function renderIntegrationPanel() {
  return `
    <div class="settings-list">
      ${renderSwitch("ssoEnabled", "企业 SSO", "支持 SAML/OIDC，统一身份登录和离职禁用")}
      ${renderSwitch("apiAccess", "开放 API", "用户、域名、邮件审计、日历和投递事件接口")}
      <div class="setting-row"><div><strong>API Endpoint</strong><span>${escapeHtml(state.tenant.apiBaseUrl)}</span></div>${statusPill("good", "启用")}</div>
      <div class="setting-row"><div><strong>SCIM 同步</strong><span>组织架构、部门和用户生命周期</span></div>${statusPill("good", "每 15 分钟")}</div>
    </div>
  `;
}

function renderCompliancePanel() {
  return `
    <div class="settings-list">
      ${renderSwitch("legalHold", "法律保全", "命中保全范围的邮件不可被永久删除")}
      ${renderSwitch("auditExport", "审计导出", "管理员操作、投递事件和搜索行为留痕")}
      <div class="setting-row">
        <div><strong>归档年限</strong><span data-setting-value="archiveYears" data-unit="年">${state.settings.archiveYears} 年</span></div>
        <input type="range" min="1" max="10" step="1" value="${state.settings.archiveYears}" data-setting-range="archiveYears" data-min="1" data-max="10" />
      </div>
      <div class="setting-row"><div><strong>DLP 模型</strong><span>身份证、薪资、合同、公章、客户资料</span></div>${statusPill(state.settings.dlp ? "good" : "warn", state.settings.dlp ? "拦截" : "仅记录")}</div>
    </div>
  `;
}

function renderBackupPanel() {
  return `
    <div class="settings-list">
      ${renderSwitch("backupEnabled", "异地备份", "邮件、联系人、日历和审计日志增量备份")}
      <div class="setting-row">
        <div><strong>RPO</strong><span data-setting-value="backupRpoMinutes" data-unit="分钟">${state.settings.backupRpoMinutes} 分钟</span></div>
        <input type="range" min="5" max="60" step="5" value="${state.settings.backupRpoMinutes}" data-setting-range="backupRpoMinutes" data-min="5" data-max="60" />
      </div>
      <div class="setting-row">
        <div><strong>RTO</strong><span data-setting-value="backupRtoMinutes" data-unit="分钟">${state.settings.backupRtoMinutes} 分钟</span></div>
        <input type="range" min="15" max="240" step="15" value="${state.settings.backupRtoMinutes}" data-setting-range="backupRtoMinutes" data-min="15" data-max="240" />
      </div>
      <div class="setting-row"><div><strong>最近备份</strong><span>2026-06-09 22:45 · 校验通过</span></div>${statusPill("good", "可恢复")}</div>
    </div>
  `;
}

function renderStoragePanel() {
  return `
    <div class="settings-list">
      <div class="setting-row"><div><strong>当前存储</strong><span>${escapeHtml(state.settings.storageProvider === "tencent-cos" ? "腾讯云 COS" : "本地存储")}</span></div>${statusPill(state.settings.storageProvider === "tencent-cos" ? "warn" : "good", state.settings.storageProvider === "tencent-cos" ? "需环境变量" : "可用")}</div>
      <div class="field">
        <label for="storage-provider">存储提供商</label>
        <select id="storage-provider" data-setting-text="storageProvider">
          <option value="local" ${state.settings.storageProvider === "local" ? "selected" : ""}>本地存储</option>
          <option value="tencent-cos" ${state.settings.storageProvider === "tencent-cos" ? "selected" : ""}>腾讯云 COS</option>
        </select>
      </div>
      <div class="field">
        <label for="upload-endpoint">上传接口</label>
        <input id="upload-endpoint" data-setting-text="uploadEndpoint" value="${escapeHtml(state.settings.uploadEndpoint)}" />
      </div>
      <div class="field">
        <label for="cos-bucket">COS Bucket</label>
        <input id="cos-bucket" data-setting-text="cosBucket" value="${escapeHtml(state.settings.cosBucket)}" />
      </div>
      <div class="field">
        <label for="cos-region">COS Region</label>
        <input id="cos-region" data-setting-text="cosRegion" value="${escapeHtml(state.settings.cosRegion)}" />
      </div>
      <div class="field">
        <label for="cos-public-base">COS 访问域名</label>
        <input id="cos-public-base" data-setting-text="cosPublicBaseUrl" value="${escapeHtml(state.settings.cosPublicBaseUrl)}" placeholder="https://cdn.example.com" />
      </div>
      <button class="ghost-button" type="button" data-refresh-storage>${icon("refresh-cw")}检查存储</button>
    </div>
  `;
}

function renderUploadHistory() {
  return `
    <div class="upload-history">
      ${renderUploadList(state.uploads.slice(0, 8))}
    </div>
  `;
}

function renderDomainTable() {
  return `
    <table class="table">
      <thead>
        <tr>
          <th>域名</th>
          <th>状态</th>
          <th>账号</th>
          <th>MX</th>
          <th>SPF</th>
          <th>DKIM</th>
          <th>DMARC</th>
        </tr>
      </thead>
      <tbody>
        ${state.domains
          .map(
            (domain) => `
              <tr>
                <td><strong>${escapeHtml(domain.name)}</strong>${domain.primary ? " · 主域名" : ""}</td>
                <td>${statusPill(domain.status === "active" ? "good" : "warn", domain.status === "active" ? "已启用" : "待验证")}</td>
                <td>${domain.users}</td>
                <td>${statusPill(domain.mx ? "good" : "bad", domain.mx ? "通过" : "缺失")}</td>
                <td>${statusPill(domain.spf ? "good" : "bad", domain.spf ? "通过" : "缺失")}</td>
                <td>${statusPill(domain.dkim ? "good" : "warn", domain.dkim ? "通过" : "待配置")}</td>
                <td>${statusPill(domain.dmarc ? "good" : "warn", domain.dmarc ? "通过" : "待配置")}</td>
              </tr>
            `,
          )
          .join("")}
      </tbody>
    </table>
  `;
}

function renderDomainForm() {
  return `
    <form class="form-grid" data-domain-form>
      <div class="field full">
        <label for="domain-name">域名</label>
        <input id="domain-name" name="name" placeholder="example.com" required />
      </div>
      <div class="field full">
        <label for="domain-status">状态</label>
        <select id="domain-status" name="status">
          <option value="pending">待验证</option>
          <option value="active">已启用</option>
        </select>
      </div>
      <div class="full">
        <button class="text-button" type="submit">${icon("globe-2")}添加域名</button>
      </div>
    </form>
  `;
}

function renderUserTable() {
  const query = state.search.trim().toLowerCase();
  const users = state.users.filter((user) => {
    if (!query) return true;
    return [user.name, user.mailbox, addressFor(user), user.department, roleLabel(user.role)].join(" ").toLowerCase().includes(query);
  });
  return `
    <table class="table">
      <thead>
        <tr>
          <th>姓名</th>
          <th>邮箱</th>
          <th>部门</th>
          <th>角色</th>
          <th>容量</th>
          <th>MFA</th>
          <th>状态</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        ${users
          .map(
            (user) => `
              <tr>
                <td><strong>${escapeHtml(user.name)}</strong></td>
                <td>${escapeHtml(addressFor(user))}</td>
                <td>${escapeHtml(user.department)}</td>
                <td>${roleLabel(user.role)}</td>
                <td>${user.usedGb}/${user.quotaGb} GB</td>
                <td>${statusPill(user.mfa ? "good" : "warn", user.mfa ? "已启用" : "未启用")}</td>
                <td>${statusPill(user.status === "active" ? "good" : "bad", user.status === "active" ? "启用" : "停用")}</td>
                <td>
                  <div class="table-actions">
                    <button class="icon-button" type="button" data-edit-user="${escapeHtml(user.id)}" title="编辑用户">${icon("square-pen", "编辑用户")}</button>
                    <button class="icon-button" type="button" data-reset-user-password="${escapeHtml(user.id)}" title="重置密码">${icon("key-round", "重置密码")}</button>
                    <button class="icon-button" type="button" data-toggle-user-status="${escapeHtml(user.id)}" title="${user.status === "active" ? "停用账号" : "启用账号"}">
                      ${icon(user.status === "active" ? "user-x" : "user-check", user.status === "active" ? "停用账号" : "启用账号")}
                    </button>
                  </div>
                </td>
              </tr>
            `,
          )
          .join("")}
      </tbody>
    </table>
  `;
}

function renderUserEditModal() {
  const user = state.users.find((item) => item.id === state.editingUserId);
  if (!user) return "";
  const address = addressFor(user);
  return `
    <section class="dialog-overlay" aria-label="编辑用户邮箱">
      <form class="dialog-panel user-edit-dialog" data-user-edit-form data-user-id="${escapeHtml(user.id)}">
        <div class="dialog-head">
          <div>
            <strong>编辑用户</strong>
            <span>${escapeHtml(address)}</span>
          </div>
          <button class="icon-button" type="button" data-close-user-edit title="关闭">${icon("x", "关闭")}</button>
        </div>
        <div class="dialog-body form-grid">
          <div class="field">
            <label for="edit-user-name">姓名</label>
            <input id="edit-user-name" name="name" value="${escapeHtml(user.name)}" required />
          </div>
          <div class="field">
            <label for="edit-user-department">部门</label>
            <input id="edit-user-department" name="department" value="${escapeHtml(user.department)}" required />
          </div>
          <div class="field">
            <label for="edit-user-mailbox">邮箱前缀</label>
            <input id="edit-user-mailbox" name="mailbox" value="${escapeHtml(user.mailbox)}" pattern="[a-zA-Z0-9._-]+" required />
          </div>
          <div class="field">
            <label for="edit-user-domain">域名</label>
            <select id="edit-user-domain" name="domainId">
              ${state.domains
                .map(
                  (domain) => `
                    <option value="${domain.id}" ${domain.id === user.domainId ? "selected" : ""}>
                      ${escapeHtml(domain.name)}
                    </option>
                  `,
                )
                .join("")}
            </select>
          </div>
          <div class="field">
            <label for="edit-user-role">角色</label>
            <select id="edit-user-role" name="role">
              <option value="user" ${user.role === "user" ? "selected" : ""}>成员</option>
              <option value="hr" ${user.role === "hr" ? "selected" : ""}>HR</option>
              <option value="admin" ${user.role === "admin" ? "selected" : ""}>管理员</option>
            </select>
          </div>
          <div class="field">
            <label for="edit-user-status">账号状态</label>
            <select id="edit-user-status" name="status">
              <option value="active" ${user.status === "active" ? "selected" : ""}>启用</option>
              <option value="disabled" ${user.status === "disabled" ? "selected" : ""}>停用</option>
            </select>
          </div>
          <div class="field">
            <label for="edit-user-quota">邮箱容量 GB</label>
            <input id="edit-user-quota" name="quotaGb" type="number" min="1" value="${escapeHtml(user.quotaGb)}" required />
          </div>
          <div class="field">
            <label>已使用容量</label>
            <div class="readonly-field">${escapeHtml(user.usedGb)} GB</div>
          </div>
          <label class="checkbox-line full">
            <input type="checkbox" name="mfa" ${user.mfa ? "checked" : ""} />
            <span>启用 MFA 二次验证</span>
          </label>
          <p class="form-note full">保存后会更新通讯录、邮件地址引用、日历归属和后台审计；如果修改域名，域名账号数会同步调整。</p>
        </div>
        <div class="dialog-foot">
          <button class="ghost-button" type="button" data-reset-user-password="${escapeHtml(user.id)}">${icon("key-round")}重置密码</button>
          <div class="icon-row">
            <button class="ghost-button" type="button" data-close-user-edit>取消</button>
            <button class="text-button" type="submit">${icon("save")}保存修改</button>
          </div>
        </div>
      </form>
    </section>
  `;
}

function renderUserForm() {
  return `
    <form class="form-grid" data-user-form>
      <div class="field">
        <label for="user-name">姓名</label>
        <input id="user-name" name="name" required placeholder="员工姓名" />
      </div>
      <div class="field">
        <label for="user-mailbox">邮箱前缀</label>
        <input id="user-mailbox" name="mailbox" pattern="[a-zA-Z0-9._-]+" required placeholder="name" />
      </div>
      <div class="field">
        <label for="user-domain">域名</label>
        <select id="user-domain" name="domainId">
          ${state.domains.map((domain) => `<option value="${domain.id}">${escapeHtml(domain.name)}</option>`).join("")}
        </select>
      </div>
      <div class="field">
        <label for="user-department">部门</label>
        <input id="user-department" name="department" required placeholder="部门" />
      </div>
      <div class="field">
        <label for="user-role">角色</label>
        <select id="user-role" name="role">
          <option value="user">成员</option>
          <option value="hr">HR</option>
          <option value="admin">管理员</option>
        </select>
      </div>
      <div class="field">
        <label for="user-quota">容量 GB</label>
        <input id="user-quota" name="quotaGb" type="number" min="1" value="${state.settings.defaultQuotaGb}" />
      </div>
      <div class="full">
        <button class="text-button" type="submit">${icon("user-plus")}创建邮箱</button>
      </div>
    </form>
  `;
}

function renderSharedMailboxTable() {
  const mailboxes = state.sharedMailboxes || [];
  return `
    <table class="table">
      <thead>
        <tr>
          <th>公共邮箱</th>
          <th>授权成员</th>
          <th>容量</th>
          <th>状态</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        ${mailboxes
          .map((mailbox) => {
            const delegates =
              mailbox.delegates
                .map((id) => state.users.find((user) => user.id === id)?.name)
                .filter(Boolean)
                .join("、") || "未授权";
            return `
              <tr>
                <td><strong>${escapeHtml(mailbox.name)}</strong><br><span>${escapeHtml(addressFor(mailbox))}</span></td>
                <td>${escapeHtml(delegates)}</td>
                <td>${mailbox.usedGb}/${mailbox.quotaGb} GB</td>
                <td>${statusPill(mailbox.status === "active" ? "good" : "bad", mailbox.status === "active" ? "启用" : "停用")}</td>
                <td>
                  <button class="icon-button" type="button" data-edit-shared-mailbox="${escapeHtml(mailbox.id)}" title="授权设置">${icon("users-round", "授权设置")}</button>
                </td>
              </tr>
            `;
          })
          .join("")}
      </tbody>
    </table>
  `;
}

function renderSharedMailboxForm() {
  return `
    <form class="form-grid" data-shared-mailbox-form>
      <div class="field">
        <label for="shared-name">名称</label>
        <input id="shared-name" name="name" required placeholder="如 客服公共邮箱" />
      </div>
      <div class="field">
        <label for="shared-mailbox">邮箱前缀</label>
        <input id="shared-mailbox" name="mailbox" pattern="[a-zA-Z0-9._-]+" required placeholder="service" />
      </div>
      <div class="field">
        <label for="shared-domain">域名</label>
        <select id="shared-domain" name="domainId">
          ${state.domains.map((domain) => `<option value="${domain.id}">${escapeHtml(domain.name)}</option>`).join("")}
        </select>
      </div>
      <div class="field">
        <label for="shared-quota">容量 GB</label>
        <input id="shared-quota" name="quotaGb" type="number" min="1" value="100" />
      </div>
      <div class="field full">
        <label>授权成员</label>
        ${renderDelegateCheckboxes([])}
      </div>
      <label class="checkbox-line full">
        <input type="checkbox" name="allowSendAs" checked />
        <span>允许授权成员以公共邮箱身份发信</span>
      </label>
      <div class="full">
        <button class="text-button" type="submit">${icon("mail-plus")}创建公共邮箱</button>
      </div>
    </form>
  `;
}

function renderSharedMailboxEditModal() {
  const mailbox = (state.sharedMailboxes || []).find((item) => item.id === state.editingSharedMailboxId);
  if (!mailbox) return "";
  return `
    <section class="dialog-overlay" aria-label="公共邮箱授权设置">
      <form class="dialog-panel" data-shared-mailbox-edit-form data-shared-id="${escapeHtml(mailbox.id)}">
        <div class="dialog-head">
          <div>
            <strong>公共邮箱授权</strong>
            <span>${escapeHtml(addressFor(mailbox))}</span>
          </div>
          <button class="icon-button" type="button" data-close-shared-edit title="关闭">${icon("x", "关闭")}</button>
        </div>
        <div class="dialog-body form-grid">
          <div class="field">
            <label for="edit-shared-name">名称</label>
            <input id="edit-shared-name" name="name" value="${escapeHtml(mailbox.name)}" required />
          </div>
          <div class="field">
            <label for="edit-shared-status">状态</label>
            <select id="edit-shared-status" name="status">
              <option value="active" ${mailbox.status === "active" ? "selected" : ""}>启用</option>
              <option value="disabled" ${mailbox.status === "disabled" ? "selected" : ""}>停用</option>
            </select>
          </div>
          <div class="field">
            <label for="edit-shared-quota">容量 GB</label>
            <input id="edit-shared-quota" name="quotaGb" type="number" min="1" value="${escapeHtml(mailbox.quotaGb)}" />
          </div>
          <label class="checkbox-line">
            <input type="checkbox" name="allowSendAs" ${mailbox.allowSendAs ? "checked" : ""} />
            <span>允许代发</span>
          </label>
          <div class="field full">
            <label>授权成员</label>
            ${renderDelegateCheckboxes(mailbox.delegates)}
          </div>
          <p class="form-note full">授权成员登录自己的邮箱后，可在左侧“当前邮箱”切换到这个公共邮箱，无需公共邮箱密码。</p>
        </div>
        <div class="dialog-foot">
          <button class="ghost-button" type="button" data-close-shared-edit>取消</button>
          <button class="text-button" type="submit">${icon("save")}保存授权</button>
        </div>
      </form>
    </section>
  `;
}

function renderDelegateCheckboxes(selectedIds = []) {
  return `
    <div class="delegate-grid">
      ${state.users
        .map(
          (user) => `
            <label class="delegate-option">
              <input type="checkbox" name="delegates" value="${escapeHtml(user.id)}" ${selectedIds.includes(user.id) ? "checked" : ""} />
              <span>
                <strong>${escapeHtml(user.name)}</strong>
                <small>${escapeHtml(addressFor(user))}</small>
              </span>
            </label>
          `,
        )
        .join("")}
    </div>
  `;
}

function renderGroupTable() {
  return `
    <table class="table">
      <thead>
        <tr>
          <th>邮件组</th>
          <th>名称</th>
          <th>成员</th>
          <th>审核</th>
        </tr>
      </thead>
      <tbody>
        ${state.groups
          .map(
            (group) => `
              <tr>
                <td><strong>${escapeHtml(group.address)}</strong></td>
                <td>${escapeHtml(group.name)}</td>
                <td>${group.members}</td>
                <td>${statusPill(group.moderation ? "warn" : "good", group.moderation ? "需审核" : "直投")}</td>
              </tr>
            `,
          )
          .join("")}
      </tbody>
    </table>
  `;
}

function renderSecuritySettings() {
  return `
    <div class="settings-list">
      ${renderSwitch("forceMfa", "强制 MFA", "管理员、HR 和财务账号必须启用二次验证")}
      ${renderSwitch("externalTag", "外部邮件标识", "来自企业外部的邮件显示安全提示")}
      ${renderSwitch("dlp", "敏感内容拦截", "身份证、薪资、合同等内容进入审计队列")}
      <div class="setting-row">
        <div><strong>附件上限</strong><span data-setting-value="maxAttachmentMb" data-unit="MB">${state.settings.maxAttachmentMb} MB</span></div>
        <label class="number-setting">
          <input type="number" min="1" max="10240" step="1" value="${state.settings.maxAttachmentMb}" data-setting-number="maxAttachmentMb" data-min="1" data-max="10240" />
          <span>MB</span>
        </label>
      </div>
      <div class="setting-row">
        <div><strong>邮件保留</strong><span data-setting-value="retentionDays" data-unit="天">${state.settings.retentionDays} 天</span></div>
        <input type="range" min="30" max="1825" step="30" value="${state.settings.retentionDays}" data-setting-range="retentionDays" data-min="30" data-max="1825" />
      </div>
    </div>
  `;
}

function renderSettingsView() {
  return `
    <section class="workspace-pane">
      <div class="workspace-toolbar">
        <div>
          <h1>设置</h1>
          <p>个人邮箱、投递规则、签名、安全和企业默认项</p>
        </div>
        <button class="ghost-button" type="button" data-save-settings>${icon("save")}保存</button>
      </div>
      <div class="workspace-body">
        <div class="split-grid">
          <div class="panel">
            <h2>个人邮箱</h2>
            <div class="settings-list">
              ${renderSwitch("desktopNotice", "桌面通知", "新邮件、日程邀请和审批结果")}
              ${renderSwitch("autoArchive", "自动归档", "已完成会话移入归档文件夹")}
              ${renderSwitch("hrVisibility", "HR 日程可见", "HR 可查看团队公开工作安排")}
              ${renderRichEditor("signature", {
                id: "signature",
                label: "邮件签名",
                value: state.settings.signatureHtml,
                placeholder: "输入默认签名",
                minHeight: 140,
                compact: true,
              })}
            </div>
          </div>
          <div class="panel">
            <h2>企业默认项</h2>
            <div class="settings-list">
              <div class="field">
                <label for="brand-name">产品名称</label>
                <input id="brand-name" data-setting-text="brandName" value="${escapeHtml(state.settings.brandName)}" />
              </div>
              <div class="setting-row">
                <div><strong>默认邮箱容量</strong><span data-setting-value="defaultQuotaGb" data-unit="GB">${state.settings.defaultQuotaGb} GB</span></div>
                <input type="range" min="5" max="100" step="5" value="${state.settings.defaultQuotaGb}" data-setting-range="defaultQuotaGb" data-min="5" data-max="100" />
              </div>
              <div class="setting-row">
                <div><strong>会话有效期</strong><span data-setting-value="sessionHours" data-unit="小时">${state.settings.sessionHours} 小时</span></div>
                <input type="range" min="1" max="24" step="1" value="${state.settings.sessionHours}" data-setting-range="sessionHours" data-min="1" data-max="24" />
              </div>
              <div class="setting-row">
                <div><strong>密码轮换</strong><span data-setting-value="passwordRotationDays" data-unit="天">${state.settings.passwordRotationDays} 天</span></div>
                <input type="range" min="30" max="365" step="30" value="${state.settings.passwordRotationDays}" data-setting-range="passwordRotationDays" data-min="30" data-max="365" />
              </div>
              ${renderSecuritySettings()}
            </div>
          </div>
        </div>
        <div class="split-grid">
          <div class="panel">
            <h2>收信规则</h2>
            <table class="table">
              <thead><tr><th>条件</th><th>动作</th><th>状态</th></tr></thead>
              <tbody>
                <tr><td>主题包含“发票”</td><td>自动标记财务</td><td>${statusPill("good", "启用")}</td></tr>
                <tr><td>外部域名首次来信</td><td>加外部标签</td><td>${statusPill("good", "启用")}</td></tr>
                <tr><td>附件超过 <span data-setting-value="maxAttachmentMb" data-unit="MB">${state.settings.maxAttachmentMb} MB</span></td><td>自动转网盘链接</td><td>${statusPill("warn", "网盘发送")}</td></tr>
              </tbody>
            </table>
          </div>
          <div class="panel">
            <h2>审计日志</h2>
            <div class="user-list">
              ${renderAuditLogs()}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderSwitch(key, title, description) {
  return `
    <div class="setting-row">
      <div>
        <strong>${escapeHtml(title)}</strong>
        <span>${escapeHtml(description)}</span>
      </div>
      <label class="switch" title="${escapeHtml(title)}">
        <input type="checkbox" data-setting-toggle="${key}" ${state.settings[key] ? "checked" : ""} />
        <span></span>
      </label>
    </div>
  `;
}

function renderAuditItem(actor, action, time) {
  return `
    <div class="user-item">
      <div class="avatar">${escapeHtml(actor.slice(0, 1).toUpperCase())}</div>
      <div>
        <strong>${escapeHtml(action)}</strong>
        <span>${escapeHtml(actor)} · ${escapeHtml(time)}</span>
      </div>
      ${icon("history")}
    </div>
  `;
}

function renderAuditLogs() {
  const logs = state.auditLogs?.length
    ? state.auditLogs.slice(0, 8)
    : [
        { actor: "Anna Zhang", action: "查看 HR 日历", createdAt: "2026-06-09 09:20" },
        { actor: "Chen Yu", action: "导出财务邮件审计", createdAt: "2026-06-08 17:42" },
        { actor: "系统", action: "检测 DKIM 记录缺失", createdAt: "2026-06-08 17:22" },
      ];
  return logs
    .map((log) => renderAuditItem(log.actor, log.action, formatAuditTime(log.createdAt)))
    .join("");
}

function formatAuditTime(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("zh-CN", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function statusPill(kind, text) {
  return `<span class="status ${kind}">${escapeHtml(text)}</span>`;
}

function normalizeSettingNumber(value, min, max) {
  const numeric = Number(value);
  const floor = Number(min);
  const ceiling = Number(max);
  let next = Number.isFinite(numeric) ? numeric : Number.isFinite(floor) ? floor : 0;
  if (Number.isFinite(floor)) next = Math.max(floor, next);
  if (Number.isFinite(ceiling)) next = Math.min(ceiling, next);
  return Math.round(next);
}

function updateSettingValueText(key, value) {
  document.querySelectorAll(`[data-setting-value="${CSS.escape(key)}"]`).forEach((node) => {
    const unit = node.dataset.unit || "";
    node.textContent = unit ? `${value} ${unit}` : String(value);
  });
}

function render() {
  document.querySelector("#app").innerHTML = renderApp();
  if (window.lucide) window.lucide.createIcons();
}

document.addEventListener("click", (event) => {
  const editorCommand = event.target.closest("[data-editor-command]");
  if (editorCommand) {
    runEditorCommand(editorCommand.dataset.editorCommand);
    return;
  }

  const adminSectionButton = event.target.closest("[data-admin-section]");
  if (adminSectionButton) {
    state.activeAdminSection = adminSectionButton.dataset.adminSection;
    saveState();
    render();
    return;
  }

  const recipientChip = event.target.closest("[data-recipient]");
  if (recipientChip) {
    addRecipient(recipientChip.dataset.recipient);
    return;
  }

  const viewButton = event.target.closest("[data-view]");
  if (viewButton) {
    state.activeView = viewButton.dataset.view;
    saveState();
    render();
    return;
  }

  const folderButton = event.target.closest("[data-folder]");
  if (folderButton) {
    state.activeView = "mail";
    state.activeFolder = folderButton.dataset.folder;
    state.selectedMailId = "";
    saveState();
    render();
    return;
  }

  const mailRow = event.target.closest("[data-mail-id]");
  if (mailRow && !event.target.closest("button")) {
    const mail = state.mails.find((item) => item.id === mailRow.dataset.mailId);
    if (mail) {
      state.selectedMailId = mail.id;
      mail.read = true;
      saveState();
      render();
    }
    return;
  }

  const starButton = event.target.closest("[data-toggle-star]");
  if (starButton) {
    const mail = state.mails.find((item) => item.id === starButton.dataset.toggleStar);
    if (mail) {
      mail.starred = !mail.starred;
      saveState();
      render();
    }
    return;
  }

  const archiveButton = event.target.closest("[data-archive-mail]");
  if (archiveButton) {
    const mail = state.mails.find((item) => item.id === archiveButton.dataset.archiveMail);
    if (mail) {
      mail.folder = "archive";
      showToast("邮件已归档");
      saveState();
      render();
    }
    return;
  }

  const composeButton = event.target.closest("[data-open-compose]");
  if (composeButton) {
    state.composeOpen = true;
    state.replyToId = composeButton.dataset.replyTo || "";
    saveState();
    render();
    return;
  }

  if (event.target.closest("[data-close-compose]")) {
    state.composeOpen = false;
    state.replyToId = "";
    saveState();
    render();
    return;
  }

  if (event.target.closest("[data-save-draft]")) {
    saveDraftFromCompose();
    return;
  }

  if (event.target.closest("[data-create-compose-shares]")) {
    createComposeShareLinks();
    return;
  }

  if (event.target.closest("[data-insert-compose-shares]")) {
    insertComposeShareLinks();
    return;
  }

  const shareLinkButton = event.target.closest("[data-create-share-link]");
  if (shareLinkButton) {
    createUploadShareLink(shareLinkButton.dataset.createShareLink);
    return;
  }

  if (event.target.closest("[data-bulk-read]")) {
    filteredMails().forEach((mail) => {
      mail.read = true;
    });
    showToast("已全部标为已读");
    saveState();
    render();
    return;
  }

  const weekButton = event.target.closest("[data-shift-week]");
  if (weekButton) {
    state.selectedDate = isoDate(addDays(parseDate(state.selectedDate), Number(weekButton.dataset.shiftWeek)));
    saveState();
    render();
    return;
  }

  const editUserButton = event.target.closest("[data-edit-user]");
  if (editUserButton) {
    state.editingUserId = editUserButton.dataset.editUser;
    saveState();
    render();
    return;
  }

  if (event.target.closest("[data-close-user-edit]")) {
    state.editingUserId = "";
    saveState();
    render();
    return;
  }

  const toggleUserButton = event.target.closest("[data-toggle-user-status]");
  if (toggleUserButton) {
    toggleUserStatus(toggleUserButton.dataset.toggleUserStatus);
    return;
  }

  const resetPasswordButton = event.target.closest("[data-reset-user-password]");
  if (resetPasswordButton) {
    resetUserPassword(resetPasswordButton.dataset.resetUserPassword);
    return;
  }

  const editSharedButton = event.target.closest("[data-edit-shared-mailbox]");
  if (editSharedButton) {
    state.editingSharedMailboxId = editSharedButton.dataset.editSharedMailbox;
    saveState();
    render();
    return;
  }

  if (event.target.closest("[data-close-shared-edit]")) {
    state.editingSharedMailboxId = "";
    saveState();
    render();
    return;
  }

  if (event.target.closest("[data-save-settings]")) {
    const signature = document.querySelector('[data-editor="signature"]');
    if (signature) state.settings.signatureHtml = sanitizeHtml(signature.innerHTML);
    document.querySelectorAll("[data-setting-text]").forEach((input) => {
      state.settings[input.dataset.settingText] = input.value;
    });
    saveState();
    showToast("设置已保存");
    return;
  }

  if (event.target.closest("[data-refresh-storage]")) {
    refreshStorageStatus();
    return;
  }

  if (event.target.closest("[data-logout]")) {
    logout();
    return;
  }

  if (event.target.closest("[data-reset-demo]")) {
    state = structuredClone(seedState);
    localStorage.removeItem(STORAGE_KEY);
    showToast("演示数据已恢复");
    render();
  }
});

document.addEventListener("submit", (event) => {
  const loginForm = event.target.closest("[data-login-form]");
  if (loginForm) {
    event.preventDefault();
    login(new FormData(loginForm));
    return;
  }

  const composeForm = event.target.closest("[data-compose-form]");
  if (composeForm) {
    event.preventDefault();
    sendMail(new FormData(composeForm));
    return;
  }

  const quickReply = event.target.closest("[data-quick-reply]");
  if (quickReply) {
    event.preventDefault();
    const original = state.mails.find((mail) => mail.id === quickReply.dataset.quickReply);
    const body = editorContent(`#quick-reply-${quickReply.dataset.quickReply}`);
    const text = editorText(`#quick-reply-${quickReply.dataset.quickReply}`);
    if (!text || !original) return;
    sendMail(
      new Map([
        ["to", original.from],
        ["cc", ""],
        ["subject", `回复：${original.subject}`],
        ["body", body],
        ["attachments", ""],
        ["important", ""],
        ["receipt", ""],
        ["encrypted", ""],
      ]),
    );
    return;
  }

  const eventForm = event.target.closest("[data-event-form]");
  if (eventForm) {
    event.preventDefault();
    addEvent(new FormData(eventForm));
    return;
  }

  const domainForm = event.target.closest("[data-domain-form]");
  if (domainForm) {
    event.preventDefault();
    addDomain(new FormData(domainForm));
    return;
  }

  const userForm = event.target.closest("[data-user-form]");
  if (userForm) {
    event.preventDefault();
    addUser(new FormData(userForm));
    return;
  }

  const userEditForm = event.target.closest("[data-user-edit-form]");
  if (userEditForm) {
    event.preventDefault();
    updateUser(userEditForm.dataset.userId, new FormData(userEditForm));
    return;
  }

  const sharedMailboxForm = event.target.closest("[data-shared-mailbox-form]");
  if (sharedMailboxForm) {
    event.preventDefault();
    addSharedMailbox(new FormData(sharedMailboxForm));
    return;
  }

  const sharedMailboxEditForm = event.target.closest("[data-shared-mailbox-edit-form]");
  if (sharedMailboxEditForm) {
    event.preventDefault();
    updateSharedMailbox(sharedMailboxEditForm.dataset.sharedId, new FormData(sharedMailboxEditForm));
  }
});

document.addEventListener("input", (event) => {
  const editor = event.target.closest?.("[data-editor]");
  if (editor?.dataset.editor === "signature") {
    state.settings.signatureHtml = sanitizeHtml(editor.innerHTML);
    saveState();
  }

  if (event.target.id === "global-search") {
    state.search = event.target.value;
    saveState();
    render();
    const searchInput = document.querySelector("#global-search");
    searchInput?.focus();
    searchInput?.setSelectionRange(state.search.length, state.search.length);
    return;
  }

  const range = event.target.closest("[data-setting-range]");
  if (range) {
    const key = range.dataset.settingRange;
    const value = normalizeSettingNumber(range.value, range.dataset.min, range.dataset.max);
    state.settings[key] = value;
    updateSettingValueText(key, value);
    saveState();
    return;
  }

  const numberInput = event.target.closest("[data-setting-number]");
  if (numberInput) {
    const key = numberInput.dataset.settingNumber;
    const value = normalizeSettingNumber(numberInput.value, numberInput.dataset.min, numberInput.dataset.max);
    state.settings[key] = value;
    updateSettingValueText(key, value);
    saveState();
    return;
  }

  const textInput = event.target.closest("[data-setting-text]");
  if (textInput) {
    state.settings[textInput.dataset.settingText] = textInput.value;
    saveState();
  }
});

document.addEventListener("change", (event) => {
  const userSelect = event.target.closest("[data-switch-user]");
  if (userSelect) {
    state.currentMailboxId = userSelect.value;
    if (state.users.some((user) => user.id === userSelect.value)) state.currentUserId = userSelect.value;
    state.selectedMailId = "";
    saveState();
    render();
    return;
  }

  const dateInput = event.target.closest("[data-calendar-date]");
  if (dateInput) {
    state.selectedDate = dateInput.value || state.selectedDate;
    saveState();
    render();
    return;
  }

  const toggle = event.target.closest("[data-setting-toggle]");
  if (toggle) {
    state.settings[toggle.dataset.settingToggle] = toggle.checked;
    saveState();
    return;
  }

  const textSetting = event.target.closest("[data-setting-text]");
  if (textSetting) {
    state.settings[textSetting.dataset.settingText] = textSetting.value;
    saveState();
    return;
  }

  const fileInput = event.target.closest("[data-file-input]");
  if (fileInput) {
    uploadFiles(fileInput.files, { zoneId: "compose-attachments", asAttachment: true });
    return;
  }

  const uploadInput = event.target.closest("[data-upload-input]");
  if (uploadInput) {
    uploadFiles(uploadInput.files, { zoneId: uploadInput.dataset.uploadInput, asAttachment: true });
    return;
  }

  const editorImageInput = event.target.closest("[data-editor-image-upload]");
  if (editorImageInput) {
    uploadFiles(editorImageInput.files, { insertImages: true });
    return;
  }

  const formatSelect = event.target.closest("[data-editor-format]");
  if (formatSelect) {
    formatEditorBlock(formatSelect.value);
    return;
  }

  const colorInput = event.target.closest("[data-editor-color]");
  if (colorInput) {
    applyEditorColor(colorInput.value);
  }
});

document.addEventListener("focusin", (event) => {
  const editor = event.target.closest?.("[data-editor]");
  if (editor) activeEditorName = editor.dataset.editor;
});

document.addEventListener("paste", (event) => {
  const editor = event.target.closest?.("[data-editor]");
  if (!editor) return;
  const html = event.clipboardData?.getData("text/html");
  const text = event.clipboardData?.getData("text/plain");
  if (!html && !text) return;
  event.preventDefault();
  document.execCommand("insertHTML", false, html ? sanitizeHtml(html) : plainToHtml(text));
});

function runEditorCommand(command) {
  const editor =
    document.activeElement?.closest?.("[data-editor]") ||
    (activeEditorName ? document.querySelector(`[data-editor="${CSS.escape(activeEditorName)}"]`) : null);
  if (!editor) {
    showToast("请先点击编辑区域");
    return;
  }
  editor.focus();
  if (command === "createLink") {
    const url = window.prompt("请输入链接地址");
    if (!url) return;
    document.execCommand("createLink", false, url);
  } else if (command === "insertImageUrl") {
    const url = window.prompt("请输入图片地址");
    if (!url) return;
    document.execCommand("insertHTML", false, `<img src="${escapeHtml(url)}" alt="">`);
  } else if (command === "insertTable") {
    document.execCommand(
      "insertHTML",
      false,
      '<table><tbody><tr><th>项目</th><th>负责人</th><th>状态</th></tr><tr><td>事项</td><td>姓名</td><td>进行中</td></tr></tbody></table><p><br></p>',
    );
  } else if (command === "insertTemplate") {
    document.execCommand(
      "insertHTML",
      false,
      '<p>您好，</p><p>请查收以下事项：</p><ul><li>背景：</li><li>时间：</li><li>需要支持：</li></ul><p>谢谢。</p>',
    );
  } else if (command.startsWith("formatBlock:")) {
    document.execCommand("formatBlock", false, command.split(":")[1]);
  } else {
    document.execCommand(command, false, null);
  }
  editor.focus();
}

function formatEditorBlock(value) {
  const editor =
    document.activeElement?.closest?.("[data-editor]") ||
    (activeEditorName ? document.querySelector(`[data-editor="${CSS.escape(activeEditorName)}"]`) : null);
  if (!editor) return;
  editor.focus();
  document.execCommand("formatBlock", false, value);
}

function applyEditorColor(value) {
  const editor =
    document.activeElement?.closest?.("[data-editor]") ||
    (activeEditorName ? document.querySelector(`[data-editor="${CSS.escape(activeEditorName)}"]`) : null);
  if (!editor) return;
  editor.focus();
  document.execCommand("foreColor", false, value);
}

async function uploadFiles(fileList, options = {}) {
  const files = [...(fileList || [])];
  if (!files.length) return;
  const formData = new FormData();
  files.forEach((file) => formData.append("files", file, file.name));
  setUploadZoneLoading(options.zoneId, true);
  try {
    const response = await fetch(uploadEndpoint(), {
      method: "POST",
      body: formData,
    });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.message || payload.error || "upload_failed");
    const uploaded = (payload.files || []).map(prepareUploadedFile);
    const largeFiles = uploaded.filter((file) => file.delivery === "drive");
    if (largeFiles.length) await ensureShareLinks(largeFiles);
    syncUploadRecords(uploaded);
    if (options.asAttachment) addUploadedAttachments(uploaded);
    if (options.insertImages) insertUploadedImages(uploaded.filter((file) => file.type?.startsWith("image/")));
    saveState();
    updateUploadLists();
    showToast(
      largeFiles.length
        ? `已上传 ${uploaded.length} 个文件，${largeFiles.length} 个超限文件已转为网盘链接`
        : `已上传 ${uploaded.length} 个文件`,
    );
  } catch (error) {
    showToast(`上传失败：${error.message}`);
  } finally {
    setUploadZoneLoading(options.zoneId, false);
  }
}

function setUploadZoneLoading(zoneId, loading) {
  if (!zoneId) return;
  const zone = document.querySelector(`[data-upload-zone="${CSS.escape(zoneId)}"]`);
  if (zone) zone.classList.toggle("loading", loading);
}

function updateUploadLists() {
  document.querySelectorAll("[data-upload-list]").forEach((list) => {
    list.innerHTML = renderUploadList(state.uploads.slice(0, 8));
  });
  if (window.lucide) window.lucide.createIcons();
}

function prepareUploadedFile(file) {
  const oversized = Number(file.size) > attachmentLimitBytes();
  return {
    ...file,
    delivery: oversized ? "drive" : file.delivery || "attachment",
    shareExpiresAt: file.shareExpiresAt || "",
  };
}

function syncUploadRecords(files) {
  const next = [];
  const seen = new Set();
  files.forEach((file) => {
    const key = file.id || file.key || file.url || file.name;
    if (!key || seen.has(key)) return;
    seen.add(key);
    next.push(file);
  });
  (state.uploads || []).forEach((file) => {
    const key = file.id || file.key || file.url || file.name;
    if (!key || seen.has(key)) return;
    seen.add(key);
    next.push(file);
  });
  state.uploads = next.slice(0, 100);
}

function addUploadedAttachments(files) {
  const input = document.querySelector('[data-compose-form] input[name="attachments"]');
  if (!input) return;
  const existing = parseAttachmentInput(input.value);
  input.value = JSON.stringify([...files, ...existing]);
  updateUploadLists();
}

function currentComposeAttachments() {
  const input = document.querySelector('[data-compose-form] input[name="attachments"]');
  return input ? parseAttachmentInput(input.value) : [];
}

function setComposeAttachments(files) {
  const input = document.querySelector('[data-compose-form] input[name="attachments"]');
  if (input) input.value = JSON.stringify(files);
}

async function ensureShareLinks(files) {
  const candidates = files.filter((file) => typeof file === "object" && file.url && !file.shareUrl);
  if (!candidates.length) return files;
  candidates.forEach((file) => {
    file.delivery = "drive";
  });
  try {
    const response = await fetch("/api/share-links", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        expiresDays: state.settings.shareExpireDays || 30,
        files: candidates.map((file) => ({
          id: file.id,
          name: file.name,
          size: file.size,
          type: file.type,
          key: file.key,
          url: file.url,
          provider: file.provider,
        })),
      }),
    });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.message || payload.error || "share_failed");
    (payload.links || []).forEach((link) => {
      const file = candidates.find((item) => item.id === link.fileId || item.key === link.key || item.url === link.fileUrl);
      if (!file) return;
      file.shareId = link.id;
      file.shareUrl = link.shareUrl;
      file.shareExpiresAt = link.expiresAt;
      file.delivery = "drive";
    });
  } catch {
    candidates.forEach((file) => {
      file.shareUrl = absoluteAssetUrl(file.url);
      file.shareExpiresAt = "";
      file.delivery = "drive";
    });
  }
  return files;
}

async function createComposeShareLinks() {
  const attachments = currentComposeAttachments();
  const files = attachments.filter((file) => typeof file === "object" && file.url);
  if (!files.length) {
    showToast("请先上传附件");
    return;
  }
  files.forEach((file) => {
    file.delivery = "drive";
  });
  await ensureShareLinks(files);
  setComposeAttachments(attachments);
  syncUploadRecords(files);
  updateUploadLists();
  saveState();
  showToast("网盘链接已创建");
}

async function createUploadShareLink(fileId) {
  const file = (state.uploads || []).find((item) => item.id === fileId);
  if (!file) return;
  file.delivery = "drive";
  await ensureShareLinks([file]);
  syncUploadRecords([file]);
  updateUploadLists();
  saveState();
  showToast("网盘链接已创建");
}

async function insertComposeShareLinks() {
  const attachments = currentComposeAttachments();
  const files = attachments.filter((file) => typeof file === "object" && file.url);
  if (!files.length) {
    showToast("请先上传附件");
    return;
  }
  files.forEach((file) => {
    file.delivery = "drive";
  });
  await ensureShareLinks(files);
  setComposeAttachments(attachments);
  syncUploadRecords(files);
  updateUploadLists();
  insertDriveLinksIntoEditor(files);
  saveState();
  showToast("网盘链接已插入正文");
}

function parseAttachmentInput(value) {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return String(value)
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
}

function insertUploadedImages(files) {
  if (!files.length) return;
  const editor =
    activeEditorName ? document.querySelector(`[data-editor="${CSS.escape(activeEditorName)}"]`) : document.querySelector("#compose-body");
  if (!editor) return;
  editor.focus();
  const html = files
    .map((file) => `<p><img src="${escapeHtml(file.url)}" alt="${escapeHtml(file.name)}"></p>`)
    .join("");
  document.execCommand("insertHTML", false, html);
}

function driveFiles(files) {
  return files.filter((file) => typeof file === "object" && (file.delivery === "drive" || file.shareUrl));
}

function driveLinksHtml(files) {
  const links = driveFiles(files);
  if (!links.length) return "";
  return `
    <div class="drive-link-block">
      <p><strong>网盘附件</strong></p>
      <ul>
        ${links
          .map(
            (file) => `
              <li>
                <a href="${escapeHtml(attachmentUrl(file))}" target="_blank" rel="noopener noreferrer">
                  ${escapeHtml(file.name)}
                </a>
                <span>(${formatFileSize(file.size)})</span>
              </li>
            `,
          )
          .join("")}
      </ul>
    </div>
  `;
}

function insertDriveLinksIntoEditor(files) {
  const editor = document.querySelector("#compose-body");
  const html = driveLinksHtml(files);
  if (!editor || !html) return;
  editor.focus();
  document.execCommand("insertHTML", false, html);
}

function appendDriveLinksToBody(body, files) {
  const existing = String(body || "");
  const missing = driveFiles(files).filter((file) => {
    const url = attachmentUrl(file);
    return url && !existing.includes(url);
  });
  const html = driveLinksHtml(missing);
  if (!html) return body;
  return `${contentToHtml(body)}${html}`;
}

async function refreshStorageStatus() {
  try {
    const response = await fetch(state.settings.storageStatusEndpoint || "/api/storage/status");
    const status = await response.json();
    showToast(
      `存储：${status.provider}，上传 ${status.uploadCount} 个，COS ${status.cosReady ? "已配置" : "未配置"}`,
    );
  } catch {
    showToast("无法连接存储状态接口");
  }
}

async function checkSession() {
  try {
    const response = await fetch("/api/auth/me");
    if (!response.ok) throw new Error("unauthorized");
    const payload = await response.json();
    state.auth = { status: "authenticated", user: payload.user, error: "" };
    syncCurrentUserFromAuth();
    await loadBackendData();
  } catch {
    state.auth = { status: "anonymous", user: null, error: "" };
  }
  saveState();
  render();
}

async function login(formData) {
  state.auth = { status: "checking", user: null, error: "" };
  render();
  try {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        email: formData.get("email"),
        password: formData.get("password"),
      }),
    });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error || "login_failed");
    state.auth = { status: "authenticated", user: payload.user, error: "" };
    syncCurrentUserFromAuth();
    await loadBackendData();
    showToast("登录成功");
  } catch {
    state.auth = { status: "anonymous", user: null, error: "账号或密码不正确" };
  }
  saveState();
  render();
}

async function logout() {
  await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
  state.auth = { status: "anonymous", user: null, error: "" };
  state.activeView = "mail";
  saveState();
  render();
}

function syncCurrentUserFromAuth() {
  if (!state.auth?.user) return;
  const matched = state.users.find((user) => addressFor(user).toLowerCase() === state.auth.user.email.toLowerCase());
  if (matched) {
    state.currentUserId = matched.id;
    const selected = mailboxById(state.currentMailboxId);
    if (!selected || !canAccessMailbox(selected, matched)) state.currentMailboxId = matched.id;
  }
}

async function loadBackendData() {
  if (!state.auth?.user) return;
  try {
    const uploadsResponse = await fetch("/api/uploads");
    if (uploadsResponse.ok) {
      const payload = await uploadsResponse.json();
      state.uploads = payload.files || state.uploads;
    }
  } catch {}

  if (!canManage()) return;
  try {
    const usersResponse = await fetch("/api/admin/users");
    if (usersResponse.ok) {
      const payload = await usersResponse.json();
      state.backendUsers = payload.users || [];
    }
    const auditResponse = await fetch("/api/admin/audit-logs");
    if (auditResponse.ok) {
      const payload = await auditResponse.json();
      state.auditLogs = payload.logs || [];
    }
  } catch {}
}

function addRecipient(address) {
  const input = document.querySelector('[data-compose-form] input[name="to"]');
  if (!input) return;
  const current = input.value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  if (!current.includes(address)) current.push(address);
  input.value = current.join(", ");
  input.focus();
}

function fillAttachmentNames(fileInput) {
  const names = [...fileInput.files].map((file) => file.name).join(", ");
  const attachmentInput = document.querySelector('[data-compose-form] input[name="attachments"]');
  if (attachmentInput && names) attachmentInput.value = names;
}

async function sendMail(formData) {
  const user = currentUser();
  const now = new Date().toISOString();
  const to = formData
    .get("to")
    .toString()
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  const cc = formData
    .get("cc")
    .toString()
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  const subject = formData.get("subject").toString().trim();
  let body =
    formData.get("body")?.toString().trim() ||
    editorContent("#compose-body");
  const attachments = parseAttachmentInput(formData.get("attachments").toString());
  const linkedAttachments = driveFiles(attachments);
  if (linkedAttachments.length) {
    await ensureShareLinks(linkedAttachments);
    setComposeAttachments(attachments);
    syncUploadRecords(linkedAttachments);
    body = appendDriveLinksToBody(body, linkedAttachments);
  }
  const bodyText = contentToText(body);
  const important = Boolean(formData.get("important"));
  const encrypted = Boolean(formData.get("encrypted"));
  if (!to.length || !subject || !bodyText) {
    showToast("请填写收件人、主题和正文");
    return;
  }

  state.mails.unshift({
    id: uid("m"),
    ownerId: user.id,
    folder: "sent",
    fromName: user.name,
    from: addressFor(user),
    to: [...to, ...cc],
    subject,
    body,
    date: now,
    read: true,
    starred: false,
    priority: important ? "high" : "normal",
    labels: ["已发送", encrypted ? "加密" : "", linkedAttachments.length ? "网盘链接" : ""].filter(Boolean),
    attachments,
  });

  to.map(userByAddress)
    .filter(Boolean)
    .forEach((recipient) => {
      state.mails.unshift({
        id: uid("m"),
        ownerId: recipient.id,
        folder: "inbox",
        fromName: user.name,
        from: addressFor(user),
        to: [addressFor(recipient)],
        subject,
        body,
        date: now,
        read: false,
        starred: false,
        priority: important ? "high" : "normal",
        labels: ["内部", encrypted ? "加密" : "", linkedAttachments.length ? "网盘链接" : ""].filter(Boolean),
        attachments,
      });
    });

  state.composeOpen = false;
  state.replyToId = "";
  state.activeView = "mail";
  state.activeFolder = "sent";
  showToast("邮件已发送");
  saveState();
  render();
}

function saveDraftFromCompose() {
  const form = document.querySelector("[data-compose-form]");
  if (!form) return;
  const data = new FormData(form);
  const user = currentUser();
  const attachments = parseAttachmentInput(data.get("attachments").toString());
  state.mails.unshift({
    id: uid("m"),
    ownerId: user.id,
    folder: "drafts",
    fromName: user.name,
    from: addressFor(user),
    to: data
      .get("to")
      .toString()
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
    subject: data.get("subject").toString().trim() || "无主题",
    body: editorContent("#compose-body"),
    date: new Date().toISOString(),
    read: true,
    starred: false,
    priority: data.get("important") ? "high" : "normal",
    labels: ["草稿", data.get("encrypted") ? "加密" : ""].filter(Boolean),
    attachments,
  });
  state.composeOpen = false;
  state.activeView = "mail";
  state.activeFolder = "drafts";
  showToast("草稿已保存");
  saveState();
  render();
}

function addEvent(formData) {
  const owner = userById(formData.get("ownerId").toString());
  state.events.push({
    id: uid("e"),
    title: formData.get("title").toString().trim(),
    date: formData.get("date").toString(),
    start: formData.get("start").toString(),
    end: formData.get("end").toString(),
    ownerId: owner.id,
    department: owner.department,
    type: formData.get("type").toString(),
    visibility: formData.get("visibility").toString(),
    location: formData.get("location").toString().trim() || "未指定",
    description: editorContent("#event-description"),
  });
  state.selectedDate = formData.get("date").toString();
  showToast("日程已添加");
  saveState();
  render();
}

function addDomain(formData) {
  const name = formData.get("name").toString().trim().toLowerCase();
  if (state.domains.some((domain) => domain.name === name)) {
    showToast("域名已存在");
    return;
  }
  state.domains.push({
    id: uid("d"),
    name,
    primary: false,
    status: formData.get("status").toString(),
    mx: false,
    spf: false,
    dkim: false,
    dmarc: false,
    users: 0,
  });
  showToast("域名已添加");
  saveState();
  render();
}

function addUser(formData) {
  const domainId = formData.get("domainId").toString();
  const mailbox = normalizeMailbox(formData.get("mailbox"));
  const address = `${mailbox}@${domainById(domainId).name}`;
  if (!isValidMailbox(mailbox)) {
    showToast("邮箱前缀只能包含字母、数字、点、下划线和短横线");
    return;
  }
  if (userByAddress(address)) {
    showToast("邮箱地址已存在");
    return;
  }
  state.users.push({
    id: uid("u"),
    name: formData.get("name").toString().trim(),
    mailbox,
    domainId,
    department: formData.get("department").toString().trim(),
    role: formData.get("role").toString(),
    status: "active",
    quotaGb: Number(formData.get("quotaGb")) || state.settings.defaultQuotaGb,
    usedGb: 0,
    mfa: state.settings.forceMfa,
  });
  const domain = domainById(domainId);
  domain.users += 1;
  showToast("用户邮箱已创建");
  saveState();
  render();
}

function addSharedMailbox(formData) {
  const domainId = formData.get("domainId").toString();
  const mailbox = normalizeMailbox(formData.get("mailbox"));
  const address = `${mailbox}@${domainById(domainId).name}`;
  if (!isValidMailbox(mailbox)) {
    showToast("邮箱前缀只能包含字母、数字、点、下划线和短横线");
    return;
  }
  if (userByAddress(address)) {
    showToast("邮箱地址已存在");
    return;
  }
  const delegates = formData.getAll("delegates").map((value) => value.toString());
  state.sharedMailboxes = state.sharedMailboxes || [];
  state.sharedMailboxes.push({
    id: uid("sm"),
    type: "shared",
    name: formData.get("name").toString().trim(),
    mailbox,
    domainId,
    department: "公共邮箱",
    status: "active",
    quotaGb: Number(formData.get("quotaGb")) || 100,
    usedGb: 0,
    delegates,
    allowSendAs: Boolean(formData.get("allowSendAs")),
  });
  appendLocalAudit("创建公共邮箱", address);
  showToast("公共邮箱已创建");
  saveState();
  render();
}

function updateSharedMailbox(sharedId, formData) {
  const mailbox = (state.sharedMailboxes || []).find((item) => item.id === sharedId);
  if (!mailbox) return;
  mailbox.name = formData.get("name").toString().trim() || mailbox.name;
  mailbox.status = formData.get("status").toString();
  mailbox.quotaGb = Math.max(1, Number(formData.get("quotaGb")) || mailbox.quotaGb);
  mailbox.delegates = formData.getAll("delegates").map((value) => value.toString());
  mailbox.allowSendAs = Boolean(formData.get("allowSendAs"));
  if (!canAccessMailbox(mailbox)) state.currentMailboxId = authenticatedUser().id;
  appendLocalAudit("更新公共邮箱授权", addressFor(mailbox));
  state.editingSharedMailboxId = "";
  showToast("公共邮箱授权已保存");
  saveState();
  render();
}

function normalizeMailbox(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "");
}

function isValidMailbox(value) {
  return /^[a-z0-9._-]+$/.test(value);
}

function updateUser(userId, formData) {
  const user = state.users.find((item) => item.id === userId);
  if (!user) return;

  const oldAddress = addressFor(user);
  const oldDomainId = user.domainId;
  const nextDomainId = formData.get("domainId").toString();
  const nextMailbox = normalizeMailbox(formData.get("mailbox"));
  const nextAddress = `${nextMailbox}@${domainById(nextDomainId).name}`;
  const duplicated = [...state.users, ...(state.sharedMailboxes || [])].some(
    (item) => item.id !== user.id && addressFor(item).toLowerCase() === nextAddress.toLowerCase(),
  );

  if (!isValidMailbox(nextMailbox)) {
    showToast("邮箱前缀只能包含字母、数字、点、下划线和短横线");
    return;
  }
  if (duplicated) {
    showToast("邮箱地址已存在");
    return;
  }

  const nextStatus = formData.get("status").toString();
  if (user.id === currentUser().id && nextStatus !== "active") {
    showToast("不能停用当前登录账号");
    return;
  }

  user.name = formData.get("name").toString().trim();
  user.mailbox = nextMailbox;
  user.domainId = nextDomainId;
  user.department = formData.get("department").toString().trim();
  user.role = formData.get("role").toString();
  user.status = nextStatus;
  user.quotaGb = Math.max(1, Number(formData.get("quotaGb")) || state.settings.defaultQuotaGb);
  user.mfa = Boolean(formData.get("mfa"));

  if (oldDomainId !== nextDomainId) {
    const oldDomain = domainById(oldDomainId);
    const nextDomain = domainById(nextDomainId);
    oldDomain.users = Math.max(0, Number(oldDomain.users || 0) - 1);
    nextDomain.users = Number(nextDomain.users || 0) + 1;
  }

  replaceUserAddressReferences(user.id, oldAddress, nextAddress, user.name);
  if (state.auth?.user?.email?.toLowerCase() === oldAddress.toLowerCase()) {
    state.auth.user = {
      ...state.auth.user,
      email: nextAddress,
      name: user.name,
      role: user.role,
      department: user.department,
      status: user.status,
    };
  }
  appendLocalAudit("更新用户邮箱", `${oldAddress} -> ${nextAddress}`);
  state.editingUserId = "";
  syncBackendUser(user).catch(() => {});
  showToast("用户信息已保存");
  saveState();
  render();
}

function replaceUserAddressReferences(userId, oldAddress, nextAddress, nextName) {
  const oldNormalized = oldAddress.toLowerCase();
  state.mails.forEach((mail) => {
    if (mail.ownerId === userId || mail.from.toLowerCase() === oldNormalized) {
      mail.from = nextAddress;
      mail.fromName = nextName;
    }
    mail.to = mail.to.map((address) => (address.toLowerCase() === oldNormalized ? nextAddress : address));
  });
}

function toggleUserStatus(userId) {
  const user = state.users.find((item) => item.id === userId);
  if (!user) return;
  if (user.id === currentUser().id && user.status === "active") {
    showToast("不能停用当前登录账号");
    return;
  }
  user.status = user.status === "active" ? "disabled" : "active";
  appendLocalAudit(user.status === "active" ? "启用用户" : "停用用户", addressFor(user));
  syncBackendUser(user).catch(() => {});
  showToast(user.status === "active" ? "账号已启用" : "账号已停用");
  saveState();
  render();
}

async function resetUserPassword(userId) {
  const user = state.users.find((item) => item.id === userId);
  if (!user) return;
  const fallbackPassword = generateTemporaryPassword();
  let password = fallbackPassword;
  try {
    const response = await fetch(`/api/admin/users/${encodeURIComponent(user.id)}/reset-password`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ password: fallbackPassword }),
    });
    if (response.ok) {
      const payload = await response.json();
      password = payload.password || fallbackPassword;
    }
  } catch {}
  appendLocalAudit("重置用户密码", addressFor(user));
  user.passwordUpdatedAt = new Date().toISOString();
  saveState();
  await navigator.clipboard?.writeText(password).catch(() => {});
  showToast(`临时密码已生成并尝试复制：${password}`);
}

function generateTemporaryPassword() {
  const token = window.crypto?.randomUUID?.().slice(0, 8) || Math.random().toString(36).slice(2, 10);
  return `Mail@${token}`;
}

function appendLocalAudit(action, detail) {
  state.auditLogs = state.auditLogs || [];
  state.auditLogs.unshift({
    id: uid("audit"),
    actor: currentUser().name,
    action,
    detail,
    createdAt: new Date().toISOString(),
  });
  state.auditLogs = state.auditLogs.slice(0, 100);
}

async function syncBackendUser(user) {
  const response = await fetch(`/api/admin/users/${encodeURIComponent(user.id)}`, {
    method: "PATCH",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      name: user.name,
      email: addressFor(user),
      role: user.role,
      department: user.department,
      status: user.status,
    }),
  });
  if (!response.ok) throw new Error("backend_user_update_failed");
  const payload = await response.json();
  state.backendUsers = (state.backendUsers || []).map((item) => (item.id === user.id ? payload.user : item));
}

state.auth = { status: "checking", user: null, error: "" };
render();
checkSession();
