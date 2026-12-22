"use client";

import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useState } from "react";
import { profile, type Social } from "@/data/profile";
import { Reveal } from "./Reveal";
import { SocialIcon } from "./SocialIcon";

function SocialTile({ social }: { social: Social }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(social.handle);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // 浏览器不支持复制时忽略
    }
  };

  const inner = (
    <>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/12 text-white ring-1 ring-white/15 transition-colors group-hover:bg-white/20">
        <SocialIcon icon={social.icon} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium text-white">{social.label}</span>
        <span
          className={`mt-1 block truncate text-xs ${
            social.placeholder ? "text-ao-200/60" : "text-ao-100/85"
          }`}
        >
          {social.handle}
        </span>
      </span>
      {social.href ? (
        <ArrowUpRight className="h-4 w-4 shrink-0 text-ao-200/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
      ) : (
        !social.placeholder && (
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-ao-200 transition-colors group-hover:text-white">
            {copied ? <Check className="h-3.5 w-3.5 text-leaf-300" /> : <Copy className="h-3.5 w-3.5" />}
          </span>
        )
      )}
    </>
  );

  const className = `group flex items-center gap-4 rounded-3xl bg-white/8 px-4 py-4 ring-1 ring-white/12 backdrop-blur-sm transition-all duration-300 ${
    social.placeholder ? "" : "hover:-translate-y-0.5 hover:bg-white/14"
  }`;

  if (social.placeholder) {
    return <div className={className}>{inner}</div>;
  }

  if (social.href) {
    const isExternal = social.href.startsWith("http");
    return (
      <a
        href={social.href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className={className}
      >
        {inner}
      </a>
    );
  }

  return (
    <button type="button" onClick={copy} className={`${className} w-full text-left`} title="点击复制">
      {inner}
    </button>
  );
}

export function Contact() {
  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-ao-900 via-ao-800 to-ao-950 px-6 py-12 shadow-[0_30px_80px_-30px_rgba(27,42,74,0.7)] sm:px-12 sm:py-16">
            {/* 装饰光斑 */}
            <div aria-hidden className="bg-blob -top-20 -right-16 h-72 w-72 bg-ao-400/30" />
            <div aria-hidden className="bg-blob -bottom-24 left-1/3 h-72 w-72 bg-sakura-400/20" />

            <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium tracking-[0.35em] text-ao-200 uppercase">
                  Contact
                </p>
                <h2 className="font-display mt-3 text-3xl font-bold text-white sm:text-4xl">
                  联系方式
                </h2>
                <p className="mt-4 text-sm leading-7 text-ao-100/85 sm:text-base">
                  想说的话、想交换的友链，都欢迎来找我。
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                {profile.socials.map((social) => (
                  <SocialTile key={social.label} social={social} />
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
