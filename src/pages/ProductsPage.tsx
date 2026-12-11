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
        description="상시 취약점 점검을 중심으로 ASPM 위험관리, 수탁사 점검, 개인정보 접속기록 관리 제품을 확인하세요."
      />
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow--light">제품</span>
          <h1>
            상시 취약점 점검을 중심으로,
            <br />
            필요한 제품을 쉽게 골라 보세요.
          </h1>
          <p>
            각 제품이 어떤 어려움을 해결하는지부터 설명합니다. 필요한 것부터
            시작하고, 이후 서로 연결해 사용할 수 있습니다.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="product-list">
            {products.map(
              (
                { slug, name, eyebrow, summary, problem, highlights, icon: Icon },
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
                    <p>{summary}</p>
                    <p className="product-row__problem">
                      <b>이런 어려움이 있다면</b> {problem}
                    </p>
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
            title="어떤 제품이 맞는지 고민되시나요?"
            description="현재 업무와 점검 대상을 알려주시면 가장 효과가 빠른 시작점을 제안합니다."
          />
          <Link className="button button--primary" to="/support#inquiry">
            제품 구성 상담 <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
