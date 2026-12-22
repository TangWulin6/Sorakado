"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

/** 回到顶部按钮：滚动一段距离后出现 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="回到顶部"
      className={`fixed right-5 bottom-5 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-ao-900 shadow-[0_10px_30px_-10px_rgba(27,42,74,0.4)] ring-1 ring-ao-200/80 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
