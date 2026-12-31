import "dotenv/config";
import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import { z } from "zod";
import { existsSync } from "node:fs";
import { randomBytes, randomUUID } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const port = Number(process.env.PORT || 8787);
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const allowedOrigins = (process.env.ALLOWED_ORIGINS || "http://localhost:3001")
  .split(",")
  .map((value) => value.trim())
  .filter(Boolean);

app.set("trust proxy", 1);
app.use(helmet({ contentSecurityPolicy: false }));
app.use(
  cors({
    origin(origin, done) {
      if (!origin || allowedOrigins.includes(origin)) return done(null, true);
      return done(new Error("허용되지 않은 출처입니다."));
    },
  }),
);
app.use(express.json({ limit: "32kb" }));

const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    message: "문의가 연속으로 접수되었습니다. 잠시 후 다시 시도해 주세요.",
  },
});
const assessmentLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 3,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    message: "점검 신청이 연속으로 접수되었습니다. 잠시 후 다시 시도해 주세요.",
  },
});
const domainPattern = /^(?!-)(?:[a-z0-9-]{1,63}\.)+[a-z]{2,63}$/i;
const assessmentSchema = z.object({
  company: z.string().trim().min(1).max(80),
  name: z.string().trim().min(2).max(40),
  email: z.string().trim().email().max(120),
  phone: z
    .string()
    .trim()
    .min(8)
    .max(30)
    .regex(/^[0-9+()\-\s]+$/),
  rootDomain: z
    .string()
    .trim()
    .toLowerCase()
    .regex(domainPattern, "도메인 형식을 확인해 주세요."),
  additionalScope: z.string().trim().max(1000).optional().default(""),
  authorizationConfirmed: z.literal(true),
  safeScanConsent: z.literal(true),
  privacyConsent: z.literal(true),
  website: z.string().max(200).optional().default(""),
});
const assessments = new Map();
const publicAssessment = (item) => ({
  id: item.id,
  company: item.company,
  rootDomain: item.rootDomain,
  status: item.status,
  createdAt: item.createdAt,
  updatedAt: item.updatedAt,
  verification: {
    method: "DNS_TXT",
    host: `_aegis-verify.${item.rootDomain}`,
    value: item.verificationValue,
  },
  scope: item.scope,
  safetyPolicy: [
    "비침투 방식",
    "인증 우회 금지",
    "부하 테스트 금지",
    "승인 범위 외 확장 금지",
  ],
});
const readAssessment = (request, response) => {
  const item = assessments.get(request.params.id);
  const token = request.get("X-Assessment-Token");
  if (!item || !token || token !== item.statusToken) {
    response
      .status(404)
      .json({ success: false, message: "점검 신청을 찾을 수 없습니다." });
    return null;
  }
  return item;
};
const inquirySchema = z.object({
  inquiryType: z.enum([
    "PRODUCT",
    "POC",
    "EXPOSURE",
    "CONSULTING",
    "PENTEST",
    "PARTNER",
    "OTHER",
  ]),
  product: z.string().trim().min(1).max(100),
  name: z.string().trim().min(2).max(40),
  company: z.string().trim().min(1).max(80),
  title: z.string().trim().max(40).optional().default(""),
  phone: z
    .string()
    .trim()
    .min(8)
    .max(30)
    .regex(/^[0-9+()\-\s]+$/, "연락처 형식을 확인해 주세요."),
  email: z.string().trim().email().max(120),
  assetScale: z.string().trim().max(40).optional().default(""),
  currentEnvironment: z.string().trim().max(60).optional().default(""),
  desiredSchedule: z.string().trim().max(20).optional().default(""),
  message: z.string().trim().min(10).max(3000),
  privacyConsent: z.literal(true),
  website: z.string().max(200).optional().default(""),
});

const labels = {
  PRODUCT: "제품 도입·견적",
  POC: "ASPM 데모·PoC",
  EXPOSURE: "48시간 자산 노출 무료 점검",
  CONSULTING: "보안 컨설팅",
  PENTEST: "침투테스트",
  PARTNER: "파트너십",
  OTHER: "기타",
};
const escapeHtml = (value) =>
  String(value || "-")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

function telegramMessage(data) {
  return [
    "🔐 <b>시큐엔진 홈페이지 신규 문의</b>",
    "",
    `<b>문의 유형</b>  ${escapeHtml(labels[data.inquiryType])}`,
    `<b>관심 제품</b>  ${escapeHtml(data.product)}`,
    `<b>회사 / 담당자</b>  ${escapeHtml(data.company)} / ${escapeHtml(data.name)} ${escapeHtml(data.title)}`,
    `<b>연락처</b>  ${escapeHtml(data.phone)}`,
    `<b>이메일</b>  ${escapeHtml(data.email)}`,
    `<b>대상 규모</b>  ${escapeHtml(data.assetScale)}`,
    `<b>운영환경</b>  ${escapeHtml(data.currentEnvironment)}`,
    `<b>희망 일정</b>  ${escapeHtml(data.desiredSchedule)}`,
    "",
    `<b>문의 내용</b>\n${escapeHtml(data.message)}`,
    "",
    `<i>접수시각: ${new Intl.DateTimeFormat("ko-KR", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Seoul" }).format(new Date())}</i>`,
  ].join("\n");
}

