import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Boxes,
  ClipboardCheck,
  CloudCog,
  FileCheck2,
  Fingerprint,
  Gauge,
  GitBranch,
  ListChecks,
  ScanSearch,
  ShieldCheck,
  Workflow,
} from "lucide-react";

export type Product = {
  slug: string;
  name: string;
  eyebrow: string;
  summary: string;
  description: string;
  icon: LucideIcon;
  highlights: string[];
  outcomes: string[];
};

export const products: Product[] = [
  {
    slug: "aspm",
    name: "ASPM",
    eyebrow: "Governance · Risk · Asset · Finding",
    summary: "분산된 보안 데이터를 실행 가능한 위험관리 흐름으로 연결합니다.",
    description:
      "클라우드와 온프레미스 자산, 통제 점검, 발견사항, 위험평가, 조치 티켓을 하나의 운영 체계로 통합하는 상시 보안 위험관리 플랫폼입니다.",
    icon: GitBranch,
    highlights: [
      "멀티 클라우드·온프레미스 자산 연동",
      "API 기반 데이터 수집·확장",
      "점검부터 승인·종결까지 추적",
      "국내 컴플라이언스 업무 지원",
    ],
    outcomes: [
      "중복 업무 감소",
      "위험 우선순위 가시화",
      "감사 대응 자료 일원화",
    ],
  },
  {
    slug: "infra-scan",
    name: "Agent 기반 인프라 취약점 점검",
    eyebrow: "Continuous Infrastructure Check",
    summary: "운영 영향을 낮추고 반복 점검을 자동화합니다.",
    description:
      "경량 Agent로 서버와 주요 인프라의 설정을 수집하고 국내 취약점 점검 기준에 맞춰 진단합니다. 결과는 ASPM 위험관리 흐름과 바로 연결됩니다.",
    icon: ScanSearch,
    highlights: [
      "주기·수시 점검 자동화",
      "OS별 점검 프로파일",
      "점검 결과 중앙 관리",
      "조치 전후 비교",
    ],
    outcomes: [
      "수작업 점검 시간 절감",
      "누락 없는 반복 진단",
      "표준화된 결과 관리",
    ],
  },
  {
    slug: "vendor-audit",
    name: "수탁사 점검 솔루션",
    eyebrow: "Trusted Vendor Assessment",
    summary: "위탁사 점검과 증빙을 신뢰 가능한 전자 문서로 남깁니다.",
    description:
      "수탁사별 점검표 배포, 응답, 증적, 보완요청과 승인을 온라인으로 수행합니다. 전자서명과 PDF 보관으로 점검 결과의 완결성을 확보합니다.",
    icon: FileCheck2,
    highlights: [
      "수탁사별 점검표 자동 배포",
      "전자서명 및 변경 이력",
      "결과 PDF 생성·보관",
      "미응답·보완 현황 추적",
    ],
    outcomes: ["점검 행정 비용 절감", "증빙 신뢰성 강화", "수탁사 위험 가시화"],
  },
  {
    slug: "itsm",
    name: "Security ITSM",
    eyebrow: "Security-focused Service Management",
    summary: "보안 업무의 요청, 조치, 승인과 SLA를 일관되게 관리합니다.",
    description:
      "일반 ITSM의 티켓 기능에 보안 통제, 위험, 증적과 재점검 절차를 결합했습니다. 실제 조치가 완료될 때까지 책임과 기한을 명확히 추적합니다.",
    icon: Workflow,
    highlights: [
      "보안 유형별 티켓 워크플로",
      "담당자·승인자 자동 배정",
      "SLA·기한 초과 관리",
      "증적과 상태 이력 보존",
    ],
    outcomes: ["조치 책임 명확화", "기한 초과 최소화", "업무 이력 감사 대응"],
  },
  {
    slug: "access-log",
    name: "개인정보시스템 접속기록 관리",
    eyebrow: "Privacy Access Intelligence",
    summary: "접속기록을 수집·분석해 개인정보 오남용 징후를 빠르게 확인합니다.",
    description:
      "다양한 개인정보처리시스템의 접속기록을 표준화하고 보관, 검색, 이상행위 점검과 소명 절차를 지원합니다.",
    icon: Fingerprint,
    highlights: [
      "다양한 로그 형식 수집",
      "개인정보 접속기록 장기 보관",
      "이상행위 규칙 점검",
      "소명·검토 이력 관리",
    ],
    outcomes: ["점검 자동화", "검색 시간 단축", "규제 대응력 강화"],
  },
];

export const capabilities = [
  {
    icon: CloudCog,
    title: "연결",
    text: "클라우드, 온프레미스, 보안 솔루션 데이터를 표준 API와 커넥터로 연결합니다.",
  },
  {
    icon: Boxes,
    title: "통합",
    text: "자산·점검·취약점·위험·티켓을 하나의 데이터 흐름으로 관리합니다.",
  },
  {
    icon: Activity,
    title: "상시 운영",
    text: "연 1회성 점검이 아니라 변경과 위험을 지속적으로 추적합니다.",
  },
  {
    icon: ClipboardCheck,
    title: "증명",
    text: "판정 근거, 증적, 승인과 변경 이력을 감사 가능한 형태로 보존합니다.",
  },
];

