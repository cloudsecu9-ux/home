import {
  ArrowRight,
  Check,
  CircleGauge,
  ClipboardList,
  ListChecks,
  RotateCcw,
  ScanSearch,
  ShieldCheck,
  TicketCheck,
  Workflow,
} from "lucide-react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import SectionHeading from "../components/SectionHeading";

const problems = [
  {
    title: "점검이 1년에 한두 번뿐입니다",
    text: "정기 점검 사이에 바뀐 설정과 새로 알려진 취약점은 다음 점검 때까지 알기 어렵습니다.",
  },
  {
    title: "결과가 엑셀로 흩어져 있습니다",
    text: "무엇부터 조치해야 하는지, 누가 맡았는지, 끝났는지를 한눈에 확인하기 어렵습니다.",
  },
  {
    title: "점검 인력과 시간이 부족합니다",
    text: "서버와 DB가 늘어날수록 수작업 점검과 보고서 작성의 부담이 커집니다.",
  },
];

const services = [
  {
    icon: ScanSearch,
    title: "상시 취약점 점검",
    text: "서버와 DB의 보안 설정을 정해진 주기로 자동 점검하고, 취약한 항목을 위험도별로 정리해 조치까지 관리합니다.",
    details: [
      "Agent가 서버·DB 설정을 주기적으로 점검",
      "국내 점검 기준을 시스템에 맞게 적용",
      "조치 담당자·기한 지정과 재점검",
    ],
    to: "/products/infra-scan",
    action: "상시 취약점 점검 알아보기",
    featured: true,
  },
  {
    icon: ListChecks,
    title: "취약점 분석·평가 컨설팅",
    text: "전자금융기반시설, 주요정보통신기반시설 등 기준에 맞춰 취약점을 진단하고, 실제 위험과 조치 우선순위를 정리해 드립니다.",
    details: [
      "서버·네트워크·DB·웹 점검",
      "위험도 산정과 조치 우선순위",
      "이행점검으로 조치 결과 확인",
    ],
    to: "/consulting",
    action: "컨설팅 알아보기",
  },
  {
    icon: ShieldCheck,
    title: "침투테스트",
    text: "실제 공격 흐름을 따라 취약점이 악용될 수 있는지 전문가가 직접 검증합니다.",
    details: [
      "공격 경로 기반 점검",
      "전문가 검토·승인 후 결과 제공",
      "개선 방안과 재검증",
    ],
    to: "/penetration-testing",
    action: "침투테스트 알아보기",
  },
];

const steps = [
  {
    no: "01",
    icon: ClipboardList,
    title: "대상 등록",
    text: "점검할 서버·DB·클라우드를 등록하고 점검 기준과 주기를 정합니다.",
  },
  {
    no: "02",
    icon: ScanSearch,
    title: "상시 점검",
    text: "Agent가 정해진 주기로 설정 상태를 점검하고 결과를 보냅니다.",
  },
  {
    no: "03",
    icon: TicketCheck,
    title: "결과 분석·조치",
    text: "취약한 항목을 위험도별로 정리하고 담당자에게 조치를 요청합니다.",
  },
  {
    no: "04",
    icon: RotateCcw,
    title: "재점검·보고",
    text: "조치 결과를 다시 확인하고, 현황과 결과를 보고서로 남깁니다.",
  },
];

const deliverables = [
  ["점검 결과서", "점검 항목별 양호·취약 여부와 판단 근거"],
  ["위험도별 조치 현황", "무엇을, 누가, 언제까지 조치하는지와 진행 상태"],
  ["조치 후 재점검 결과", "조치 전후 상태 비교와 개선 여부"],
  ["정기 보고서", "경영진·감사 대응에 사용할 수 있는 현황 보고"],
];

