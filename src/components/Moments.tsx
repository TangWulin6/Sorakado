import { Pin } from "lucide-react";
import Image from "next/image";
import { moments, type Mood } from "@/data/moments";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const MOOD_STYLE: Record<Mood, string> = {
  开心: "bg-sakura-50 text-sakura-600 ring-sakura-100",
  摸鱼: "bg-sun-200/40 text-amber-700 ring-amber-200/60",
  期待: "bg-ao-50 text-ao-600 ring-ao-200/70",
  感动: "bg-lilac-100 text-ao-700 ring-lilac-200",
  日常: "bg-leaf-200/50 text-lime-800 ring-leaf-300/60",
  思考: "bg-ao-100/80 text-ao-800 ring-ao-200",
};

export function Moments() {
  return (
    <section
      id="moments"
      className="relative overflow-hidden bg-gradient-to-b from-ao-50 via-ao-100/45 to-ao-50 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Moments"
            title="动态 · 碎碎念"
            desc="最近在想什么、在忙什么，随手记在这里。"
          />
        </Reveal>

        <ol className="relative mt-14 space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[7px] before:w-px before:bg-gradient-to-b before:from-ao-300 before:via-lilac-300 before:to-transparent sm:before:left-[111px]">
          {moments.map((moment, index) => (
            <li key={`${moment.date}-${index}`} className="relative">
              <Reveal delay={Math.min(index * 0.06, 0.3)}>
                <div className="flex gap-4 sm:gap-6">
                  {/* 日期（桌面端在左侧） */}
                  <time
                    dateTime={moment.date}
                    className="hidden w-20 shrink-0 pt-1 text-right text-sm tracking-wide text-ao-600/85 tabular-nums sm:block"
                  >
                    {moment.date}
                  </time>

                  {/* 时间线圆点 */}
                  <span
                    aria-hidden
                    className={`relative z-10 mt-2 h-4 w-4 shrink-0 rounded-full ring-4 ring-ao-50 ${
                      moment.pinned ? "bg-sakura-400" : "bg-ao-400"
                    }`}
                  />

                  {/* 内容卡片 */}
                  <article className="card relative min-w-0 flex-1 p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <time
                        dateTime={moment.date}
                        className="text-sm tracking-wide text-ao-600/85 tabular-nums sm:hidden"
                      >
                        {moment.date}
                      </time>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs ring-1 ${MOOD_STYLE[moment.mood]}`}
                      >
                        {moment.mood}
                      </span>
                      {moment.pinned && (
                        <span className="absolute top-4 right-4 inline-flex items-center gap-1 text-xs text-sakura-500 sm:top-5 sm:right-5">
                          <Pin className="h-3 w-3" />
                          置顶
                        </span>
                      )}
                    </div>
                    <p className="mt-3 text-[15px] leading-8 text-ao-900/90">{moment.content}</p>
                    {moment.image && (
                      <div className="mt-4 overflow-hidden rounded-2xl ring-1 ring-ao-200/60">
                        <Image
                          src={moment.image}
                          alt=""
                          width={1200}
                          height={675}
                          sizes="(max-width: 640px) 100vw, 640px"
                          className="h-auto w-full"
                        />
                      </div>
                    )}
                  </article>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