export const consultingServices = [
  {
    icon: Gauge,
    title: "자율보안 체계 구축 컨설팅",
    text: "기술 도입에 앞서 위험등급별 SLA, 자동 조치 범위, 정상 상태와 예외정책을 합의하고 DevSecOps 업무 흐름에 정착시킵니다.",
    details: [
      "SLA·자동 원복 운영 기준",
      "Desired State·예외정책",
      "Blameless Culture·업무도구 연계",
    ],
    featured: true,
  },
  {
    icon: ShieldCheck,
    title: "정보보호 관리체계",
    text: "ISMS-P와 조직 내부 기준에 맞춰 통제체계를 진단하고 실행 가능한 개선계획을 수립합니다.",
    details: [
      "관리체계·보호대책 현황 진단",
      "통제항목별 증적과 미흡사항 분석",
      "인증 대응 로드맵·개선과제 수립",
    ],
  },
  {
    icon: ListChecks,
    title: "취약점 분석·평가",
    text: "전자금융기반시설과 주요정보통신기반시설 기준을 반영해 기술적 취약점과 실제 위험을 진단합니다.",
    details: [
      "서버·네트워크·DB·웹 점검",
      "위험도 산정과 조치 우선순위",
      "이행점검·증적 기반 결과 검증",
    ],
  },
  {
    icon: CloudCog,
    title: "클라우드 보안 진단",
    text: "계정, 네트워크, 데이터와 워크로드의 구성 상태 및 운영 위험을 클라우드 환경별로 분석합니다.",
    details: [
      "IAM·권한·계정 구성 점검",
      "네트워크·스토리지 외부 노출 진단",
      "CSP 기준·CIS Benchmark 매핑",
    ],
  },
  {
    icon: ShieldCheck,
    title: "ISO/IEC 27001·27701",
    text: "정보보호 및 개인정보보호 경영시스템의 요구사항을 조직 프로세스와 연결해 인증 준비와 지속 운영을 지원합니다.",
    details: [
      "ISO 27001·27701 Gap 분석",
      "SoA·리스크 평가·관리 문서 정비",
      "내부심사·경영검토·인증 대응",
    ],
  },
  {
    icon: Workflow,
    title: "정보보호 마스터플랜 수립",
    text: "비즈니스 전략과 규제, 현재 보안 수준을 종합해 실행 우선순위와 투자계획이 포함된 중장기 정보보호 로드맵을 수립합니다.",
    details: [
      "정보보호 현황·성숙도 진단",
      "목표 모델과 단계별 실행과제 설계",
      "예산·일정·성과지표 기반 투자 로드맵",
    ],
  },
  {
    icon: FileCheck2,
    title: "정보보안 감사",
    text: "정책과 통제의 설계 적정성 및 실제 운영 여부를 독립적으로 검토하고, 근거 기반의 개선과제를 제시합니다.",
    details: [
      "정책·절차·통제 설계 검토",
      "인터뷰·표본·증적 기반 운영 감사",
      "지적사항 위험평가·시정조치 추적",
    ],
  },
];

export const faqs = [
  [
    "ASPM은 기존 취약점 진단 도구를 대체하나요?",
    "기존 도구를 모두 교체하는 제품이 아닙니다. 각 도구의 결과를 API로 수집하고, 자산·통제·위험·조치 업무를 연결하는 상위 운영 플랫폼입니다. 필요하면 Agent 점검 기능을 함께 사용할 수 있습니다.",
  ],
  [
    "클라우드와 온프레미스를 함께 관리할 수 있나요?",
    "가능합니다. CSP 계정과 API, CMDB, Agent, 파일 업로드 등 환경에 맞는 방식으로 데이터를 연결하며 동일한 자산·위험 모델로 관리합니다.",
  ],
  [
    "우리 회사의 점검표와 위험평가 기준을 적용할 수 있나요?",
    "통제항목, 판단기준, 점검방법, 위험 산정요소와 등급 기준을 조직 정책에 맞게 구성할 수 있습니다. 초기 구축 시 기존 양식의 전환 범위를 함께 설계합니다.",
  ],
  [
    "도입 기간은 얼마나 걸리나요?",
    "대상 시스템과 연동 범위에 따라 달라집니다. 단일 업무의 빠른 시작은 수 주 내 가능하며, 전사 통합은 우선순위에 따라 단계적으로 진행하는 방식을 권장합니다.",
  ],
  [
    "전자서명과 PDF는 법적 증빙에 활용할 수 있나요?",
    "수탁사 점검 과정의 서명자, 시각, 문서 버전과 변경 이력을 남기고 완료본을 PDF로 보관합니다. 구체적인 법적 요건은 고객사의 문서 정책과 적용 법령을 함께 확인해 구성합니다.",
  ],
  [
    "폐쇄망이나 망분리 환경에서도 사용할 수 있나요?",
    "구축형 배포와 제한된 네트워크 환경을 고려합니다. 실제 지원 범위는 운영체제, 인증, 업데이트와 연계 시스템 요건을 확인한 후 제안드립니다.",
  ],
  [
    "PoC 또는 데모를 요청할 수 있나요?",
    "가능합니다. 해결하려는 업무, 대상 자산 수, 현재 도구와 연동 범위를 알려주시면 확인할 시나리오와 성공 기준을 먼저 제안합니다.",
  ],
];
