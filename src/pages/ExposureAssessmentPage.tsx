import {
  Check,
  ClipboardCheck,
  KeyRound,
  LoaderCircle,
  Radar,
  ShieldCheck,
} from "lucide-react";
import { FormEvent, useState } from "react";
import Seo from "../components/Seo";
import SectionHeading from "../components/SectionHeading";

type Result = {
  id: string;
  statusToken: string;
  rootDomain: string;
  status: string;
  verification: { host: string; value: string };
  scope: string[];
};

const initial = {
  company: "",
  name: "",
  email: "",
  phone: "",
  rootDomain: "",
  additionalScope: "",
  authorizationConfirmed: false,
  safeScanConsent: false,
  privacyConsent: false,
  website: "",
};

export default function ExposureAssessmentPage() {
  const [form, setForm] = useState(initial);
  const [result, setResult] = useState<Result | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const update = (key: keyof typeof form, value: string | boolean) =>
    setForm((v) => ({ ...v, [key]: value }));

  async function submit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const response = await fetch("/api/exposure-assessments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const body = await response.json();
      if (!response.ok || !body.success)
        throw new Error(body.message || "신청을 처리하지 못했습니다.");
      setResult(body.data);
      sessionStorage.setItem(
        `assessment:${body.data.id}`,
        body.data.statusToken,
      );
      setMessage(body.message);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "잠시 후 다시 시도해 주세요.",
      );
    } finally {
      setLoading(false);
    }
  }

  async function requestVerification() {
    if (!result) return;
    setLoading(true);
    setMessage("");
    try {
      const response = await fetch(
        `/api/exposure-assessments/${result.id}/verification-request`,
        {
          method: "POST",
          headers: { "X-Assessment-Token": result.statusToken },
        },
      );
      const body = await response.json();
      if (!response.ok || !body.success) throw new Error(body.message);
      setResult((current) =>
        current ? { ...current, status: body.data.status } : current,
      );
      setMessage(body.message);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "확인 요청에 실패했습니다.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Seo
        title="48시간 자산 노출 무료 점검"
        description="승인된 범위에서 외부 노출 자산과 보안상태를 비침투 방식으로 확인합니다."
      />
      <section className="page-hero exposure-hero">
        <div className="container">
          <span className="eyebrow eyebrow--light">
            48-HOUR EXPOSURE ASSESSMENT
          </span>
          <h1>
            외부에 노출된 자산과
            <br />
            보안 사각지대를 확인하세요.
          </h1>
          <p>
            소유권이 확인된 범위만 안전하게 점검하고, 48시간 내 우선 조치가
            필요한 노출 상태를 정리합니다.
          </p>
        </div>
      </section>
      <section className="section exposure-process">
        <div className="container">
          <SectionHeading
            eyebrow="SAFE BY DESIGN"
            title="승인부터 결과 전달까지 통제된 절차"
            description="신청만으로 스캔하지 않습니다. 소유권과 범위를 확인한 뒤 비침투 방식으로 진행합니다."
            centered
          />
          <div className="exposure-steps">
            {[
              [
                ClipboardCheck,
                "01",
                "신청·범위 등록",
                "대표 도메인과 담당자, 추가 범위를 등록합니다.",
              ],
              [
                KeyRound,
                "02",
                "소유권 확인",
                "DNS TXT로 고객 소유 자산임을 검증합니다.",
              ],
              [
                Radar,
                "03",
                "안전한 외부 점검",
                "승인 범위에서 자산·서비스·보안상태를 수집합니다.",
              ],
              [
                ShieldCheck,
                "04",
                "검토·리포트",
                "전문가가 오탐을 검토하고 우선 조치를 제공합니다.",
              ],
            ].map(([Icon, no, title, text]) => (
              <article key={String(no)}>
                <Icon />
                <small>{String(no)}</small>
                <h2>{String(title)}</h2>
                <p>{String(text)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section exposure-apply" id="apply">
        <div className="container exposure-apply-layout">
          <div>
            <span className="eyebrow">ASSESSMENT SCOPE</span>
            <h2>무료 점검 신청</h2>
            <p>
              대표 도메인을 기준으로 신청하세요. 추가 범위는 검토 후 승인된
              항목만 포함됩니다.
            </p>
            <ul>
              <li>
                <Check /> 인증 우회·비밀번호 대입 금지
              </li>
              <li>
                <Check /> 서비스 부하·취약점 악용 금지
              </li>
              <li>
                <Check /> 승인되지 않은 연관 자산 확장 금지
              </li>
              <li>
                <Check /> 결과 공개 전 전문가 검토
              </li>
            </ul>
          </div>
          {!result ? (
            <form className="exposure-form" onSubmit={submit}>
              <div className="form-grid">
                <label>
                  회사명<span>*</span>
                  <input
                    value={form.company}
                    onChange={(e) => update("company", e.target.value)}
                    required
                  />
                </label>
                <label>
                  담당자<span>*</span>
                  <input
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    minLength={2}
                    required
                  />
                </label>
                <label>
                  회사 이메일<span>*</span>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    required
                  />
                </label>
                <label>
                  연락처<span>*</span>
                  <input
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    required
                  />
                </label>
                <label className="form-wide">
                  대표 도메인<span>*</span>
                  <input
                    value={form.rootDomain}
                    onChange={(e) => update("rootDomain", e.target.value)}
                    placeholder="example.com"
                    pattern="^(?!-)(?:[A-Za-z0-9-]{1,63}\.)+[A-Za-z]{2,63}$"
                    required
                  />
                </label>
              </div>
              <label className="form-wide">
                추가 검토 범위
                <textarea
                  value={form.additionalScope}
                  onChange={(e) => update("additionalScope", e.target.value)}
                  rows={3}
                  placeholder="추가 도메인 또는 공개 IP를 한 줄에 하나씩 입력하세요."
                />
              </label>
              <label className="honeypot" aria-hidden="true">
                웹사이트
                <input
                  tabIndex={-1}
                  value={form.website}
                  onChange={(e) => update("website", e.target.value)}
                />
              </label>
              {[
                [
                  "authorizationConfirmed",
                  "입력한 자산에 대한 점검 요청 권한이 있음을 확인합니다.",
                ],
                [
                  "safeScanConsent",
                  "비침투 방식의 외부 노출 점검 범위에 동의합니다.",
                ],
                [
                  "privacyConsent",
                  "신청 처리와 결과 안내를 위한 개인정보 수집·이용에 동의합니다.",
                ],
              ].map(([key, label]) => (
                <label className="consent" key={key}>
                  <input
                    type="checkbox"
                    checked={Boolean(form[key as keyof typeof form])}
                    onChange={(e) =>
                      update(key as keyof typeof form, e.target.checked)
                    }
                    required
                  />
                  <span>{label}</span>
                </label>
              ))}
              {message && (
                <div className="form-status form-status--error" role="status">
                  {message}
                </div>
              )}
              <button
                className="button button--primary button--submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <LoaderCircle className="spin" /> 처리 중
                  </>
                ) : (
                  "소유권 확인 시작"
                )}
              </button>
            </form>
          ) : (
            <div className="verification-card">
              <span className="eyebrow">DNS OWNERSHIP VERIFICATION</span>
              <h2>신청번호 {result.id}</h2>
              <p>{message}</p>
              <ol>
                <li>DNS 관리 화면에서 아래 TXT 레코드를 등록합니다.</li>
                <li>DNS 전파 후 확인 요청 버튼을 누릅니다.</li>
                <li>담당자가 범위와 소유권을 확인한 뒤 점검을 시작합니다.</li>
              </ol>
              <dl>
                <div>
                  <dt>Host</dt>
                  <dd>{result.verification.host}</dd>
                </div>
                <div>
                  <dt>Value</dt>
                  <dd>{result.verification.value}</dd>
                </div>
                <div>
                  <dt>상태</dt>
                  <dd>
                    {result.status === "OWNERSHIP_REVIEW"
                      ? "소유권 검토 중"
                      : "소유권 확인 대기"}
                  </dd>
                </div>
              </dl>
              <button
                className="button button--primary"
                onClick={requestVerification}
                disabled={loading || result.status === "OWNERSHIP_REVIEW"}
              >
                {result.status === "OWNERSHIP_REVIEW"
                  ? "확인 요청 완료"
                  : "DNS 등록 확인 요청"}
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
