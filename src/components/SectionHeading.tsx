import type { ReactNode } from "react";

interface SectionHeadingProps {
  /** 英文小标题 */
  eyebrow: string;
  /** 中文标题 */
  title: string;
  /** 一句说明 */
  desc?: string;
  /** 深色背景上使用 */
  light?: boolean;
  align?: "center" | "left";
  children?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  desc,
  light = false,
  align = "center",
  children,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <div
        className={`inline-flex items-center gap-3 text-xs font-medium tracking-[0.35em] uppercase ${
          light ? "text-ao-200" : "text-ao-500"
        }`}
      >
        <span className="h-px w-8 bg-current opacity-60" />
        <span>{eyebrow}</span>
        {centered && <span className="h-px w-8 bg-current opacity-60" />}
      </div>
      <h2
        className={`font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-ao-900"
        }`}
      >
        {title}
      </h2>
      {desc && (
        <p
          className={`mt-4 text-sm leading-relaxed sm:text-base ${
            light ? "text-ao-100/80" : "text-ao-800/70"
          }`}
        >
          {desc}
        </p>
      )}
      {children}
    </div>
  );
}
