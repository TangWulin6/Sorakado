"use client";

import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

const NAV_ITEMS = [
  { href: "#about", label: "关于" },
  { href: "#ao", label: "空门苍" },
  { href: "#gallery", label: "图集" },
  { href: "#moments", label: "动态" },
  { href: "#projects", label: "作品" },
  { href: "#friends", label: "友链" },
  { href: "#contact", label: "联系" },
];

export function Navbar() {
  const { scrollY, scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  // 高亮当前所在的板块
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.querySelector(item.href)).filter(
      (el): el is HTMLElement => el instanceof HTMLElement,
    );
    if (sections.length === 0) return;

    const update = () => {
      const line = window.scrollY + window.innerHeight * 0.35;
      let current = "";
      for (const section of sections) {
        if (section.offsetTop <= line) current = `#${section.id}`;
      }
      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // 打开菜单时禁止页面滚动
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      {/* 顶部阅读进度条 */}
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-gradient-to-r from-ao-400 via-lilac-400 to-sakura-400"
      />

      <nav
        aria-label="主导航"
        className={`mx-auto flex max-w-5xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled
            ? "glass shadow-[0_8px_30px_-12px_rgba(27,42,74,0.25)]"
            : "bg-white/55 backdrop-blur-md border border-white/50"
        }`}
      >
        <Link
          href="#top"
          className="group flex items-center gap-2.5 rounded-full pr-2 focus:outline-none"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-ao-400 to-lilac-400 text-xs font-bold text-white shadow-sm">
            苍
            <span className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-sakura-400" />
          </span>
          <span className="text-lg font-bold tracking-wider text-ao-900">
            {profile.name}
          </span>
        </Link>

        {/* 桌面端菜单 */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`relative rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                    isActive
                      ? "font-medium text-ao-900"
                      : "text-ao-900/75 hover:text-ao-900"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-white/90 shadow-sm ring-1 ring-ao-200/70"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* 移动端菜单按钮 */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "关闭菜单" : "打开菜单"}
          className="flex h-9 w-9 items-center justify-center rounded-full text-ao-900 transition-colors hover:bg-white/60 md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* 移动端下拉菜单 */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="glass mx-auto mt-2 max-w-5xl overflow-hidden rounded-3xl p-3 shadow-[0_20px_60px_-20px_rgba(27,42,74,0.35)] md:hidden"
          >
            <ul className="grid grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = active === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`block rounded-2xl px-4 py-3 text-sm transition-colors ${
                        isActive
                          ? "bg-ao-100/90 font-medium text-ao-900"
                          : "text-ao-800/80 hover:bg-white/70"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
