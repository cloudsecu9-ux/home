import { CheckCircle2, LoaderCircle, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { products } from "../data";

type Status = {
  kind: "idle" | "loading" | "success" | "error";
  message?: string;
};
const initial = {
  inquiryType: "PRODUCT",
  product: products[0].name,
  name: "",
  company: "",
  title: "",
  phone: "",
  email: "",
  assetScale: "",
  currentEnvironment: "",
  desiredSchedule: "",
  message: "",
  privacyConsent: false,
  website: "",
};
const inquiryTypes = [
  "PRODUCT",
  "POC",
  "EXPOSURE",
  "CONSULTING",
  "PENTEST",
  "PARTNER",
  "OTHER",
];

export default function ContactForm() {
  const [searchParams] = useSearchParams();
  const requestedType = searchParams.get("type") ?? "";
  const initialForm = () => ({
    ...initial,
    inquiryType: inquiryTypes.includes(requestedType)
      ? requestedType
      : "PRODUCT",
    message:
      requestedType === "EXPOSURE"
        ? "48시간 자산 노출 무료 점검을 신청합니다. 점검 대상 도메인과 승인 범위는 담당자와 협의하겠습니다."
        : "",
  });
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const update = (key: keyof typeof form, value: string | boolean) =>
    setForm((current) => ({ ...current, [key]: value }));
  async function submit(event: FormEvent) {
    event.preventDefault();
    setStatus({ kind: "loading" });
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
      };
      if (!response.ok || !data.success)
        throw new Error(data.message || "문의 전송에 실패했습니다.");
      setStatus({
        kind: "success",
        message: "문의가 접수되었습니다. 확인 후 빠르게 연락드리겠습니다.",
      });
      setForm(initialForm());
    } catch (error) {
      setStatus({
        kind: "error",
        message:
          error instanceof Error
            ? error.message
            : "잠시 후 다시 시도해 주세요.",
      });
    }
  }
  return (
    <form className="inquiry-form" onSubmit={submit}>
      <div className="form-grid">
        <label>
          문의 유형<span>*</span>
          <select
            value={form.inquiryType}
            onChange={(e) => update("inquiryType", e.target.value)}
            required
          >
            <option value="PRODUCT">제품 도입·견적</option>
            <option value="POC">ASPM 데모·PoC</option>
            <option value="EXPOSURE">48시간 자산 노출 무료 점검</option>
            <option value="CONSULTING">보안 컨설팅</option>
            <option value="PENTEST">침투테스트</option>
            <option value="PARTNER">파트너십</option>
            <option value="OTHER">기타</option>
          </select>
        </label>
        <label>
          관심 제품<span>*</span>
          <select
            value={form.product}
            onChange={(e) => update("product", e.target.value)}
            required
          >
            {products.map((item) => (
              <option key={item.slug} value={item.name}>
                {item.name}
              </option>
            ))}
            <option value="컨설팅">보안 컨설팅</option>
            <option value="침투테스트">AI 기반 침투테스트</option>
            <option value="미정">도입 상담 후 결정</option>
          </select>
        </label>
        <label>
          이름<span>*</span>
          <input
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            minLength={2}
            maxLength={40}
            autoComplete="name"
            required
            placeholder="홍길동"
          />
        </label>
        <label>
          회사명<span>*</span>
          <input
            value={form.company}
            onChange={(e) => update("company", e.target.value)}
            maxLength={80}
            autoComplete="organization"
            required
            placeholder="회사명"
          />
        </label>
        <label>
          직책
          <input
            value={form.title}
            onChange={(e) => update("title", e.target.value)}
            maxLength={40}
            autoComplete="organization-title"
            placeholder="정보보호 담당자"
          />
        </label>
        <label>
          연락처<span>*</span>
          <input
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            maxLength={30}
            autoComplete="tel"
            required
            placeholder="010-0000-0000"
          />
        </label>
        <label>
          이메일<span>*</span>
          <input
            type="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            maxLength={120}
            autoComplete="email"
            required
            placeholder="name@company.co.kr"
          />
        </label>
        <label>
          대상 규모
          <select
            value={form.assetScale}
            onChange={(e) => update("assetScale", e.target.value)}
          >
            <option value="">선택해 주세요</option>
            <option>100대 미만</option>
            <option>100–499대</option>
            <option>500–1,999대</option>
            <option>2,000대 이상</option>
            <option>협의 필요</option>
          </select>
        </label>
        <label>
          현재 운영환경
          <select
            value={form.currentEnvironment}
            onChange={(e) => update("currentEnvironment", e.target.value)}
          >
            <option value="">선택해 주세요</option>
            <option>온프레미스 중심</option>
            <option>클라우드 중심</option>
            <option>하이브리드</option>
            <option>망분리·폐쇄망</option>
            <option>확인 필요</option>
          </select>
        </label>
        <label>
          희망 일정
          <input
            type="month"
            value={form.desiredSchedule}
            onChange={(e) => update("desiredSchedule", e.target.value)}
          />
        </label>
      </div>
      <label className="form-wide">
        문의 내용<span>*</span>
        <textarea
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          minLength={10}
          maxLength={3000}
          rows={6}
          required
          placeholder="해결하려는 업무, 현재 사용 중인 도구, 연동이 필요한 시스템을 알려주시면 더 정확하게 안내해 드립니다."
        />
      </label>
      <label className="honeypot" aria-hidden="true">
        웹사이트
        <input
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => update("website", e.target.value)}
        />
      </label>
      <label className="consent">
        <input
          type="checkbox"
          checked={form.privacyConsent}
          onChange={(e) => update("privacyConsent", e.target.checked)}
          required
        />
        <span>
          상담을 위한 개인정보 수집·이용에 동의합니다. 수집 정보는 문의 답변
          목적으로만 사용되며 목적 달성 후 지체 없이 파기합니다.
        </span>
      </label>
      {status.kind !== "idle" && status.kind !== "loading" && (
        <div
          className={`form-status form-status--${status.kind}`}
          role="status"
        >
          {status.kind === "success" && <CheckCircle2 />}
          {status.message}
        </div>
      )}
      <button
        className="button button--primary button--submit"
        disabled={status.kind === "loading"}
      >
        {status.kind === "loading" ? (
          <>
            <LoaderCircle className="spin" /> 전송 중
          </>
        ) : (
          <>
            <Send /> 문의 보내기
          </>
        )}
      </button>
      <p className="form-note">
        입력한 상담 내용은 암호화된 연결을 통해 서버로 전송되며 담당자에게
        실시간 알림됩니다.
      </p>
    </form>
  );
}
