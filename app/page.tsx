import Link from "next/link";
import Image from "next/image";
import { HeartCursor } from "@/components/heart-cursor";
import { ContactForm } from "@/components/contact-form";
import { BlurFade } from "@/components/ui/blur-fade";
import { MagicCard } from "@/components/ui/magic-card";
import { WORKS } from "@/lib/works";

const CAREER: {
  year: string;
  period: string;
  duration: string;
  company: string;
  team: string;
  role: string;
  current: boolean;
}[] = [
  {
    year: "2024",
    period: "2024.01 — 현재",
    duration: "약 2년",
    company: "삼성전자",
    team: "MX사업부 UX Interaction Lab",
    role: "모션 인터랙션 디자이너",
    current: true,
  },
  {
    year: "2021",
    period: "2021.07 — 2024.01",
    duration: "2년 6개월",
    company: "GS SHOP",
    team: "영상아트팀",
    role: "영상 디자이너",
    current: false,
  },
  {
    year: "2018",
    period: "2018 — 현재",
    duration: "8년+",
    company: "프리랜서",
    team: "",
    role: "MV · 유튜브 광고 · 제품 광고 · 모션그래픽 · 브랜딩 외주 다수",
    current: true,
  },
];


/* 첨부 이미지를 활용한 키캡 버튼 */
function ArrowKey({ href }: { href: string }) {
  return (
    <a
      href={href}
      aria-label="작업 보러 가기"
      className="group relative inline-flex items-center gap-5"
    >
      <span
        aria-hidden="true"
        className="block h-[128px] w-[128px] bg-contain bg-center bg-no-repeat transition-transform duration-150 group-hover:-translate-y-1 group-active:translate-y-0"
        style={{ backgroundImage: "url('/keycap-arrow.png')" }}
      />
      <span className="text-xs font-medium tracking-widest text-foreground/70 uppercase transition-colors group-hover:text-foreground">
        View Works
      </span>
    </a>
  );
}

const WORK_CATEGORIES: { title: string; sub: string; thumbnail: string; slug: string }[] = [
  { title: "Motion Graphics", sub: "모션그래픽", thumbnail: "/sample-thumbnail-blue.png", slug: WORKS[0].slug },
  { title: "Film & VFX", sub: "필름·영상", thumbnail: "/sample-thumbnail-pink.png", slug: WORKS[1].slug },
  { title: "UI/UX", sub: "인터랙션 디자인", thumbnail: "/sample-thumbnail-blue.png", slug: WORKS[0].slug },
  { title: "Visual Design", sub: "비주얼 디자인", thumbnail: "/sample-thumbnail-pink.png", slug: WORKS[2].slug },
  { title: "Photography", sub: "포토그래피", thumbnail: "/sample-thumbnail-blue.png", slug: WORKS[0].slug },
  { title: "Sound", sub: "사운드", thumbnail: "/sample-thumbnail-pink.png", slug: WORKS[1].slug },
];

