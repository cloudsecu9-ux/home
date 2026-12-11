import { useState } from "react";
import {
  ArrowRight,
  Bot,
  Check,
  ChevronRight,
  CircleGauge,
  Eye,
  FileCheck2,
  GitBranch,
  KeyRound,
  PlugZap,
  Radar,
  RotateCcw,
  ScanSearch,
  ShieldCheck,
  TicketCheck,
  TimerReset,
  Workflow,
} from "lucide-react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import SectionHeading from "../components/SectionHeading";

const postureComparison = [
  {
    category: "핵심 질문",
    rm: (
      <>
        “우리 시스템의 <b>위험 요소(Risk)가 무엇인가?</b>”
      </>
    ),
    pm: (
      <>
        “우리 시스템이 <b>정상 보안 상태(Desired State)인가?</b>”
      </>
    ),
  },
  {
    category: "운영 방식",
    rm: (
      <>
        <b>수동적·주기적</b>
        <small>Reactive &amp; Periodic · 연/분기별 취약점 진단 및 리포팅</small>
      </>
    ),
    pm: (
      <>
        <b>능동적·상시적</b>
        <small>
          Proactive &amp; Continuous · 24/7 자산·설정 이탈(Drift) 감지
        </small>
      </>
    ),
  },
  {
    category: "주요 대상",
    rm: <>취약점(CVE), 위협 시나리오, 위험 점수</>,
    pm: <>자산, 설정 오류(Misconfiguration), 계정·권한(IAM), 무결성</>,
  },
  {
    category: "조치 방식",
    rm: (
      <>
        담당자 전달 → 회의·검토 → 수동 패치
        <small>수일에서 수주 단위 조치</small>
      </>
    ),
    pm: (
      <>
        AI Agent와 IaC·SOAR 기반 <b>자율 원복</b>
        <small>분 단위 조치</small>
      </>
    ),
  },
  {
    category: "목표 지향",
    rm: <>위험 식별 및 위험 수용·완화 정책 결정</>,
    pm: (
      <>
        <b>보안 기준 상태 유지(Zero-Drift)</b> 및 MTTR-S 단축
      </>
    ),
  },
];

const modules = [
  {
    id: "discover",
    eyebrow: "CONTINUOUS DISCOVERY",
    title: "자산·노출 식별",
    description:
      "온프레미스, 클라우드, API와 외부 노출 정보를 지속 수집해 취약점이 어느 자산과 업무에 영향을 주는지 식별합니다.",
    bullets: [
      "에이전트·API·스캐너 결과 통합",
      "IP·도메인·인증서 기반 자산 연관 분석",
      "미관리 자산과 외부 노출 변화 추적",
    ],
    icon: Radar,
    metric: "DISCOVER",
    metricText: "변화가 생긴 자산을 지속 식별",
  },
  {
    id: "posture",
    eyebrow: "CONTINUOUS POSTURE",
    title: "보안 상태·컴플라이언스",
    description:
      "조직의 Baseline과 실제 운영 상태를 비교해 설정 오류와 통제 미준수를 Finding으로 전환합니다.",
    bullets: [
      "CIS·ISMS-P·ISO 기준 매핑",
      "설정 이탈과 통제 미준수 탐지",
      "판정 근거와 증적 이력 보존",
    ],
    icon: ShieldCheck,
    metric: "ASSESS",
    metricText: "기준과 현재 상태를 지속 비교",
  },
  {
    id: "risk",
    eyebrow: "CONTEXT-AWARE RISK",
    title: "Context 기반 위험 평가",
    description:
      "CVSS만 보지 않고 인터넷 노출, 자산 중요도, 공격 가능성과 적용 통제를 함께 고려해 먼저 처리할 위험을 선별합니다.",
    bullets: [
      "자산 중요도와 노출 Context 반영",
      "공격 가능성과 통제 효과 평가",
      "실제 조치가 필요한 위험 우선순위화",
    ],
    icon: GitBranch,
    metric: "PRIORITIZE",
    metricText: "치명적인 위험에 역량 집중",
  },
  {
    id: "govern",
    eyebrow: "REMEDIATION GOVERNANCE",
    title: "티켓 기반 조치·SLA",
    description:
      "발견된 위험을 담당자와 기한이 있는 티켓으로 발행하고 증적, 검토, 재점검을 거쳐 종결 또는 재오픈합니다.",
    bullets: [
      "심각도별 SLA와 자동 담당자 배정",
      "조치 의견·증적·승인 이력 관리",
      "정책 및 연동 기반 반복 조치 자동화",
    ],
    icon: TicketCheck,
    metric: "REMEDIATE",
    metricText: "발견에서 검증·종결까지 추적",
  },
];

