"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown, Images, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { character } from "@/data/character";
import { profile } from "@/data/profile";
import { Typewriter } from "./Typewriter";

/** 漂浮的光点（固定数值，避免服务端/客户端渲染不一致） */
const MOTES = [
  { left: 8, top: 72, size: 6, delay: 0, duration: 15, drift: 36 },
  { left: 16, top: 38, size: 4, delay: 3, duration: 18, drift: -28 },
  { left: 24, top: 84, size: 8, delay: 6, duration: 13, drift: 44 },
  { left: 33, top: 24, size: 5, delay: 1.5, duration: 17, drift: 30 },
  { left: 41, top: 66, size: 7, delay: 8, duration: 14, drift: -40 },
  { left: 52, top: 88, size: 4, delay: 4, duration: 19, drift: 26 },
  { left: 63, top: 30, size: 6, delay: 9, duration: 16, drift: -32 },
  { left: 71, top: 74, size: 5, delay: 2, duration: 15, drift: 38 },
  { left: 82, top: 46, size: 7, delay: 5.5, duration: 13, drift: -26 },
  { left: 90, top: 80, size: 4, delay: 7, duration: 18, drift: 34 },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // 背景随滚动缓慢下移并放大，内容轻轻上移淡出
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.14]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "26%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden bg-ao-50"
    >
      {/* ---------- 背景图 ---------- */}
      <div className="absolute inset-x-0 top-14 h-[56svh] md:inset-0 md:h-full">
        <motion.div
          style={reduceMotion ? undefined : { y: bgY, scale: bgScale }}
          className="relative h-full w-full"
        >
          <motion.div
            initial={reduceMotion ? false : { scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-full w-full"
          >
            <Image
              src="/images/hero.jpg"
              alt="空门苍靠在树下小憩，身旁蜷着一只蓝色的小生物"
              fill
              priority
              quality={90}
              sizes="100vw"
              className="object-cover object-[57%_45%] md:object-[center_42%]"
            />
          </motion.div>
        </motion.div>

        {/* 文字可读性遮罩：移动端自下而上渐隐；桌面端只在左侧留白，右侧保持画面清晰 */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-ao-50 via-ao-50/30 to-transparent md:hidden"
        />
        <div
          aria-hidden
          className="absolute inset-0 hidden md:block md:bg-[linear-gradient(90deg,rgba(255,255,255,0.94)_0%,rgba(255,255,255,0.62)_32%,rgba(255,255,255,0)_60%)]"
        />
        <div
          aria-hidden
          className="absolute inset-0 hidden bg-gradient-to-t from-ao-50/55 via-transparent to-white/20 md:block"
        />

        {/* 漂浮的光点 */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          {MOTES.map((mote, i) => (
            <span
              key={i}
              className="animate-drift absolute rounded-full bg-white shadow-[0_0_12px_4px_rgba(255,255,255,0.7)]"
              style={
                {
                  left: `${mote.left}%`,
                  top: `${mote.top}%`,
                  width: `${mote.size}px`,
                  height: `${mote.size}px`,
                  "--drift-delay": `${mote.delay}s`,
                  "--drift-duration": `${mote.duration}s`,
                  "--drift-x": `${mote.drift}px`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      </div>

      {/* ---------- 正文 ---------- */}
      <motion.div
        style={reduceMotion ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-6 pt-24 pb-24 sm:px-10 md:justify-center md:pb-16"
      >
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-1.5 text-xs font-medium tracking-wide text-ao-700 shadow-sm ring-1 ring-ao-200/80 backdrop-blur-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-sakura-400" />
            <span>空门苍主题 · 个人小站</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-7xl leading-none font-bold tracking-tight text-ao-900 sm:text-8xl lg:text-[7.5rem]"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-4 text-base text-ao-800/85 sm:text-lg"
          >
            {profile.role} · 空门苍的忠实粉丝
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="font-display mt-4 text-2xl font-bold text-ao-900 sm:text-3xl"
          >
            <Typewriter lines={profile.typewriter} className="relative inline-block" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <Link
              href="#about"
              className="group inline-flex items-center gap-2 rounded-full bg-ao-900 px-6 py-3 text-sm font-medium text-white shadow-[0_14px_30px_-12px_rgba(27,42,74,0.6)] transition-all hover:-translate-y-0.5 hover:bg-ao-800"
            >
              认识一下
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="#gallery"
              className="inline-flex items-center gap-2 rounded-full bg-white/85 px-6 py-3 text-sm font-medium text-ao-900 shadow-sm ring-1 ring-ao-200/90 backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:bg-white"
            >
              <Images className="h-4 w-4 text-ao-500" />
              逛逛图集
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* ---------- 角色名牌（桌面端右下角） ---------- */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="glass absolute right-8 bottom-28 z-10 hidden w-64 rounded-3xl p-4 shadow-[0_20px_50px_-20px_rgba(27,42,74,0.35)] lg:block"
      >
        <p className="text-[11px] tracking-[0.3em] text-ao-500 uppercase">Favorite</p>
        <p className="font-display mt-1 text-xl font-bold text-ao-900">
          {character.name}
          <span className="ml-2 text-xs font-normal tracking-widest text-ao-600">
            {character.nameEn}
          </span>
        </p>
        <p className="mt-1 text-xs text-ao-800/75">{character.source}</p>
      </motion.div>

      {/* ---------- 向下滚动提示 ---------- */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="absolute inset-x-0 bottom-7 z-10 hidden justify-center md:flex"
      >
        <Link
          href="#about"
          aria-label="向下滚动"
          className="flex flex-col items-center gap-1 text-xs tracking-[0.3em] text-ao-700/70 transition-colors hover:text-ao-900"
        >
          <span>SCROLL</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </Link>
      </motion.div>

      {/* ---------- 波浪分隔 ---------- */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-14 sm:h-20"
      >
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            fill="var(--color-ao-50)"
            fillOpacity="0.6"
            d="M0,56 C240,112 480,4 720,52 C960,100 1200,20 1440,60 L1440,120 L0,120 Z"
          />
          <path
            fill="var(--color-ao-50)"
            d="M0,84 C320,24 560,116 880,72 C1120,40 1320,92 1440,76 L1440,120 L0,120 Z"
          />
        </svg>
      </div>
    </section>
  );
}