/* 글라스 폴더 카드 */
function FolderCard({
  title,
  sub,
  thumbnail,
  slug,
}: {
  title: string;
  sub: string;
  thumbnail: string;
  slug: string;
}) {
  const alternateThumbnail =
    thumbnail === "/sample-thumbnail-blue.png"
      ? "/sample-thumbnail-pink.png"
      : "/sample-thumbnail-blue.png";

  return (
    <Link
      href={`/works/${slug}`}
      aria-label={`${title} 상세 보기`}
      className="group/folder flex flex-col gap-2.5 text-left focus:outline-none"
    >
      <div className="relative w-full pt-8">
        {/* 호버 시 폴더 위로 올라오는 작업 썸네일 — z-30으로 폴더 앞면 위에 렌더 */}
        <div className="pointer-events-none absolute inset-x-2 top-0 z-30 h-[76%]">
          {[
            {
              src: alternateThumbnail,
              className:
                "left-[11%] z-10 w-[47%] rotate-[-13deg] delay-75 duration-500 group-hover/folder:-translate-y-14 group-hover/folder:rotate-[-17deg]",
            },
            {
              src: thumbnail,
              className:
                "left-[22%] z-20 w-[60%] rotate-[1deg] opacity-45 duration-300 group-hover/folder:-translate-y-16 group-hover/folder:rotate-[0deg]",
            },
            {
              src: alternateThumbnail,
              className:
                "right-[6%] z-10 w-[47%] rotate-[13deg] delay-100 duration-500 group-hover/folder:-translate-y-14 group-hover/folder:rotate-[17deg]",
            },
          ].map((item, index) => (
            <div
              key={index}
              className={`absolute bottom-0 aspect-[4/5] overflow-hidden rounded-[10px] shadow-2xl shadow-black/45 opacity-0 translate-y-4 scale-95 transition-all ease-out group-hover/folder:opacity-100 group-hover/folder:scale-100 ${item.className}`}
            >
              <Image
                src={item.src}
                alt=""
                fill
                sizes="(max-width: 768px) 20vw, 10vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {/* 폴더 탭 */}
        <div className="absolute top-5 left-0 z-20 h-[13px] w-[42%] rounded-t-[7px] border border-b-0 border-white/25 bg-neutral-500/70 backdrop-blur-3xl transition-colors group-hover/folder:bg-neutral-400/65" />
        {/* 폴더 본체 — z-10으로 썸네일보다 아래, 글래스모피즘 */}
        <MagicCard
          mode="orb"
          glowFrom="#ff4f9a"
          glowTo="#ff8ed1"
          glowSize={260}
          glowBlur={44}
          glowOpacity={0.72}
          transparentBackground
          className="relative z-10 aspect-[3/2] w-full rounded-xl rounded-tl-none shadow-xl shadow-black/50 transition-transform duration-300 group-hover/folder:-translate-y-1"
        >
          <div className="relative h-full w-full overflow-hidden rounded-xl rounded-tl-none border border-white/22 bg-neutral-500/55 backdrop-blur-3xl">
            {/* 상단 하이라이트 */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
            {/* 좌상단 글로우 반사 */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/22 via-white/6 to-transparent" />
            {/* 하단 그림자 */}
            <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/25 to-transparent" />
            {/* 호버 핑크 틴트 */}
            <div className="pointer-events-none absolute inset-0 rounded-xl bg-pink-300/0 mix-blend-screen transition-colors duration-300 group-hover/folder:bg-pink-300/10" />
            {/* 호버 링 */}
            <div className="pointer-events-none absolute inset-0 rounded-xl opacity-0 ring-1 ring-pink-300/40 transition-opacity duration-300 group-hover/folder:opacity-100" />
          </div>
        </MagicCard>
      </div>
      {/* 제목 */}
      <div className="flex flex-col gap-0.5">
        <span className="text-[11px] font-bold tracking-[0.08em] uppercase text-foreground/65 transition-colors group-hover/folder:text-foreground/90 md:text-xs">
          {title}
        </span>
        <span className="text-[10px] text-foreground/35 transition-colors group-hover/folder:text-foreground/50 md:text-[11px]">
          {sub}
        </span>
      </div>
    </Link>
  );
}

export default function Home() {
  return (
    <main>
      <HeartCursor />

      {/* ─────────────────────
          Hero
      ───────────────────── */}
      <section
        id="hero"
        aria-label="히어로"
        className="relative flex min-h-svh overflow-hidden flex-col justify-between px-6 py-10 md:px-14 md:py-14"
      >
        {/* 상단 바 */}
        <BlurFade className="relative z-10" delay={0.02} direction="down" offset={10}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium tracking-[0.2em] text-foreground/70 uppercase">
              Portfolio — 2026
            </span>
            <span className="text-xs font-medium tracking-[0.2em] text-foreground/70 uppercase">
              Based in Seoul
            </span>
          </div>
        </BlurFade>

        {/* 중앙 콘텐츠 */}
        <div className="relative z-10 flex flex-col gap-6">
          <BlurFade delay={0.1} direction="down" offset={14}>
            <p className="text-sm font-semibold tracking-[0.22em] text-foreground/75 uppercase md:text-base">
              Motion Designer · Visual Director
            </p>
          </BlurFade>

          <BlurFade delay={0.18} direction="down" offset={18}>
            <div className="flex items-center gap-6">
              {/* UZ — 브라우저 미리보기에서 조정한 타이포그래피 값 반영 */}
              <h1
                aria-label="UZ — 정유지"
                className="text-[150px] font-bold leading-[193px] tracking-[-3.5px] text-foreground select-none [font-family:Inter,-apple-system,BlinkMacSystemFont,sans-serif]"
              >
                UZ
              </h1>
              <Image
                src="/hero-metal-cross.png"
                alt=""
                width={220}
                height={220}
                aria-hidden="true"
                priority
                className="-ml-3 h-[126px] w-[126px] rotate-[-5deg] object-contain opacity-90 drop-shadow-[0_18px_36px_rgba(255,255,255,0.14)] md:h-[153px] md:w-[153px]"
              />
            </div>
          </BlurFade>

          {/* 이름 + 직군 + 슬로건 */}
          <BlurFade delay={0.26} direction="down" offset={14}>
            <div className="flex flex-col gap-4">
              <p className="text-base font-semibold tracking-[0.08em] text-foreground/85 md:text-lg">
                정유지 · Motion Designer · Visual Director
              </p>
              {/* 슬로건 */}
              <div className="flex max-w-2xl flex-col gap-2 text-base leading-relaxed md:text-lg">
                <p className="text-foreground/82">
                  멈춰진 순간에 생명력을 불어넣는 모션 디자이너입니다.
                  단순한 모션과 비주얼의 경계를 넘어 영상 촬영·편집, VFX,
                  브랜딩, 인터랙션, 사운드까지 시청각 경험을 완성합니다.
                </p>
              </div>
            </div>
          </BlurFade>
        </div>

        {/* 하단: 키보드 화살표 CTA */}
        <BlurFade className="relative z-10" delay={0.34} direction="down" offset={12}>
          <ArrowKey href="#work" />
        </BlurFade>

      </section>

      {/* ─────────────────────
          About + Career
          두 컬럼 모두 동일한 레이블 높이에서 시작
      ───────────────────── */}
      <section
        id="about"
        aria-label="소개"
        className="px-6 py-24 md:px-14 md:py-28"
      >
        <div className="grid gap-16 lg:grid-cols-[2fr_3fr] lg:gap-24">

          {/* 좌측: About */}
          <div className="flex flex-col gap-0">
            {/* 컬럼 레이블 */}
            <BlurFade delay={0.04} direction="down" inView offset={12}>
              <div className="mb-8 flex items-center gap-4">
                <span className="text-sm font-semibold tracking-[0.15em] text-foreground/55 uppercase">
                  About
                </span>
                <div className="h-px flex-1 bg-foreground/12" />
              </div>
            </BlurFade>

            <div className="flex flex-col gap-7">
              <BlurFade delay={0.12} direction="down" inView offset={14}>
                <h2 className="text-[1.75rem] font-bold leading-tight tracking-tight text-foreground md:text-4xl">
                  움직임으로 완성되는
                  <br />
                  동적인 경험.
                </h2>
              </BlurFade>

              <BlurFade delay={0.2} direction="down" inView offset={14}>
                <div className="flex flex-col gap-4 text-sm leading-[1.9] text-foreground/65">
                  <p>
                    정적인 비주얼은 절반의 경험입니다. 멈춰진 장면에 움직임을 더해
                    브랜드가 살아 있는 감각으로 기억되게 만듭니다.
                  </p>
                  <p>
                    비주얼·촬영·영상편집·모션그래픽 — 필요한 건 전부 직접
                    만듭니다. 기획과 컨셉 설계부터 납품까지, 처음부터 끝까지
                    책임집니다.
                  </p>
                </div>
              </BlurFade>
            </div>
          </div>

          {/* 우측: Career */}
          <div className="flex flex-col gap-0">
            {/* 컬럼 레이블 */}
            <BlurFade delay={0.16} direction="down" inView offset={12}>
              <div className="mb-8 flex items-center gap-4">
                <span className="text-sm font-semibold tracking-[0.15em] text-foreground/55 uppercase">
                  Career
                </span>
                <div className="h-px flex-1 bg-foreground/12" />
              </div>
            </BlurFade>

            <BlurFade delay={0.24} direction="down" inView offset={14}>
              <ol className="flex flex-col">
                {CAREER.map((item, index) => (
                  <li
                    key={index}
                    className="grid grid-cols-[3rem_1fr] gap-x-6 pb-10 last:pb-0"
                  >
                    {/* 연도 앵커 */}
                    <div className="flex flex-col items-end pt-1 gap-2">
                      <span className="text-xs font-bold tabular-nums text-foreground/30 tracking-tight">
                        {item.year}
                      </span>
                      {index < CAREER.length - 1 && (
                        <div className="w-px flex-1 bg-foreground/10 ml-auto" />
                      )}
                    </div>

                    {/* 콘텐츠 */}
                    <div className="flex flex-col gap-1.5">
                      {/* 1계층: 회사명 + 재직 중 */}
                      <div className="flex items-center gap-2.5">
                        <span className="text-xl font-bold tracking-tight text-foreground">
                          {item.company}
                        </span>
                        {item.current && (
                          <span className="rounded-full bg-foreground/8 px-2.5 py-0.5 text-[10px] font-medium text-foreground/50">
                            재직 중
                          </span>
                        )}
                      </div>

                      {/* 2계층: 역할 */}
                      <p className="text-sm font-medium text-foreground/75">
                        {item.role}
                      </p>

                      {/* 3계층: 팀명 · 기간 · 경력 연수 */}
                      <p className="text-xs text-foreground/40">
                        {item.team ? `${item.team} · ` : ""}
                        {item.period}
                        <span className="ml-2 text-foreground/30">
                          ({item.duration})
                        </span>
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </BlurFade>
          </div>

        </div>
      </section>

      {/* ─────────────────────
          Work
      ───────────────────── */}
      <section
        id="work"
        aria-label="작업"
        className="px-6 py-24 md:px-14 md:py-28"
      >
        <BlurFade delay={0.04} direction="down" inView offset={12}>
          <div className="mb-20 flex items-center gap-4">
            <span className="text-sm font-semibold tracking-[0.15em] text-foreground/55 uppercase">
              Work
            </span>
            <div className="h-px flex-1 bg-foreground/12" />
          </div>
        </BlurFade>

        {/* 폴더 그리드: 모바일 3열 / 데스크탑 6열 */}
        <div className="grid grid-cols-3 gap-4 pt-4 md:grid-cols-6 md:gap-6 md:pt-6">
          {WORK_CATEGORIES.map((cat, i) => (
            <BlurFade key={cat.title} delay={0.1 + i * 0.05} direction="down" inView offset={14}>
              <FolderCard
                title={cat.title}
                sub={cat.sub}
                thumbnail={cat.thumbnail}
                slug={cat.slug}
              />
            </BlurFade>
          ))}
        </div>
      </section>

      {/* ─────────────────────
          Contact
      ───────────────────── */}
      <section
        id="contact"
        aria-label="연락처"
        className="px-6 py-24 md:px-14 md:py-28"
      >
        <BlurFade delay={0.04} direction="down" inView offset={12}>
          <div className="mb-14 flex items-center gap-4">
            <span className="text-sm font-semibold tracking-[0.15em] text-foreground/55 uppercase">
              Contact
            </span>
            <div className="h-px flex-1 bg-foreground/12" />
          </div>
        </BlurFade>

        <div className="max-w-2xl">
          <BlurFade delay={0.1} direction="down" inView offset={14}>
            <p className="mb-12 text-base leading-relaxed text-foreground/65">
              프로젝트 문의·강의 협업, 저와 함께 새로운 작업을 할 그 누구나 편하게 연락주세요
            </p>
          </BlurFade>

          <BlurFade delay={0.18} direction="down" inView offset={16}>
            <ContactForm />
          </BlurFade>
        </div>
      </section>
    </main>
  );
}
