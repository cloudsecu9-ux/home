import { Braces, Handshake, Lightbulb, Scale } from "lucide-react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import SectionHeading from "../components/SectionHeading";

export default function CompanyPage() {
  return <><Seo title="회사소개" description="시큐엔진은 국내 업무환경에 특화된 효율적이고 합리적인 상시 보안 위험관리를 만드는 보안 전문 기업입니다." />
    <section className="page-hero page-hero--company"><div className="container"><span className="eyebrow eyebrow--light">ABOUT SECUENGINE</span><h1>보안이 조직의 속도를<br />늦추지 않도록.</h1><p>시큐엔진은 복잡한 보안 요구를 실행 가능한 업무로 바꾸는 보안 전문 솔루션 및 컨설팅 기업입니다.</p></div></section>
    <section className="section story-section"><div className="container split-layout"><div><span className="eyebrow">OUR PURPOSE</span><h2>모든 조직이 감당할 수 있는<br />상시 보안 위험관리</h2></div><div><p className="lead-copy">보안 업무는 늘어나지만 사람과 시간은 한정되어 있습니다. 더 많은 도구보다 필요한 것은 흩어진 결과를 이해하고, 중요한 위험부터 조치하며, 그 과정을 증명할 수 있는 체계입니다.</p><p>시큐엔진은 국내 컴플라이언스와 업무 관행을 이해하는 전문가의 경험을 제품에 담습니다. 기존 투자를 존중하는 개방형 연동, 반복 업무를 줄이는 자동화, 현업이 실제로 사용할 수 있는 단순한 흐름으로 합리적인 보안 운영을 만듭니다.</p></div></div></section>
    <section className="section section--tint"><div className="container"><SectionHeading eyebrow="OUR PRINCIPLES" title="제품과 서비스를 만드는 네 가지 원칙" centered /><div className="principle-grid"><article><Lightbulb /><h3>문제부터 이해합니다</h3><p>기능 목록이 아니라 고객이 반복해서 겪는 병목과 위험에서 시작합니다.</p></article><article><Scale /><h3>효과와 비용을 함께 봅니다</h3><p>가장 크고 복잡한 구축보다 지속 가능한 적정 범위를 제안합니다.</p></article><article><Braces /><h3>연결 가능하게 만듭니다</h3><p>개방형 API를 기본으로 기존 시스템과 미래의 기술을 수용합니다.</p></article><article><Handshake /><h3>끝까지 운영되게 합니다</h3><p>도입에서 끝나지 않고 담당자의 조치와 경영진의 확인까지 이어지게 합니다.</p></article></div></div></section>
    <section className="section vision-section"><div className="container"><span>SECURE + ENGINE</span><h2>신뢰할 수 있는 보안 운영을 움직이는 엔진</h2><p>자산을 발견하고, 위험을 판단하고, 사람의 조치를 연결하는 기술.<br />시큐엔진은 매일의 보안 의사결정을 더 빠르고 정확하게 만드는 기반이 되겠습니다.</p><Link className="button button--primary" to="/products">제품 살펴보기</Link></div></section>
  </>;
}
