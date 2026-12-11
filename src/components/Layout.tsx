import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { products } from "../data";
import Logo from "./Logo";

const nav = [
  ["상시 취약점 점검", "/products/infra-scan"],
  ["컨설팅", "/consulting"],
  ["침투테스트", "/penetration-testing"],
  ["회사소개", "/company"],
  ["고객지원", "/support"],
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const [productMenuDismissed, setProductMenuDismissed] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">
        본문 바로가기
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <Logo />
          <nav
            className={`main-nav ${open ? "is-open" : ""}`}
            aria-label="주 메뉴"
          >
            <div
              className={`nav-product ${productMenuDismissed ? "is-dismissed" : ""}`}
              onMouseLeave={() => setProductMenuDismissed(false)}
            >
              <NavLink
                to="/products"
                onFocus={() => setProductMenuDismissed(false)}
                className={({ isActive }) =>
                  isActive
                    ? "active nav-product__trigger"
                    : "nav-product__trigger"
                }
              >
                제품 <ChevronDown aria-hidden="true" />
              </NavLink>
              <div className="product-dropdown" aria-label="제품 하위 메뉴">
                <Link
                  className="product-dropdown__all"
                  to="/products"
                  onClick={() => setProductMenuDismissed(true)}
                >
                  전체 제품
                </Link>
                {products.map(({ slug, name, icon: Icon }) => (
                  <Link
                    key={slug}
                    to={`/products/${slug}`}
                    onClick={() => setProductMenuDismissed(true)}
                  >
                    <Icon aria-hidden="true" />
                    <strong>{name}</strong>
                  </Link>
                ))}
              </div>
            </div>
            {nav.map(([label, path]) => (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                {label}
              </NavLink>
            ))}
            <Link
              className="button button--small button--primary mobile-contact"
              to="/support#inquiry"
            >
              제품 상담
            </Link>
          </nav>
          <Link
            className="button button--small button--primary desktop-contact"
            to="/support#inquiry"
          >
            제품 상담
          </Link>
          <button
            className="nav-toggle"
            type="button"
            onClick={() => {
              setOpen((value) => !value);
              setProductMenuDismissed(false);
            }}
            aria-expanded={open}
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main id="main">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <Logo inverse />
            <p>
              서버·DB 취약점을 상시 점검하고
              <br />
              조치까지 관리하는 보안 전문 기업
            </p>
          </div>
          <div>
            <h2>바로가기</h2>
            <Link to="/products/infra-scan">상시 취약점 점검</Link>
            <Link to="/consulting">보안 컨설팅</Link>
            <Link to="/penetration-testing">침투테스트</Link>
            <Link to="/support#faq">자주 묻는 질문</Link>
          </div>
          <div>
            <h2>문의</h2>
            <Link to="/support#inquiry">제품·도입 상담</Link>
            <a href="mailto:contact@securengine.co.kr">
              contact@securengine.co.kr
            </a>
            <span>평일 09:00–18:00</span>
          </div>
          <div>
            <h2>회사</h2>
            <span>시큐엔진</span>
            <span>대한민국</span>
            <Link to="/privacy">개인정보처리방침</Link>
          </div>
        </div>
        <div className="container footer-bottom">
          <small>
            © {new Date().getFullYear()} SECURENGINE. All rights reserved.
          </small>
          <small>Security that fits the way you work.</small>
        </div>
      </footer>
    </div>
  );
}
