import { notFound } from "next/navigation";
import Link from "next/link";
import { WORKS } from "@/lib/works";

export function generateStaticParams() {
  return WORKS.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = WORKS.find((w) => w.slug === slug);
  if (!work) return {};
  return {
    title: `${work.title} — 정유지`,
    description: work.shortDesc,
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = WORKS.find((w) => w.slug === slug);
  if (!work) notFound();

  return (
    <main className="min-h-svh bg-background text-foreground">
      {/* ─── 상단 네비게이션 ─── */}
      <nav className="sticky top-0 z-20 flex items-center justify-between border-b border-foreground/8 bg-background/80 px-6 py-4 backdrop-blur-md md:px-14">
        <Link
          href="/#work"
          aria-label="모든 작업물 보기"
          className="group inline-flex items-center gap-4 focus:outline-none"
        >
          {/* 키캡 이미지 좌우 반전 */}
          <span
            aria-hidden="true"
            className="block h-14 w-14 shrink-0 bg-contain bg-center bg-no-repeat transition-transform duration-150 group-hover:-translate-y-0.5 group-active:translate-y-0 [transform:scaleX(-1)]"
            style={{ backgroundImage: "url('/keycap-arrow.png')" }}
          />
          <span className="text-xs font-medium tracking-widest text-foreground/55 uppercase transition-colors group-hover:text-foreground/90">
            모든 작업물 보기
          </span>
        </Link>

        <span className="text-xs font-medium tracking-[0.2em] text-foreground/40 uppercase">
          {work.category}
        </span>
      </nav>

      {/* ─── 커버 ─── */}
      <div
        className={`relative flex aspect-[21/9] w-full items-end bg-gradient-to-br ${work.coverGradient} overflow-hidden md:aspect-[3/1]`}
      >
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at 55% 35%, ${work.accentColor} 0%, transparent 65%)`,
          }}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-background via-background/55 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/18 to-transparent" />

        <div className="relative z-10 w-full px-6 pb-12 md:px-14">
          <span className="mb-4 inline-block rounded-full border border-white/12 bg-black/40 px-3 py-1 text-[10px] font-semibold tracking-widest text-foreground/55 uppercase backdrop-blur-sm">
            {work.category} · {work.year}
          </span>
          <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl">
            {work.title}
          </h1>
        </div>
      </div>

      {/* ─── 본문 ─── */}
      <article className="mx-auto max-w-3xl px-6 py-16 md:px-14 md:py-24">
        {/* 한 줄 요약 */}
        <p className="mb-12 text-lg font-medium leading-relaxed text-foreground/80 md:text-xl">
          {work.shortDesc}
        </p>

        <div className="h-px bg-foreground/10 mb-12" />

        {/* 상세 설명 */}
        <div className="flex flex-col gap-6 text-sm leading-[1.95] text-foreground/62 md:text-base">
          {work.longDesc.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <div className="h-px bg-foreground/10 mt-14 mb-12" />

        {/* 외부 링크 */}
        {work.links.length > 0 && (
          <div className="flex flex-col gap-4">
            <p className="text-xs font-semibold tracking-[0.18em] text-foreground/40 uppercase">
              Links
            </p>
            <div className="flex flex-wrap gap-3">
              {work.links.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-foreground/[0.04] px-5 py-2.5 text-sm font-medium text-foreground/65 transition-all duration-200 hover:border-foreground/30 hover:bg-foreground/8 hover:text-foreground"
                >
                  {link.label}
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 11 11"
                    fill="none"
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    <path
                      d="M1 10L10 1M10 1H4M10 1V7"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        )}
      </article>

      {/* ─── 하단 구분선 ─── */}
      <div className="border-t border-foreground/8 px-6 py-8 text-center md:px-14">
        <Link
          href="/#work"
          className="text-xs font-medium tracking-widest text-foreground/35 uppercase transition-colors hover:text-foreground/60"
        >
          ← 모든 작업물 보기
        </Link>
      </div>
    </main>
  );
}
