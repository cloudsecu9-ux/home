import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("시큐엔진 홈페이지", () => {
  it("메인에서 상시 취약점 점검 가치와 전환 경로를 제공한다", () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );
    expect(
      screen.getByRole("heading", { name: /상시 점검하고, 조치까지 관리합니다/ }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /점검 상담 신청/ })[0]).toHaveAttribute(
      "href",
      "/support?type=CONSULTING#inquiry",
    );
    expect(
      screen.getByRole("link", { name: /48시간 자산 노출 무료 점검/ }),
    ).toHaveAttribute("href", "/exposure-assessment");
    expect(screen.getByText(/이렇게 진행됩니다/)).toBeInTheDocument();
  });

  it("무료 점검 CTA는 상담 유형을 자동 선택한다", () => {
    render(
      <MemoryRouter initialEntries={["/support?type=EXPOSURE#inquiry"]}>
        <App />
      </MemoryRouter>,
    );
    expect(screen.getByLabelText(/문의 유형/)).toHaveValue("EXPOSURE");
    expect(
      (screen.getByLabelText(/문의 내용/) as HTMLTextAreaElement).value,
    ).toContain("48시간 자산 노출");
  });

  it("고객지원에 FAQ와 필수 상담 입력을 제공한다", () => {
    render(
      <MemoryRouter initialEntries={["/support"]}>
        <App />
      </MemoryRouter>,
    );
    expect(
      screen.getByRole("heading", { name: "자주 묻는 질문" }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/회사명/)).toBeRequired();
    expect(
      screen.getByRole("button", { name: /문의 보내기/ }),
    ).toBeInTheDocument();
  });

  it("침투테스트에서 위협 기반 방법론과 AI 보조 원칙을 제공한다", () => {
    render(
      <MemoryRouter initialEntries={["/penetration-testing"]}>
        <App />
      </MemoryRouter>,
    );
    expect(
      screen.getByRole("heading", { name: /실제 공격의 흐름으로 검증합니다/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("list", { name: /위협 기반 공격 경로 7단계/ }),
    ).toBeInTheDocument();
    expect(screen.getByText(/전문가 검토·승인/)).toBeInTheDocument();
  });

  it("48시간 점검은 소유권과 안전 점검 동의를 요구한다", () => {
    render(
      <MemoryRouter initialEntries={["/exposure-assessment"]}>
        <App />
      </MemoryRouter>,
    );
    expect(
      screen.getByRole("heading", { name: /외부에 노출된 자산과/ }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/대표 도메인/)).toBeRequired();
    expect(screen.getByLabelText(/점검 요청 권한/)).toBeRequired();
    expect(screen.getByLabelText(/비침투 방식/)).toBeRequired();
  });
});

describe("제품 구성", () => {
  it("제품 목록에서 Security ITSM을 제외하고 상시 취약점 점검을 먼저 보여준다", () => {
    render(
      <MemoryRouter initialEntries={["/products"]}>
        <App />
      </MemoryRouter>,
    );
    expect(screen.queryByText(/Security ITSM/)).not.toBeInTheDocument();
    const headings = screen
      .getAllByRole("heading", { level: 2 })
      .map((heading) => heading.textContent);
    expect(headings[0]).toBe("상시 취약점 점검");
  });

  it("삭제된 ITSM 제품 주소는 제품 목록으로 이동한다", () => {
    render(
      <MemoryRouter initialEntries={["/products/itsm"]}>
        <App />
      </MemoryRouter>,
    );
    expect(
      screen.getByRole("heading", { name: /필요한 제품을 쉽게 골라 보세요/ }),
    ).toBeInTheDocument();
  });
});
