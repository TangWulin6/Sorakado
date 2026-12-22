"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

interface TypewriterProps {
  lines: string[];
  className?: string;
}

const TYPE_MS = 110;
const DELETE_MS = 45;
const HOLD_MS = 1900;
const GAP_MS = 380;

/** 打字机效果：逐字出现 → 停留 → 删除 → 下一句 */
export function Typewriter({ lines, className }: TypewriterProps) {
  const reduceMotion = useReducedMotion();
  // 初始就显示完整的第一句（对搜索引擎和关闭脚本的访客也友好），之后才开始打字循环
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(() => lines[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion || lines.length === 0) return;

    const line = lines[index % lines.length];
    let timer: ReturnType<typeof setTimeout>;

    if (!deleting && length < line.length) {
      timer = setTimeout(() => setLength(length + 1), TYPE_MS);
    } else if (!deleting && length === line.length) {
      timer = setTimeout(() => setDeleting(true), HOLD_MS);
    } else if (deleting && length > 0) {
      timer = setTimeout(() => setLength(length - 1), DELETE_MS);
    } else {
      timer = setTimeout(() => {
        setDeleting(false);
        setIndex((index + 1) % lines.length);
      }, GAP_MS);
    }

    return () => clearTimeout(timer);
  }, [index, length, deleting, lines, reduceMotion]);

  const line = lines[index % lines.length] ?? "";
  const shown = reduceMotion ? line : line.slice(0, length);

  return (
    <span className={className}>
      {/* 用不可见的完整句子占位，避免换行时高度跳动 */}
      <span aria-hidden className="invisible">
        {line}
      </span>
      <span className="absolute inset-0">
        {shown}
        <span
          aria-hidden
          className="ml-0.5 inline-block h-[0.95em] w-[2px] translate-y-[0.12em] animate-pulse bg-sakura-400 align-baseline"
        />
      </span>
    </span>
  );
}
