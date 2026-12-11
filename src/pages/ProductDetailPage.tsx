import { ArrowRight, Check, PlugZap } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import Seo from "../components/Seo";
import SectionHeading from "../components/SectionHeading";
import { products } from "../data";

const workShifts = [
  [
    "정기 평가와 담당자 판단으로 위험을 식별·등록",
    "취약점과 Baseline 이탈을 상시 발견해 위험 후보 생성",
  ],
  [
    "위협·취약성·영향을 평가해 처리 전략과 수용 여부 결정",
    "자산 Context와 실제 공격 가능성으로 조치 우선순위 산정",
  ],
  [
    "위험 소유자·승인자와 처리계획 중심의 거버넌스",
    "담당자 티켓·SLA·증적을 연결해 계획을 실행으로 전환",
  ],
  [
    "위험대장과 정기 보고를 통해 잔여 위험을 관리",
    "재점검과 상태 변화를 추적해 안전한 상태를 지속 유지",
  ],
];

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = products.find((item) => item.slug === slug);
  if (!product) return <Navigate to="/products" replace />;
  const Icon = product.icon;
  const isAspm = product.slug === "aspm";
  return (
    <>
      <Seo title={product.name} description={product.description} />
      <section className="product-hero">
        <div className="container product-hero__inner">
          <div>
            <span className="eyebrow eyebrow--light">{product.eyebrow}</span>
            <h1>{product.name}</h1>
            <p>{product.description}</p>
            <div className="hero-actions">
              <Link className="button button--white" to="/support#inquiry">
                상담 요청 <ArrowRight />
              </Link>
              <Link className="button button--dark-ghost" to="/products">
                전체 제품
              </Link>
            </div>
          </div>
          <div className="product-hero__icon">
            <Icon />
          </div>
        </div>
      </section>
      <section className="section section--tint">
        <div className="container">
          <SectionHeading
            eyebrow="이런 어려움이 있다면"
            title={product.problem}
            centered
          />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="도입 후 달라지는 점"
            title="보안 업무가 더 빠르고, 명확해집니다"
            centered
          />
          <div className="benefit-grid">
            {product.outcomes.map((item, i) => (
              <article key={item}>
                <span>0{i + 1}</span>
                <h3>{item}</h3>
                <p>{product.highlights[i] || product.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--tint">
        <div className="container split-layout">
          <div>
            <SectionHeading
              eyebrow="주요 기능"
              title="이렇게 해결합니다"
              description={product.summary}
            />
            <ul className="feature-list">
              {product.highlights.map((item) => (
                <li key={item}>
                  <Check />
                  <div>
                    <strong>{item}</strong>
                    <p>
                      업무 기준과 조직 환경에 맞게 설정하고 실행 이력을 투명하게
                      관리합니다.
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="detail-panel">
            <div className="detail-panel__top">
              <small>{product.eyebrow}</small>
              <b>{product.name}</b>
            </div>
            <div className="detail-steps">
              <span>
                수집<small>데이터 수집</small>
              </span>
              <i />
              <span>
                분석<small>기준 기반 분석</small>
              </span>
              <i />
              <span>
                조치<small>조치와 추적</small>
              </span>
            </div>
            <div className="detail-log">
              <p>
                <i className="ok" /> 연결 상태 정상
              </p>
              <p>
                <i className="ok" /> 정책 프로파일 적용
              </p>
              <p>
                <i /> 담당자 조치 진행 중
              </p>
            </div>
          </div>
        </div>
      </section>
      {isAspm && (
        <section className="section api-section">
          <div className="container">
            <SectionHeading
              eyebrow="OPEN & EXTENSIBLE"
              title="API가 확장하는 통합 보안 운영"
              description="ASPM은 데이터가 머무는 또 하나의 사일로가 아니라, 조직의 보안 시스템을 연결하는 운영 허브입니다."
              centered
            />
            <div className="api-architecture">
              <div>
                <span>AWS</span>
                <span>Azure</span>
                <span>GCP</span>
                <span>CMDB</span>
                <span>Scanner</span>
                <span>SIEM</span>
              </div>
              <section>
                <PlugZap />
                <small>REST API · WEBHOOK · CONNECTOR</small>
                <strong>ASPM Integration Hub</strong>
                <p>자산 식별 · 데이터 정규화 · 통제 매핑 · 워크플로 자동화</p>
              </section>
              <div>
                <span>Risk</span>
                <span>Ticket</span>
                <span>Report</span>
                <span>Approval</span>
              </div>
            </div>
          </div>
        </section>
      )}
      {isAspm && (
        <section className="section work-shift-section">
          <div className="container">
            <SectionHeading
              eyebrow="WAYS OF WORKING"
              title="일하는 방식의 변화"
              description="주기적인 위험 식별과 보고에 머물던 업무를 상시 발견, 우선순위 판단, 책임 있는 조치와 재점검이 연결되는 운영 방식으로 전환합니다."
              centered
            />
            <div className="work-shift-grid">
              {workShifts.map(([before, after], index) => (
                <article key={before}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <small>기존 업무</small>
                    <p>{before}</p>
                  </div>
                  <ArrowRight />
                  <div>
                    <small>ASPM 기반 업무</small>
                    <strong>{after}</strong>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
      <section className="cta-section">
        <div className="container">
          <div>
            <span>{product.name.toUpperCase()}</span>
            <h2>우리 환경에 맞는 도입 방법을 상담해 보세요.</h2>
            <p>점검 대상과 업무에 맞춰 도입 범위와 진행 방식을 안내합니다.</p>
          </div>
          <Link className="button button--white" to="/support#inquiry">
            상담 요청 <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