const dashboardViews = {
  posture: {
    label: "보안태세",
    score: 82,
    primary: "준수 자산",
    primaryValue: "82%",
    secondary: "상태 이탈",
    secondaryValue: "37",
    chart: [68, 76, 71, 79, 82],
  },
  sla: {
    label: "SLA",
    score: 91,
    primary: "기한 내 조치",
    primaryValue: "91%",
    secondary: "기한 초과",
    secondaryValue: "8",
    chart: [72, 78, 84, 88, 91],
  },
  finding: {
    label: "Finding",
    score: 74,
    primary: "우선조치 대상",
    primaryValue: "24",
    secondary: "검증 대기",
    secondaryValue: "13",
    chart: [52, 69, 63, 70, 74],
  },
};
type DashboardView = keyof typeof dashboardViews;

function ContinuousLoop() {
  return (
    <div className="autonomous-loop" aria-label="상시 위험관리 순환 구조">
      <div className="loop-core">
        <small>CONTINUOUS</small>
        <strong>ASPM</strong>
        <span>Risk Operations</span>
      </div>
      <div className="loop-orbit loop-orbit--one" />
      <div className="loop-orbit loop-orbit--two" />
      <span className="loop-node loop-node--discover">
        <ScanSearch />
        <b>발견</b>
        <small>Finding</small>
      </span>
      <span className="loop-node loop-node--assess">
        <CircleGauge />
        <b>평가</b>
        <small>Risk</small>
      </span>
      <span className="loop-node loop-node--remediate">
        <Workflow />
        <b>조치</b>
        <small>Ticket</small>
      </span>
      <span className="loop-node loop-node--verify">
        <RotateCcw />
        <b>검증</b>
        <small>Re-check</small>
      </span>
    </div>
  );
}

function DashboardPreview() {
  const [active, setActive] = useState<DashboardView>("posture");
  const view = dashboardViews[active];
  return (
    <div className="dashboard-preview">
      <header>
        <div>
          <small>ASPM LIVE PREVIEW</small>
          <strong>Continuous Risk Overview</strong>
        </div>
        <span>
          <i /> DEMO DATA
        </span>
      </header>
      <nav aria-label="대시보드 미리보기 항목">
        {Object.entries(dashboardViews).map(([key, item]) => (
          <button
            key={key}
            type="button"
            aria-pressed={active === key}
            onClick={() => setActive(key as DashboardView)}
          >
            {item.label}
          </button>
        ))}
      </nav>
      <div className="dashboard-body">
        <div
          className="posture-gauge"
          style={{ "--score": `${view.score * 3.6}deg` } as React.CSSProperties}
        >
          <span>
            <strong>{view.score}</strong>
            <small>POSTURE SCORE</small>
          </span>
        </div>
        <div className="dashboard-metrics">
          <article>
            <small>{view.primary}</small>
            <strong>{view.primaryValue}</strong>
          </article>
          <article>
            <small>{view.secondary}</small>
            <strong>{view.secondaryValue}</strong>
          </article>
        </div>
        <div className="trend-chart" aria-label={`${view.label} 최근 추세`}>
          {view.chart.map((height, index) => (
            <i key={index} style={{ height: `${height}%` }} />
          ))}
        </div>
      </div>
      <footer>
        <span>
          <Check /> 정책 평가 완료
        </span>
        <span>
          <TicketCheck /> 티켓 워크플로 연결
        </span>
        <span>
          <FileCheck2 /> 증적·재점검 추적
        </span>
      </footer>
    </div>
  );
}

