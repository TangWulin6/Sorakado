import { Clock, Music, Tv } from "lucide-react";
import Image from "next/image";
import { profile } from "@/data/profile";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const NOW_ITEMS = [
  { key: "busy", label: "最近在忙", icon: Clock, accent: "text-ao-500 bg-ao-100" },
  { key: "listen", label: "最近在听", icon: Music, accent: "text-sakura-500 bg-sakura-100" },
  { key: "watch", label: "最近在看", icon: Tv, accent: "text-ao-600 bg-lilac-100" },
] as const;

const PLACEHOLDER = "待填写";
// 「最近」还没填的卡片直接不显示
const nowItems = NOW_ITEMS.filter(({ key }) => profile.now[key] !== PLACEHOLDER);

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-32">
      {/* 背景光斑 */}
      <div aria-hidden className="bg-blob -top-24 -left-24 h-80 w-80 bg-ao-200/50" />
      <div aria-hidden className="bg-blob right-0 bottom-10 h-96 w-96 bg-lilac-200/50" />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="About"
            title="关于我"
            desc="一个普通又不普通的男高中生，喜欢夏天的气味，也喜欢安静地待在角落里。"
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:grid-rows-[1fr_auto] lg:gap-y-0">
          {/* ---------- 左：名片 ---------- */}
          <Reveal className="lg:col-span-5 lg:row-span-2">
            <div className="card relative h-full overflow-hidden p-7 sm:p-8">
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-28 bg-gradient-to-r from-ao-100 via-lilac-100 to-sakura-50"
              />
              <div className="relative flex items-end gap-4">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full bg-white ring-4 ring-white shadow-md">
                  <Image
                    src={profile.avatar}
                    alt={`${profile.name} 的头像`}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
                <div className="pb-1">
                  <h3 className="text-2xl font-bold text-ao-900">{profile.name}</h3>
                  <p className="mt-0.5 text-sm text-ao-700/80">{profile.role}</p>
                </div>
              </div>

              <blockquote className="font-display relative mt-7 border-l-2 border-sakura-300 pl-4 text-lg leading-relaxed text-ao-800">
                “{profile.motto}”
              </blockquote>

              <dl className="mt-7 grid grid-cols-2 gap-x-4 gap-y-5">
                {profile.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-xs tracking-widest text-ao-500">{fact.label}</dt>
                    <dd className="mt-1 text-sm font-medium text-ao-900">{fact.value}</dd>
                  </div>
                ))}
              </dl>

            </div>
          </Reveal>

          {/* ---------- 右：自我介绍 + 最近 ---------- */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="card h-full p-7 sm:p-8">
              <h3 className="text-xs font-medium tracking-[0.3em] text-ao-500 uppercase">
                Hello
              </h3>
              <div className="mt-4 space-y-4 text-[15px] leading-8 text-ao-800/90 sm:text-base">
                {profile.intro.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-7">
                <p className="text-xs tracking-widest text-ao-500">喜欢的东西</p>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {profile.hobbies.map((hobby) => (
                    <li
                      key={hobby}
                      className="rounded-full bg-ao-50 px-3 py-1 text-xs text-ao-800 ring-1 ring-ao-200/80"
                    >
                      {hobby}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {nowItems.length > 0 && (
            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7 lg:mt-6">
              {nowItems.map(({ key, label, icon: Icon, accent }, i) => (
                <Reveal key={key} delay={0.15 + i * 0.08}>
                  <div className="card h-full p-5 transition-transform duration-300 hover:-translate-y-1">
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-2xl ${accent}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <p className="mt-3.5 text-xs tracking-widest text-ao-500">{label}</p>
                    <p className="mt-1.5 text-sm leading-relaxed font-medium text-ao-900">
                      {profile.now[key]}
                    </p>
                  </div>
                </Reveal>
              ),
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