function ContinuousLoop() {
  return (
    <div className="autonomous-loop" aria-label="상시 점검 순환 구조">
      <div className="loop-core">
        <small>CONTINUOUS</small>
        <strong>상시 점검</strong>
        <span>발견 → 조치 → 검증</span>
      </div>
      <div className="loop-orbit loop-orbit--one" />
      <div className="loop-orbit loop-orbit--two" />
      <span className="loop-node loop-node--discover">
        <ScanSearch />
        <b>점검</b>
        <small>Check</small>
      </span>
      <span className="loop-node loop-node--assess">
        <CircleGauge />
        <b>평가</b>
        <small>Risk</small>
      </span>
      <span className="loop-node loop-node--remediate">
        <Workflow />
        <b>조치</b>
        <small>Fix</small>
      </span>
      <span className="loop-node loop-node--verify">
        <RotateCcw />
        <b>재점검</b>
        <small>Re-check</small>
      </span>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <Seo
        title="상시 취약점 점검·보안 컨설팅"
        description="시큐엔진은 서버·DB 취약점을 상시 점검하고, 위험도별 조치와 재점검까지 관리합니다. 취약점 분석·평가 컨설팅과 침투테스트도 제공합니다."
      />
      <section className="hero hero--autonomous">
        <div className="hero-grid-bg" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="hero-label">
              <ScanSearch /> 취약점 점검 · 보안 컨설팅
            </span>
            <h1>
              서버·DB 취약점을
              <br />
              <em>상시 점검하고, 조치까지 관리합니다.</em>
            </h1>
            <p>
              시큐엔진은 Agent 기반 상시 취약점 점검과 보안 컨설팅을
              제공합니다. 점검 결과를 위험도별로 정리하고, 담당자 조치와
              재점검까지 한 번에 확인할 수 있습니다.
            </p>
            <div className="hero-actions">
              <Link
                className="button button--primary"
                to="/support?type=CONSULTING#inquiry"
              >
                점검 상담 신청 <ArrowRight />
              </Link>
              <Link className="button button--ghost" to="/exposure-assessment">
                48시간 자산 노출 무료 점검
              </Link>
            </div>
            <div className="hero-proof">
              <span>
                <Check /> 주기적 자동 점검
              </span>
              <span>
                <Check /> 국내 점검 기준 반영
              </span>
              <span>
                <Check /> 조치·재점검까지 관리
              </span>
            </div>
          </div>
          <ContinuousLoop />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="이런 고민이 있으신가요?"
            title="취약점 점검, 아직도 수작업으로 하고 계신가요?"
            centered
          />
          <div className="benefit-grid">
            {problems.map(({ title, text }, index) => (
              <article key={title}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <SectionHeading
            eyebrow="시큐엔진이 하는 일"
            title="점검에서 조치까지, 필요한 서비스를 제공합니다"
            description="상시 취약점 점검을 중심으로, 전문가의 분석·평가와 모의 침투로 점검 결과를 보완합니다."
          />
          <div className="consulting-grid">
            {services.map(
              ({ icon: Icon, title, text, details, to, action, featured }) => (
                <article
                  key={title}
                  className={featured ? "consulting-card--featured" : undefined}
                >
                  <div className="consulting-card-heading">
                    <Icon />
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  </div>
                  <ul className="consulting-card-details">
                    {details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                  <Link className="text-link" to={to}>
                    {action} <ArrowRight />
                  </Link>
                </article>
              ),
            )}
          </div>
        </div>
      </section>

      <section className="section section--dark how-section">
        <div className="container">
          <SectionHeading
            eyebrow="진행 방식"
            title="이렇게 진행됩니다"
            description="한 번 설정해 두면 정해진 주기로 점검이 반복되고, 결과는 조치와 재점검으로 이어집니다."
            centered
          />
          <div className="how-grid how-grid--four">
            {steps.map(({ no, title, text, icon: Icon }) => (
              <article key={no}>
                <span>{no}</span>
                <Icon />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split-layout consulting-outcome">
          <div>
            <span className="eyebrow">제공 결과</span>
            <h2>
              점검 결과를 바로 쓸 수 있는
              <br />
              형태로 드립니다.
            </h2>
            <p>
              담당자에게는 해야 할 조치를, 관리자와 감사 담당자에게는 현재
              상태와 근거를 보여 드립니다.
            </p>
          </div>
          <ul className="outcome-list">
            {deliverables.map(([title, text]) => (
              <li key={title}>
                <Check />
                <span>
                  <b>{title}</b>
                  {text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cta-section cta-section--dual">
        <div className="container">
          <div>
            <span>상담·무료 점검</span>
            <h2>우리 회사의 외부 노출 자산부터 확인해 보세요.</h2>
            <p>
              도메인과 점검 권한을 확인한 후 승인된 범위에서 48시간 자산 노출
              점검을 진행합니다.
            </p>
          </div>
          <div className="cta-actions">
            <Link className="button button--white" to="/exposure-assessment">
              무료 자산 상태 리포트 신청 <ArrowRight />
            </Link>
            <Link
              className="button button--dark-ghost"
              to="/support?type=CONSULTING#inquiry"
            >
              점검 상담 신청
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