app.get("/api/health", (_request, response) =>
  response.json({
    success: true,
    message: "",
    data: {
      status: "UP",
      telegramConfigured: Boolean(
        process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID,
      ),
    },
  }),
);

app.post("/api/inquiries", inquiryLimiter, async (request, response) => {
  const parsed = inquirySchema.safeParse(request.body);
  if (!parsed.success)
    return response.status(400).json({
      success: false,
      message: parsed.error.issues[0]?.message || "입력값을 확인해 주세요.",
    });
  if (parsed.data.website)
    return response.json({
      success: true,
      message: "문의가 접수되었습니다.",
      data: null,
    });
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (process.env.TELEGRAM_DRY_RUN === "true") {
    console.info("[Telegram dry-run]\n" + telegramMessage(parsed.data));
    return response
      .status(201)
      .json({ success: true, message: "문의가 접수되었습니다.", data: null });
  }
  if (!token || !chatId)
    return response.status(503).json({
      success: false,
      message:
        "현재 온라인 문의 설정을 준비 중입니다. contact@securengine.co.kr로 문의해 주세요.",
    });
  try {
    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: telegramMessage(parsed.data),
          parse_mode: "HTML",
          disable_web_page_preview: true,
        }),
        signal: AbortSignal.timeout(8000),
      },
    );
    const result = await telegramResponse.json();
    if (!telegramResponse.ok || !result.ok)
      throw new Error("Telegram 전송 실패");
    return response
      .status(201)
      .json({ success: true, message: "문의가 접수되었습니다.", data: null });
  } catch (error) {
    console.error(
      "Inquiry notification failed:",
      error instanceof Error ? error.message : error,
    );
    return response.status(502).json({
      success: false,
      message:
        "문의 전송이 지연되고 있습니다. 잠시 후 다시 시도하거나 이메일로 문의해 주세요.",
    });
  }
});

app.post(
  "/api/exposure-assessments",
  assessmentLimiter,
  (request, response) => {
    const parsed = assessmentSchema.safeParse(request.body);
    if (!parsed.success)
      return response.status(400).json({
        success: false,
        message: parsed.error.issues[0]?.message || "입력값을 확인해 주세요.",
      });
    if (parsed.data.website)
      return response
        .status(201)
        .json({
          success: true,
          message: "점검 신청이 접수되었습니다.",
          data: null,
        });
    const now = new Date().toISOString();
    const item = {
      ...parsed.data,
      id: `EXP-${new Date().getFullYear()}-${randomUUID().slice(0, 8).toUpperCase()}`,
      statusToken: randomBytes(24).toString("base64url"),
      verificationValue: `aegis-verification=${randomBytes(12).toString("hex")}`,
      status: "AWAITING_OWNERSHIP_VERIFICATION",
      scope: [
        parsed.data.rootDomain,
        ...parsed.data.additionalScope
          .split(/[\n,]/)
          .map((v) => v.trim())
          .filter(Boolean),
      ],
      createdAt: now,
      updatedAt: now,
    };
    assessments.set(item.id, item);
    return response.status(201).json({
      success: true,
      message:
        "점검 신청이 접수되었습니다. 도메인 소유권 확인을 진행해 주세요.",
      data: { ...publicAssessment(item), statusToken: item.statusToken },
    });
  },
);

app.get("/api/exposure-assessments/:id", (request, response) => {
  const item = readAssessment(request, response);
  if (!item) return;
  return response.json({
    success: true,
    message: "",
    data: publicAssessment(item),
  });
});

app.post(
  "/api/exposure-assessments/:id/verification-request",
  assessmentLimiter,
  (request, response) => {
    const item = readAssessment(request, response);
    if (!item) return;
    if (item.status === "AWAITING_OWNERSHIP_VERIFICATION") {
      item.status = "OWNERSHIP_REVIEW";
      item.updatedAt = new Date().toISOString();
    }
    return response.json({
      success: true,
      message:
        "소유권 확인 요청이 접수되었습니다. 승인 전에는 점검이 시작되지 않습니다.",
      data: publicAssessment(item),
    });
  },
);

const dist = join(root, "dist");
if (existsSync(dist)) {
  app.use(express.static(dist, { maxAge: "1d", index: false }));
  app.use((request, response, next) => {
    if (request.method !== "GET" || request.path.startsWith("/api/"))
      return next();
    return response.sendFile(join(dist, "index.html"));
  });
}
app.use((error, _request, response, _next) => {
  console.error(error.message);
  response
    .status(400)
    .json({ success: false, message: "요청을 처리할 수 없습니다." });
});
// HOST 가 지정되면 해당 주소로만 연다(운영 서버는 127.0.0.1 로 두고 웹 서버가 /api 를 전달한다).
const host = process.env.HOST || undefined;
app.listen(port, host, () =>
  console.info(`Securengine server listening on http://localhost:${port}`),
);
