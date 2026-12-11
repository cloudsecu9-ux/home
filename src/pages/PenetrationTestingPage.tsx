import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Crosshair,
  FileSearch,
  Fingerprint,
  Network,
  Radar,
  RotateCcw,
  Route,
  ShieldCheck,
  Target,
} from "lucide-react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import SectionHeading from "../components/SectionHeading";

const attackStages = [
  ["01", "Reconnaissance", "외부 노출과 공격 표면 식별"],
  ["02", "Initial Access", "초기 침투 가능성 검증"],
  ["03", "Execution", "승인된 범위의 실행 통제 확인"],
  ["04", "Persistence", "지속 접근 방어체계 점검"],
  ["05", "Lateral Movement", "내부 확산 경로 검증"],
  ["06", "Collection", "중요정보 접근 가능성 확인"],
  ["07", "Impact", "업무 영향과 탐지·대응 평가"],
];

const serviceAreas = [
  {
    icon: Radar,
    title: "외부 공격표면",
    text: "인터넷에 노출된 자산과 서비스, 잘못된 구성과 알려지지 않은 진입점을 공격자 관점에서 확인합니다.",
  },
  {
    icon: Target,
    title: "웹·API",
    text: "업무 흐름과 권한 구조를 이해하고 인증, 인가, 데이터 처리 과정의 실제 악용 가능성을 검증합니다.",
  },
  {
    icon: Fingerprint,
    title: "계정·클라우드",
    text: "계정 탈취와 권한 오남용 시나리오를 중심으로 클라우드와 SaaS 환경의 방어 수준을 확인합니다.",
  },
  {
    icon: Network,
    title: "내부 침투·확산",
    text: "초기 접근 이후 중요 시스템까지 이어질 수 있는 신뢰관계와 횡적 이동 경로를 제한된 범위에서 검증합니다.",
  },
];

