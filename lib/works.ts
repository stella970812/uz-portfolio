export type WorkLink = {
  label: string;
  url: string;
};

export type Work = {
  slug: string;
  title: string;
  category: string;
  year: string;
  shortDesc: string;
  longDesc: string[];
  coverGradient: string;
  accentColor: string;
  links: WorkLink[];
};

export const WORKS: Work[] = [
  {
    slug: "galaxy-ui-motion-system",
    title: "Galaxy UI Motion System",
    category: "Motion Graphics",
    year: "2024",
    shortDesc:
      "삼성전자 Galaxy 플래그십 라인업의 UI 전환 애니메이션을 통일된 모션 언어로 정의한 가이드라인 시스템.",
    longDesc: [
      "Galaxy 플래그십 라인업의 UI 전환 애니메이션을 하나의 통일된 모션 언어로 정의했습니다. 진입·이탈·상태 변화 시나리오를 체계적으로 구분하고, 각 케이스에 맞는 이징 커브·타이밍·레이어 오프셋 가이드라인을 제작했습니다.",
      "Figma 인터랙티브 프로토타입과 After Effects 레퍼런스 영상을 동시에 납품하여 개발팀과 디자인팀이 동일한 기준으로 협업할 수 있는 공유 언어를 만들었습니다.",
      "담당: 모션 시스템 설계 · 프로토타입 제작 · 가이드라인 문서화",
    ],
    coverGradient: "from-slate-950 via-slate-900 to-neutral-900",
    accentColor: "rgba(99, 179, 237, 0.15)",
    links: [{ label: "Behance", url: "https://www.behance.net/" }],
  },
  {
    slug: "brand-film-vfx-reel",
    title: "Brand Film & VFX Reel",
    category: "Film & VFX",
    year: "2023",
    shortDesc:
      "브랜드 필름·광고·MV 작업을 엮은 쇼릴. 촬영·편집·VFX 전 과정을 1인으로 수행.",
    longDesc: [
      "3년간 진행한 브랜드 필름, 유튜브 광고, 뮤직비디오 프로젝트를 한 편의 쇼릴로 편집했습니다. 촬영 구성부터 색보정, VFX 합성, 최종 마스터링까지 전 과정을 단독으로 진행한 작업들로 구성되어 있습니다.",
      "각 클립은 브랜드의 무드와 맞닿는 색감·리듬·전환 방식을 의도적으로 배치해 단순한 결과물 모음이 아닌 하나의 흐름을 갖는 영상으로 완성했습니다.",
      "사용 툴: Premiere Pro · After Effects · DaVinci Resolve · Cinema 4D",
    ],
    coverGradient: "from-neutral-950 via-stone-900 to-zinc-900",
    accentColor: "rgba(251, 146, 60, 0.12)",
    links: [
      { label: "YouTube", url: "https://www.youtube.com/" },
      { label: "Behance", url: "https://www.behance.net/" },
    ],
  },
  {
    slug: "visual-identity-system",
    title: "Visual Identity System",
    category: "Visual Design",
    year: "2023",
    shortDesc:
      "스타트업 브랜드 아이덴티티 구축. 로고·컬러·타이포그래피·모션 가이드라인 통합 설계.",
    longDesc: [
      "브랜드 컨셉 기획부터 로고 디자인, 컬러 팔레트, 타이포그래피 시스템까지 통합적으로 설계했습니다. 정적인 그래픽 에셋뿐 아니라 브랜드 모션 가이드라인도 함께 제작해, 동적인 상황에서도 일관된 아이덴티티가 유지되도록 했습니다.",
      "로고의 움직임 원칙, 트랜지션 톤, 애니메이션 속도감까지 정의함으로써 SNS·영상·앱 환경 모두에서 브랜드 경험이 끊기지 않도록 설계했습니다.",
      "납품물: 로고 패키지 · 브랜드 가이드라인 PDF · 모션 레퍼런스 영상 · SNS 템플릿",
    ],
    coverGradient: "from-zinc-950 via-neutral-900 to-stone-950",
    accentColor: "rgba(167, 139, 250, 0.12)",
    links: [
      { label: "Behance", url: "https://www.behance.net/" },
      { label: "Dribbble", url: "https://dribbble.com/" },
    ],
  },
];
