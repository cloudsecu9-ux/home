import { Link } from "react-router-dom";

export default function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link
      className={`brand ${inverse ? "brand--inverse" : ""}`}
      to="/"
      aria-label="AEGIS TECH 홈"
    >
      <span className="brand__mark-window" aria-hidden="true">
        <img
          className="brand__source-logo"
          src="/images/secuengine-logo-transparent.png"
          alt=""
        />
      </span>
      <span className="brand__name">
        <span><b>AEGIS</b> TECH</span>
        <small>이즈스텍</small>
      </span>
    </Link>
  );
}