export default function PenetrationTestingPage() {
  return (
    <>
      <Seo
        title="AI 기반 침투테스트"
        description="MITRE ATT&CK과 Cyber Kill Chain 기반 실제 공격 시나리오에 AI Nuclei 보조 분석을 결합한 시큐엔진 침투테스트입니다."
      />
      <section className="page-hero penetration-hero">
        <div className="container penetration-hero__inner">
          <div>
            <span className="eyebrow eyebrow--light">
              AI-ASSISTED PENETRATION TESTING
            </span>
            <h1>
              체크리스트가 아닌,
              <br />
              <em>실제 공격의 흐름으로 검증합니다.</em>
            </h1>
            <p className="penetration-hero__description">
              <span>AI를 이용해 현실적인 공격 시나리오를 설계하고,</span>
              <span>침투·탐지·대응 체계가 실제로 작동하는지 확인합니다.</span>
            </p>
            <br></br>
            <div className="hero-actions">
              <Link className="button button--white" to="/support#inquiry">
                침투테스트 상담 <ArrowRight />
              </Link>
              <Link className="button button--dark-ghost" to="/products/aspm">
                ASPM 연계 보기
              </Link>
            </div>
          </div>
          <div className="attack-map" aria-label="공격 시나리오 분석 흐름">
            <div className="attack-map__core">
              <Crosshair />
              <small>THREAT-INFORMED</small>
              <strong>
                ATT&amp;CK
                <br />
                VALIDATION
              </strong>
            </div>
            <span className="attack-node attack-node--1">Attack Surface</span>
            <span className="attack-node attack-node--2">Threat Scenario</span>
            <span className="attack-node attack-node--3">Detection</span>
            <span className="attack-node attack-node--4">Response</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="THREAT-INFORMED APPROACH"
            title="취약점 개수가 아니라, 도달 가능한 공격 경로 검증"
            description="기술 취약점, 계정과 권한, 네트워크 신뢰관계, 중요 자산을 하나의 시나리오로 연결해 실질적인 사업 위험을 설명합니다."
            centered
          />
          <div
            className="attack-stage-grid"
            role="list"
            aria-label="위협 기반 공격 경로 7단계"
          >
            {attackStages.map(([no, title, text]) => (
              <article key={no} role="listitem">
                <span>{no}</span>
                <h2>{title}</h2>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <p className="framework-note">
            Cyber Kill Chain의 공격 진행 관점과 MITRE ATT&amp;CK의 전술·기술
            체계를 결합해 범위와 증적을 구조화합니다.
          </p>
        </div>
      </section>

      <section className="section penetration-ai">
        <div className="container split-layout">
          <div>
            <span className="eyebrow eyebrow--light">
              HUMAN-LED · AI-ASSISTED
            </span>
            <h2>
              전문가의 판단에
              <br />
              AI의 속도와 일관성을 더합니다.
            </h2>
            <p>
              침투 시나리오의 승인과 최종 판정은 전문가가 수행합니다. AI Nuclei 기능은 반복 탐색과 증적 분석을 보조해 더 넓은 범위를
              빠르게 확인하고, 결과의 재현성과 설명력을 높입니다.
            </p>
            <ul className="check-list">
              <li>
                <CheckCircle2 /> 신규 CVE·보안 권고 기반 Nuclei 템플릿 초안 생성
              </li>
              <li>
                <CheckCircle2 /> HTTP 요청·응답 증적의 맥락 분석과 오탐 후보
                분류
              </li>
              <li>
                <CheckCircle2 /> 자산 중요도와 발견 결과를 연결한 공격경로 후보
                제안
              </li>
              <li>
                <CheckCircle2 /> CWE·CVE와 ISMS-P 통제 매핑 및 조치 가이드 생성
              </li>
            </ul>
          </div>
          <div className="ai-lab">
            <header>
              <Bot />
              <div>
                <small>SECURENGINE AI NUCLEI</small>
                <strong>Analyst Copilot</strong>
              </div>
              <span>IN DEVELOPMENT</span>
            </header>
            <div className="ai-lab__flow">
              <div>
                <FileSearch />
                <span>SCAN EVIDENCE</span>
              </div>
              <i />
              <div>
                <Route />
                <span>ATTACK PATH</span>
              </div>
              <i />
              <div>
                <ShieldCheck />
                <span>REMEDIATION</span>
              </div>
            </div>
            <footer>
              <p>
                <i className="ok" /> 전문가 검토·승인
              </p>
              <p>
                <i /> 원본 증적 무결성 유지
              </p>
            </footer>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="ASSESSMENT SCOPE"
            title="환경과 위협에 맞춰 검증 범위를 설계합니다"
            description="무분별한 자동 스캔이 아니라 업무 영향, 허용 시간, 제외 대상과 중단 조건을 먼저 합의합니다."
          />
          <div className="penetration-area-grid">
            {serviceAreas.map(({ icon: Icon, title, text }) => (
              <article key={title}>
                <Icon />
                <h2>{title}</h2>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <SectionHeading
            eyebrow="ENGAGEMENT PROCESS"
            title="안전한 통제 아래, 공격의 전 과정을 검증합니다"
            centered
          />
          <div className="penetration-process">
            {[
              [
                "01",
                "범위·통제 합의",
                "대상, 허용기법, 시간창, 연락망과 즉시 중단 조건을 정합니다.",
              ],
              [
                "02",
                "위협 시나리오",
                "산업과 중요 자산에 맞춰 ATT&CK 기반 공격 가설을 수립합니다.",
              ],
              [
                "03",
                "통제된 침투검증",
                "승인된 시나리오를 재현하며 탐지·차단·대응 여부를 함께 확인합니다.",
              ],
              [
                "04",
                "AI 보조 분석",
                "Nuclei 결과와 증적을 분석해 오탐 후보와 연계 공격경로를 검토합니다.",
              ],
              [
                "05",
                "위험·조치 연결",
                "발견사항을 영향과 우선순위로 정리하고 ASPM 조치 티켓과 연결합니다.",
              ],
              [
                "06",
                "재검증·종결",
                "개선조치의 효과를 재검증하고 경영진·실무자 보고서를 제공합니다.",
              ],
            ].map(([no, title, text]) => (
              <article key={no}>
                <span>{no}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split-layout penetration-outcome">
          <div>
            <span className="eyebrow">DELIVERABLES</span>
            <h2>
              발견에서 끝나지 않고
              <br />
              조치 가능한 결과로 남깁니다.
            </h2>
            <p>
              기술 증적과 공격 경로, 사업 영향, 탐지·대응 결과를 역할별로 이해할
              수 있게 제공하고 개선 완료까지 추적합니다.
            </p>
          </div>
          <ul className="outcome-list">
            <li>
              <Crosshair />
              <span>
                <b>공격 시나리오 및 ATT&amp;CK 매핑</b>진입점부터 중요 자산까지
                단계별 경로와 검증 결과
              </span>
            </li>
            <li>
              <ShieldCheck />
              <span>
                <b>탐지·대응 통제 평가</b>예방 통제뿐 아니라 로그, 경보와 대응
                절차의 작동 여부
              </span>
            </li>
            <li>
              <Bot />
              <span>
                <b>AI 보조 증적 분석</b>재현 가능한 원본 증적과 전문가 확정 판정
                이력
              </span>
            </li>
            <li>
              <RotateCcw />
              <span>
                <b>조치계획 및 재검증</b>우선순위, 책임자, 기한과 완료 기준을
                포함한 개선 추적
              </span>
            </li>
          </ul>
        </div>
      </section>

      <section className="penetration-safety">
        <div className="container">
          <ShieldCheck />
          <div>
            <strong>승인된 범위와 안전을 최우선으로 합니다.</strong>
            <p>
              모든 테스트는 서면 승인, 명확한 Rules of Engagement, 최소 영향
              원칙과 비상 중단 절차 아래 수행합니다. AI가 독립적으로 공격하거나
              결과를 최종 확정하지 않습니다.
            </p>
          </div>
        </div>
      </section>
      <section className="cta-section">
        <div className="container">
          <div>
            <span>VALIDATE WHAT REALLY MATTERS</span>
            <h2>우리 조직의 실제 공격 경로를 확인해 보세요.</h2>
            <p>
              대상 환경과 우려하는 위협을 알려주시면 안전한 검증 범위와 성공
              기준을 제안합니다.
            </p>
          </div>
          <Link className="button button--white" to="/support#inquiry">
            침투테스트 문의 <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
