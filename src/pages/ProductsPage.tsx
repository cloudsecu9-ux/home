import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import SectionHeading from "../components/SectionHeading";
import { products } from "../data";

export default function ProductsPage() {
  return (
    <>
      <Seo
        title="보안 제품"
        description="ASPM, 인프라 취약점 점검, 수탁사 점검, Security ITSM, 개인정보 접속기록 관리 제품을 확인하세요."
      />
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow--light">PRODUCTS</span>
          <h1>
            현장에서 쓰이는 기능부터,
            <br />
            전사 위험관리까지
          </h1>
          <p>
            독립적인 보안 업무를 빠르게 개선하고, 필요할 때 하나의 통합
            플랫폼으로 연결할 수 있습니다.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="product-list">
            {products.map(
              (
                { slug, name, eyebrow, description, highlights, icon: Icon },
                index,
              ) => (
                <article key={slug} className="product-row">
                  <div className="product-row__number">0{index + 1}</div>
                  <div className="product-row__icon">
                    <Icon />
                  </div>
                  <div>
                    <small>{eyebrow}</small>
                    <h2>{name}</h2>
                    <p>{description}</p>
                    <ul>
                      {highlights.slice(0, 3).map((item) => (
                        <li key={item}>
                          <Check /> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    className="circle-link"
                    to={`/products/${slug}`}
                    aria-label={`${name} 상세보기`}
                  >
                    <ArrowRight />
                  </Link>
                </article>
              ),
            )}
          </div>
        </div>
      </section>
      <section className="cta-strip">
        <div className="container">
          <SectionHeading
            title="어떤 제품부터 시작해야 할지 고민되시나요?"
            description="현재 업무와 연동 환경을 확인해 가장 효과가 빠른 도입 순서를 제안합니다."
          />
          <Link className="button button--primary" to="/support#inquiry">
            제품 구성 상담 <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
