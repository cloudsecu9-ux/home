import { Clock3, Mail, MessageSquareText } from "lucide-react";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import ContactForm from "../components/ContactForm";
import Seo from "../components/Seo";
import SectionHeading from "../components/SectionHeading";
import { faqs } from "../data";

export default function SupportPage() {
  const location = useLocation();
  useEffect(() => { if (location.hash) requestAnimationFrame(() => document.querySelector(location.hash)?.scrollIntoView({ behavior: "smooth" })); }, [location.hash]);
  return <><Seo title="고객지원" description="시큐엔진 제품 도입, 데모, PoC, 보안 컨설팅을 문의하고 자주 묻는 질문을 확인하세요." />
    <section className="page-hero page-hero--support"><div className="container"><span className="eyebrow eyebrow--light">CONTACT & SUPPORT</span><h1>보안 과제를 함께<br />정리하는 것부터 시작합니다.</h1><p>제품명이나 정확한 요구사항을 아직 몰라도 괜찮습니다. 현재의 어려움을 알려주시면 적합한 시작점을 안내합니다.</p></div></section>
    <section className="section" id="faq"><div className="container"><SectionHeading eyebrow="FAQ" title="자주 묻는 질문" description="도입 검토 단계에서 많이 확인하는 내용을 먼저 정리했습니다." /><div className="faq-list">{faqs.map(([question, answer], index) => <details key={question} open={index === 0}><summary><span>{String(index + 1).padStart(2,"0")}</span>{question}<i /></summary><p>{answer}</p></details>)}</div></div></section>
    <section className="section inquiry-section" id="inquiry"><div className="container inquiry-layout"><div className="inquiry-info"><span className="eyebrow">PRODUCT CONSULTATION</span><h2>도입 상담</h2><p>아래 정보를 남겨주시면 담당자가 요구사항을 검토한 후 적합한 제품 구성과 다음 단계를 안내합니다.</p><div className="contact-points"><div><MessageSquareText /><span><b>빠른 확인</b>접수 즉시 담당자에게 알림</span></div><div><Clock3 /><span><b>업무시간</b>평일 09:00–18:00</span></div><div><Mail /><span><b>이메일</b>contact@securengine.co.kr</span></div></div><aside><strong>상담 전에 준비하면 좋은 정보</strong><ul><li>현재 관리하는 자산과 시스템 범위</li><li>사용 중인 진단·보안·업무관리 도구</li><li>가장 시간이 많이 드는 반복 업무</li><li>필요한 컴플라이언스 또는 보고 기준</li></ul></aside></div><ContactForm /></div></section>
  </>;
}
