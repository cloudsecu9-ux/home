import { Link } from "react-router-dom";
import Seo from "../components/Seo";
export default function NotFoundPage() { return <section className="not-found"><Seo title="페이지를 찾을 수 없습니다" description="요청한 페이지를 찾을 수 없습니다." /><span>404</span><h1>페이지를 찾을 수 없습니다.</h1><p>주소가 정확한지 확인하거나 홈으로 이동해 주세요.</p><Link className="button button--primary" to="/">홈으로 이동</Link></section>; }
