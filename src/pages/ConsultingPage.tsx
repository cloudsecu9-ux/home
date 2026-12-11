import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import SectionHeading from "../components/SectionHeading";
import { consultingServices } from "../data";

export default function ConsultingPage() {
  return (
    <>
      <Seo
        title="보안 컨설팅"
        description="취약점 분석·평가를 중심으로, 진단 보고서에 머물지 않고 조직이 지속 운영할 수 있는 보안 위험관리 체계를 설계합니다."
      />
      <section className="page-hero page-hero--consulting">
        <div className="container">
          <span className="eyebrow eyebrow--light">보안 컨설팅</span>
          <h1>
            취약점을 정확히 진단하고,
            <br />
            조치까지 이어지게 합니다.
          </h1>
          <p>
            취약점 분석·평가를 중심으로 현황을 진단하고 개선 우선순위를 정한 뒤,
            조직이 스스로 운영할 수 있도록 점검 절차와 도구를 함께 설계합니다.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="컨설팅 분야"
            title="조직의 환경과 문화를 고려한 맞춤 컨설팅 제공"
            description="규제 요구사항과 기술 환경, 실제 운영 여력을 함께 고려합니다."
          />
          <div className="consulting-grid">
            {consultingServices.map(
              ({ icon: Icon, title, text, details, featured }) => (
                <article
                  key={title}
                  className={featured ? "consulting-card--featured" : undefined}
                >
                  <div className="consulting-card-heading">
                    <Icon />
                    <div>
                      <h2>{title}</h2>
                      <p>{text}</p>
                    </div>
                  </div>
                  <ul className="consulting-card-details">
                    {details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </article>
              ),
            )}
          </div>
        </div>
      </section>
      <section className="section section--dark">
        <div className="container">
          <SectionHeading
            eyebrow="HOW WE WORK"
            title="진단 이후의 실행까지 연결합니다"
            description="정형화된 산출물보다 고객사의 운영 방식에 맞는 결과를 만듭니다."
            centered
          />
          <div className="process-grid">
            {[
              [
                "01",
                "Discover",
                "업무와 자산, 기존 도구, 규제 범위를 함께 파악합니다.",
              ],
              [
                "02",
                "Assess",
                "근거 기반으로 현재 수준과 실제 위험을 진단합니다.",
              ],
              [
                "03",
                "Prioritize",
                "효과와 실행 가능성을 고려해 개선 순서를 정합니다.",
              ],
              [
                "04",
                "Operate",
                "ASPM과 운영 절차로 조치 현황을 지속 추적합니다.",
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
        <div className="container split-layout consulting-outcome">
          <div>
            <span className="eyebrow">DELIVERABLES</span>
            <h2>
              의사결정에 필요한 결과를
              <br />
              명확하게 제공합니다.
            </h2>
            <p>
              경영진에게는 위험과 우선순위를, 실무자에게는 구체적인 조치 방법과
              책임·기한을 제공합니다.
            </p>
          </div>
          <ul className="outcome-list">
            <li>
              <CheckCircle2 />
              <span>
                <b>현황과 위험 진단</b>자산·통제·기술 취약점의 근거 기반 분석
              </span>
            </li>
            <li>
              <CheckCircle2 />
              <span>
                <b>단계별 개선 로드맵</b>Quick win부터 중장기 개선까지
                우선순위화
              </span>
            </li>
            <li>
              <CheckCircle2 />
              <span>
                <b>실행 가능한 조치계획</b>담당자, 기한, 증적과 완료 기준을
                명확화
              </span>
            </li>
            <li>
              <CheckCircle2 />
              <span>
                <b>운영·감사 체계</b>반복 점검과 보고에 사용할 데이터 구조 제공
              </span>
            </li>
          </ul>
        </div>
      </section>
      <section className="cta-section">
        <div className="container">
          <div>
            <span>START WITH YOUR CHALLENGE</span>
            <h2>해결해야 할 보안 과제를 알려주세요.</h2>
            <p>
              불필요한 범위를 줄이고 필요한 결과에 집중하는 컨설팅을 제안합니다.
            </p>
          </div>
          <Link className="button button--white" to="/support#inquiry">
            컨설팅 문의 <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
