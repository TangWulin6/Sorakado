"use client";

import { motion } from "framer-motion";
import { ChevronDown, Expand } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { gallery, type GalleryCategory } from "@/data/gallery";
import { Lightbox } from "./Lightbox";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const ALL = "全部" as const;
type Filter = typeof ALL | GalleryCategory;

export function Gallery() {
  const [filter, setFilter] = useState<Filter>(ALL);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);

  const categories = useMemo(() => {
    const set = new Set<GalleryCategory>();
    for (const item of gallery) set.add(item.category);
    return [ALL, ...Array.from(set)] as Filter[];
  }, []);

  const items = useMemo(
    () => (filter === ALL ? gallery : gallery.filter((item) => item.category === filter)),
    [filter],
  );

  // 默认只显示前 9 张，点「查看全部」再展开，避免页面太长
  const INITIAL_COUNT = 9;
  const visible = expanded ? items : items.slice(0, INITIAL_COUNT);
  const hiddenCount = items.length - visible.length;

  return (
    <section id="gallery" className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="bg-blob top-1/3 -left-20 h-80 w-80 bg-lilac-200/45" />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Gallery"
            title="空门苍图集"
            desc="喜欢的立绘、CG 和同人图都收在这里。点击图片可以放大查看。"
          />
        </Reveal>

        {/* 分类筛选 */}
        <Reveal delay={0.1}>
          <div
            role="tablist"
            aria-label="图集分类"
            className="mt-10 flex flex-wrap justify-center gap-2"
          >
            {categories.map((category) => {
              const isActive = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setFilter(category);
                    setLightboxIndex(null);
                    setExpanded(false);
                  }}
                  className={`relative min-h-11 rounded-full px-5 py-2 text-sm transition-colors ${
                    isActive
                      ? "font-medium text-white"
                      : "bg-white/80 text-ao-800/80 ring-1 ring-ao-200/80 hover:bg-white hover:text-ao-900"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="gallery-tab"
                      className="absolute inset-0 -z-10 rounded-full bg-ao-900 shadow-sm"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* 统一比例的网格 */}
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visible.map((item, index) => (
            <figure
              key={item.src}
              className={`group overflow-hidden rounded-3xl bg-white shadow-[0_10px_40px_-12px_rgba(27,42,74,0.14)] ring-1 ring-ao-200/60 ${
                !expanded && index >= 6 ? "hidden sm:block" : ""
              }`}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`放大查看：${item.title}`}
                className="relative block aspect-[4/3] w-full overflow-hidden bg-gradient-to-b from-[#F4F7FD] to-[#EAF0FB] focus:outline-none focus-visible:ring-2 focus-visible:ring-ao-500"
              >
                <Image
                  src={item.thumb ?? item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={`object-cover ${
                    item.thumbPosition ?? "object-center"
                  } transition-transform duration-700 ease-out group-hover:scale-105`}
                />
                <span className="pointer-events-none absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-ao-900 opacity-0 shadow-sm backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>
              </button>
              <figcaption className="flex items-center justify-between gap-3 px-4 py-3">
                <span className="truncate text-sm font-medium text-ao-900">{item.title}</span>
                <span className="shrink-0 rounded-full bg-ao-50 px-2.5 py-0.5 text-[11px] text-ao-600 ring-1 ring-ao-200/70">
                  {item.category}
                </span>
              </figcaption>
            </figure>
          ))}
        </motion.div>

        {items.length > INITIAL_COUNT && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-ao-900 shadow-sm ring-1 ring-ao-200/90 transition-all hover:-translate-y-0.5 hover:bg-ao-50"
            >
              {expanded ? "收起" : `查看全部 ${items.length} 张`}
              <ChevronDown
                className={`h-4 w-4 text-ao-500 transition-transform duration-300 ${
                  expanded ? "rotate-180" : ""
                }`}
              />
              {!expanded && hiddenCount > 0 && (
                <span className="text-xs text-ao-500">还有 {hiddenCount} 张</span>
              )}
            </button>
          </div>
        )}

        <p className="mt-6 text-center text-xs text-ao-700/60">
          图片版权归原作者及权利方所有，仅作个人非商业展示。
        </p>
      </div>

      <Lightbox
        items={items}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChange={setLightboxIndex}
      />
    </section>
  );
}
