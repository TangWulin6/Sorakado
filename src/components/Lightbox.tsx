"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect } from "react";
import type { GalleryItem } from "@/data/gallery";

interface LightboxProps {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
}

/** 图集灯箱：点击图片后放大查看，支持键盘 ← → Esc */
export function Lightbox({ items, index, onClose, onChange }: LightboxProps) {
  const isOpen = index !== null;

  const prev = useCallback(() => {
    if (index === null) return;
    onChange((index - 1 + items.length) % items.length);
  }, [index, items.length, onChange]);

  const next = useCallback(() => {
    if (index === null) return;
    onChange((index + 1) % items.length);
  }, [index, items.length, onChange]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") prev();
      if (event.key === "ArrowRight") next();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose, prev, next]);

  const item = index !== null ? items[index] : null;

  return (
    <AnimatePresence>
      {item && index !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="图片预览"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] flex flex-col bg-ao-950/97"
          onClick={onClose}
        >
          {/* 顶部：计数与关闭 */}
          <div
            className="flex items-center justify-between px-5 py-4 text-white/80"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-sm tracking-widest tabular-nums">
              {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="关闭预览"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* 中间：图片 */}
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-16">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="上一张"
              className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/20 text-white transition-colors hover:bg-white/30 sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <motion.div
              key={item.src}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="flex max-h-full min-h-0 items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={item.src}
                alt={item.title}
                width={item.width}
                height={item.height}
                quality={92}
                sizes="100vw"
                className="max-h-[74vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
              />
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="下一张"
              className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/20 text-white transition-colors hover:bg-white/30 sm:right-6"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          {/* 底部：说明 */}
          <div
            className="px-6 pt-3 pb-6 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-display text-lg text-white">{item.title}</p>
            <p className="mt-1 text-xs tracking-widest text-ao-200/80">
              {item.category}
              {item.source ? ` · ${item.source}` : ""}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