export default function HomePage() {
  const [activeModule, setActiveModule] = useState(0);
  const module = modules[activeModule];
  const ModuleIcon = module.icon;
  return (
    <>
      <Seo
        title="상시 자율보안 플랫폼"
        description="시큐엔진 ASPM은 취약점 발견부터 위험 평가, 티켓 조치, 증적과 재점검까지 상시 위험관리 흐름으로 연결합니다."
      />
      <section className="hero hero--autonomous">
        <div className="hero-grid-bg" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="hero-label">
              <Bot /> AUTONOMOUS &amp; CONTINUOUS SECURITY
            </span>
            <h1>
              규제 대응을 넘어,
              <br />
              <em>자율 보안 체계를 구축합니다.</em>
            </h1>
            <p>
              시큐엔진은 상시 취약점 발견에서부터 Context 기반 위험관리 전
              과정을 연결하여 기업 스스로 안전한 보안상태를 유지할 수 있도록 돕습니다.
            </p>
            <strong className="hero-english">
              The Next-Gen Autonomous Security Posture Platform
            </strong>
            <div className="hero-actions">
              <Link
                className="button button--primary"
                to="/support?type=POC#inquiry"
              >
                데모 신청하기 <ArrowRight />
              </Link>
              <Link className="button button--ghost" to="/exposure-assessment">
                48시간 자산 노출 무료 점검
              </Link>
            </div>
            <div className="hero-proof">
              <span>
                <Check /> 취약점 상시 발견
              </span>
              <span>
                <Check /> 실제 위험 우선순위
              </span>
              <span>
                <Check /> 티켓·SLA 기반 조치
              </span>
            </div>
          </div>
          <ContinuousLoop />
        </div>
      </section>

      <section className="section paradigm-section">
        <div className="container">
          <SectionHeading
            eyebrow="PARADIGM SHIFT"
            title="위험관리에서 상태관리로의 전환"
            description="상태관리는 자산의 위협 요소와 설정 오류를 실시간으로 탐지해 선제적 대응을 가능하게 합니다."
            centered
          />
          <div className="paradigm-head paradigm-comparison-head">
            <span>RM · Risk Management</span>
            <ChevronRight aria-hidden="true" />
            <span>PM · Posture Management</span>
          </div>
          <div className="paradigm-grid paradigm-comparison">
            {postureComparison.map(({ category, rm, pm }) => (
              <article key={category}>
                <span className="paradigm-category">{category}</span>
                <p>{rm}</p>
                <ChevronRight aria-hidden="true" />
                <strong>{pm}</strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section module-section">
        <div className="container">
          <SectionHeading
            eyebrow="KEY CAPABILITIES"
            title="상태관리를 완성하는 ASPM의 핵심 기능"
            description="ASPM은 상태관리를 기업 스스로 운영할 수 있도록 하는 자율보안체계 구축 방법론입니다."
          />
          <div
            className="module-tabs"
            role="tablist"
            aria-label="ASPM 핵심 역량"
          >
            {modules.map((item, index) => (
              <button
                key={item.id}
                id={`module-tab-${item.id}`}
                role="tab"
                type="button"
                aria-selected={activeModule === index}
                aria-controls={`module-panel-${item.id}`}
                onClick={() => setActiveModule(index)}
              >
                <item.icon />
                <span>
                  <small>0{index + 1}</small>
                  {item.title}
                </span>
              </button>
            ))}
          </div>
          <div
            className="module-panel"
            id={`module-panel-${module.id}`}
            role="tabpanel"
            aria-labelledby={`module-tab-${module.id}`}
          >
            <div>
              <span className="eyebrow">{module.eyebrow}</span>
              <h3>{module.title}</h3>
              <p>{module.description}</p>
              <ul>
                {module.bullets.map((bullet) => (
                  <li key={bullet}>
                    <Check /> {bullet}
                  </li>
                ))}
              </ul>
            </div>
            <aside>
              <ModuleIcon />
              <small>{module.metric}</small>
              <strong>{module.metricText}</strong>
              <span>
                현재 지원 범위와 연동 환경은 데모에서 확인할 수 있습니다.
              </span>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section--dark how-section">
        <div className="container">
          <SectionHeading
            eyebrow="HOW IT WORKS"
            title="발견에서 끝나지 않고, 검증된 종결까지"
            description="자동화 가능한 항목은 정책과 연동으로 처리하고, 사람의 판단이 필요한 위험은 티켓과 증적으로 통제합니다."
            centered
          />
          <div className="how-grid">
            {[
              {
                no: "01",
                title: "Discover & Map",
                text: "에이전트·API·스캐너로 자산과 취약점을 상시 수집",
                icon: Radar,
              },
              {
                no: "02",
                title: "Analyze & Prioritize",
                text: "노출·중요도·공격 가능성을 조합해 실제 위험 선별",
                icon: CircleGauge,
              },
              {
                no: "03",
                title: "Remediate & Verify",
                text: "담당자 티켓, SLA, 증적과 재점검으로 종결",
                icon: TicketCheck,
              },
            ].map(({ no, title, text, icon: Icon }) => (
              <article key={no}>
                <span>{no}</span>
                <Icon />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="ticket-lifecycle">
            <span>Finding</span>
            <i />
            <span>Risk</span>
            <i />
            <span>Ticket</span>
            <i />
            <span>Evidence</span>
            <i />
            <span>Re-check</span>
            <i />
            <strong>Close / Reopen</strong>
          </div>
        </div>
      </section>

      <section className="section dashboard-section">
        <div className="container split-layout">
          <div>
            <span className="eyebrow">COMPLIANCE &amp; SLA</span>
            <h2>
              경영진에게는 현재 상태를,
              <br />
              담당자에게는 다음 조치를
            </h2>
            <p>
              보안태세 점수와 컴플라이언스 준수율뿐 아니라 Critical 취약점의
              조치기한, 검증 대기와 재오픈까지 하나의 운영 지표로 확인합니다.
            </p>
            <ul className="check-list check-list--dark">
              <li>
                <Check /> SLA 준수율과 기한 초과 위험 실시간 확인
              </li>
              <li>
                <Check /> ISMS-P 등 통제항목과 Finding 자동 연결
              </li>
              <li>
                <Check /> 역할별 보고서와 감사 가능한 변경 이력
              </li>
            </ul>
            <small className="demo-notice">
              화면의 수치는 제품 경험을 설명하기 위한 데모 데이터입니다.
            </small>
          </div>
          <DashboardPreview />
        </div>
      </section>

      <section className="section outcome-section">
        <div className="container">
          <SectionHeading
            eyebrow="MEASURABLE OUTCOMES"
            title="도입 효과는 숫자로 검증합니다"
            description="아래 항목은 일률적인 성능 보장이 아니라 PoC에서 고객 환경별로 측정할 핵심 목표 지표입니다."
            centered
          />
          <div className="outcome-metrics">
            <article>
              <Eye />
              <strong>가시성</strong>
              <span>미관리·외부 노출 자산 식별률</span>
            </article>
            <article>
              <TimerReset />
              <strong>MTTR-S</strong>
              <span>상태 이탈 발견부터 복구까지 시간</span>
            </article>
            <article>
              <TicketCheck />
              <strong>SLA</strong>
              <span>심각도별 기한 내 조치율</span>
            </article>
          </div>
          <blockquote>
            “반복 경보를 처리하는 시간을 줄이고, 중요한 위험이 언제 누구에 의해
            조치되는지 증명하는 운영체계로 전환합니다.”
            <small>ASPM 상시 위험관리 목표</small>
          </blockquote>
        </div>
      </section>

      <section className="section ultimate-goal-section">
        <div className="container">
          <SectionHeading
            eyebrow="ULTIMATE GOAL"
            title="ASPM과 Zero Trust가 완성하는 자율보안 체계"
            description="ASPM이 자산과 보안상태를 지속적으로 판단하고 Zero Trust가 사용자·기기·워크로드의 접근을 실시간 통제해, 발견부터 정책 집행과 재검증까지 스스로 순환하는 보안체계를 완성합니다."
            centered
          />
          <div
            className="zero-trust-architecture"
            aria-label="ASPM과 Zero Trust 연계 아키텍처"
          >
            <article className="zero-trust-system zero-trust-system--aspm">
              <span className="zero-trust-system__icon">
                <CircleGauge />
              </span>
              <small>SECURITY CONTEXT</small>
              <h3>ASPM</h3>
              <p>자산·취약점·설정 이탈·위험·증적을 하나의 Context로 통합</p>
              <div>
                <span>Asset</span>
                <span>Finding</span>
                <span>Posture</span>
                <span>Risk</span>
              </div>
            </article>
            <div className="zero-trust-bridge">
              <span className="zero-trust-bridge__line" aria-hidden="true" />
              <article>
                <PlugZap />
                <div>
                  <strong>Secure API Integration</strong>
                  <small>REST API · Webhook · Connector</small>
                </div>
              </article>
              <article>
                <KeyRound />
                <div>
                  <strong>Token-based Authorization</strong>
                  <small>OAuth 2.0 · OIDC · Scoped Token · RBAC/ABAC</small>
                </div>
              </article>
              <article>
                <ShieldCheck />
                <div>
                  <strong>Policy Enforcement</strong>
                  <small>최소권한 · 만료 · 회전 · 감사로그</small>
                </div>
              </article>
            </div>
            <article className="zero-trust-system zero-trust-system--zt">
              <span className="zero-trust-system__icon">
                <ShieldCheck />
              </span>
              <small>CONTINUOUS VERIFICATION</small>
              <h3>ZERO TRUST</h3>
              <p>
                신원과 기기 상태, 자산 위험을 매 요청마다 검증하고 접근정책 집행
              </p>
              <div>
                <span>Identity</span>
                <span>Device</span>
                <span>Workload</span>
                <span>Policy</span>
              </div>
            </article>
          </div>
          <div className="autonomous-control-loop">
            <strong>
              <RotateCcw /> Autonomous Control Loop
            </strong>
            <div>
              <span>Observe</span>
              <i />
              <span>Decide</span>
              <i />
              <span>Enforce</span>
              <i />
              <span>Verify</span>
              <i />
              <span>Learn</span>
            </div>
            <p>상태 이탈 감지 → 정책 판단 → 최소권한 통제·자동 원복 → 재검증</p>
          </div>
        </div>
      </section>

      <section className="cta-section cta-section--dual">
        <div className="container">
          <div>
            <span>SEE WHAT IS EXPOSED</span>
            <h2>우리 회사의 숨겨진 자산과 보안 이탈 상태를 확인해보세요.</h2>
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
              to="/support?type=POC#inquiry"
            >
              ASPM 데모 신청
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
