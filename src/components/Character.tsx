import Image from "next/image";
import { character } from "@/data/character";
import { Fireflies } from "./Fireflies";
import { QuoteCard } from "./QuoteCard";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Character() {
  return (
    <section
      id="ao"
      className="relative overflow-hidden bg-ao-950 py-24 text-white sm:py-32"
    >
      {/* 模糊的夜景插画做底 */}
      <Image
        src={character.nightImage}
        alt=""
        fill
        sizes="100vw"
        className="scale-125 object-cover object-center opacity-35 blur-2xl"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-ao-950/85 via-ao-950/75 to-ao-950"
      />
      <Fireflies />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-10">
        <Reveal>
          <SectionHeading
            light
            eyebrow="Favorite Character"
            title="空门苍"
            desc="《Summer Pockets》里最让我放不下的女孩。安静、温柔，像夏天傍晚的海风。"
          />
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* ---------- 立绘 ---------- */}
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto flex justify-center">
              {/* 背后的柔光 */}
              <div
                aria-hidden
                className="absolute top-1/2 left-1/2 h-[80%] w-[160%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-ao-400/45 via-lilac-400/25 to-transparent blur-3xl"
              />
              <div className="relative aspect-[640/1340] h-[58svh] max-h-[34rem] lg:h-[42rem] lg:max-h-none">
                <Image
                  src={character.standImage}
                  alt={`${character.name}的立绘`}
                  fill
                  sizes="(max-width: 1024px) 60vw, 330px"
                  className="object-contain drop-shadow-[0_22px_36px_rgba(0,0,0,0.45)] drop-shadow-[0_0_26px_rgba(150,180,255,0.3)]"
                />
              </div>
              <span
                aria-hidden
                className="writing-vertical absolute top-2 -left-3 hidden text-xs text-ao-200/50 sm:block lg:-left-8"
              >
                {character.nameJp}
              </span>
            </div>
          </Reveal>

          {/* ---------- 资料 ---------- */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <p className="text-xs font-medium tracking-[0.35em] text-ao-300 uppercase">
                {character.nameEn}
              </p>
              <h3 className="font-display mt-3 text-3xl font-bold sm:text-4xl">
                {character.name}
                <span className="ml-3 text-base font-normal tracking-widest text-ao-300">
                  {character.nameJp}
                </span>
              </h3>
              <p className="mt-5 text-[15px] leading-8 text-ao-100/85 sm:text-base">
                {character.bio}
              </p>

              <dl className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {character.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="glass-dark rounded-2xl px-4 py-3.5"
                  >
                    <dt className="text-[11px] tracking-widest text-ao-300">{fact.label}</dt>
                    <dd className="mt-1.5 text-sm font-medium text-white">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.2}>
              <h4 className="mt-10 flex items-center gap-3 text-sm font-medium tracking-[0.3em] text-ao-200">
                <span className="h-px w-6 bg-ao-400" />
                我喜欢她的理由
              </h4>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {character.reasons.map((reason, index) => (
                  <div
                    key={reason.title}
                    className="glass-dark rounded-3xl p-5 transition-transform duration-300 hover:-translate-y-1"
                  >
                    <span className="text-xs font-bold tracking-widest text-sakura-300">
                      0{index + 1}
                    </span>
                    <h5 className="font-display mt-2 text-lg font-bold text-white">
                      {reason.title}
                    </h5>
                    <p className="mt-2 text-sm leading-7 text-ao-100/75">{reason.text}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        {/* ---------- 台词 ---------- */}
        <Reveal delay={0.15}>
          <QuoteCard quotes={character.quotes} />
        </Reveal>
      </div>

      {/* 底部过渡到浅色区域 */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ao-50/15 to-transparent"
      />
    </section>
  );
}
