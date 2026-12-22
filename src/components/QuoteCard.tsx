"use client";

import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState } from "react";

export interface Quote {
  /** 台词原文（日文） */
  text: string;
  /** 中文翻译 */
  translation: string;
  /** 出处（选填） */
  source?: string;
}

/** 台词卡片：有多句时可以左右切换 */
export function QuoteCard({ quotes }: { quotes: Quote[] }) {
  const [index, setIndex] = useState(0);

  if (quotes.length === 0) return null;

  const quote = quotes[index];
  const multiple = quotes.length > 1;
  const prev = () => setIndex((index - 1 + quotes.length) % quotes.length);
  const next = () => setIndex((index + 1) % quotes.length);

  return (
    <div className="glass-dark relative mt-14 overflow-hidden rounded-[2rem] px-6 py-10 sm:px-14 sm:py-12">
      <Quote
        aria-hidden
        className="absolute top-6 left-6 h-16 w-16 text-white/8"
        strokeWidth={1.2}
      />

      <div className="relative mx-auto max-w-3xl text-center">
        <p className="font-display text-xl leading-relaxed text-white sm:text-2xl">
          {quote.text}
        </p>
        <p className="mt-4 text-sm leading-7 text-ao-100/75 sm:text-base">{quote.translation}</p>
        {quote.source && (
          <p className="mt-4 text-xs tracking-widest text-ao-300">—— {quote.source}</p>
        )}

        {multiple && (
          <div className="mt-7 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="上一句"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/8 text-ao-100 ring-1 ring-white/12 transition-colors hover:bg-white/20"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="text-xs tracking-widest text-ao-300 tabular-nums">
              {index + 1} / {quotes.length}
            </span>
            <button
              type="button"
              onClick={next}
              aria-label="下一句"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/8 text-ao-100 ring-1 ring-white/12 transition-colors hover:bg-white/20"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
