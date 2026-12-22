"use client";

import { ArrowUpRight, Link2 } from "lucide-react";
import { useState } from "react";
import { friends, siteInfo, type Friend } from "@/data/friends";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** 头像：图片加载失败时用名字首字代替 */
function FriendAvatar({ src, name }: { src: string; name: string }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-ao-400 to-lilac-400 text-lg font-bold text-white">
        {name.trim().charAt(0) || "?"}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element -- 友链头像可能来自任意外部网站，用原生 img 兼容性最好
    <img
      src={src}
      alt={`${name} 的头像`}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-14 w-14 shrink-0 rounded-2xl bg-ao-100 object-cover ring-1 ring-ao-200/70"
    />
  );
}

function FriendCard({ friend }: { friend: Friend }) {
  const body = (
    <>
      <FriendAvatar src={friend.avatar} name={friend.name} />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <h3 className="truncate font-bold text-ao-900">{friend.name}</h3>
          {friend.tag && (
            <span className="shrink-0 rounded-full bg-ao-50 px-2 py-0.5 text-[11px] text-ao-600 ring-1 ring-ao-200/70">
              {friend.tag}
            </span>
          )}
        </div>
        <p className="mt-1 line-clamp-2 text-sm leading-6 text-ao-800/75">
          {friend.desc || friend.url}
        </p>
      </div>
      {!friend.placeholder && (
        <ArrowUpRight className="h-4 w-4 shrink-0 text-ao-400 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sakura-500" />
      )}
    </>
  );

  if (friend.placeholder) {
    return <div className="card flex items-center gap-4 border-dashed p-5 opacity-80">{body}</div>;
  }

  return (
    <a
      href={friend.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card group flex items-center gap-4 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_50px_-22px_rgba(27,42,74,0.3)]"
    >
      {body}
    </a>
  );
}

const SITE_FIELDS = [
  { label: "名称", value: siteInfo.name },
  { label: "地址", value: siteInfo.url },
  { label: "头像", value: siteInfo.avatar },
  { label: "简介", value: siteInfo.desc },
];

export function Friends() {
  // 还没有真实友链时，只显示一张「招募中」卡片
  const recruiting = friends.every((friend) => friend.placeholder);

  return (
    <section
      id="friends"
      className="relative overflow-hidden bg-gradient-to-b from-ao-50 via-ao-100/40 to-ao-50 py-24 sm:py-32"
    >
      <div aria-hidden className="bg-blob top-16 right-10 h-72 w-72 bg-ao-200/45" />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Friends"
            title="友链"
            desc="一些闪闪发光的朋友。如果你也想把自己的网站挂在这里，欢迎来交换友链。"
          />
        </Reveal>

        {recruiting ? (
          <Reveal>
            <div className="card mx-auto mt-14 max-w-2xl border-dashed p-8 text-center sm:p-10">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-ao-100 text-ao-600">
                <Link2 className="h-5 w-5" />
              </span>
              <h3 className="font-display mt-4 text-2xl font-bold text-ao-900">友链招募中</h3>
              <p className="mt-2 text-sm leading-7 text-ao-800/75">
                这里还没有友链。想交换的话，把下面本站的信息发给我就好。
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {friends.map((friend, index) => (
              <Reveal key={friend.name + index} delay={index * 0.07}>
                <FriendCard friend={friend} />
              </Reveal>
            ))}
          </div>
        )}

        {/* 本站信息 */}
        <Reveal delay={0.15}>
          <div className="card mt-10 p-6 sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-md">
                <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.3em] text-ao-500 uppercase">
                  <Link2 className="h-3.5 w-3.5" />
                  Exchange
                </span>
                <h3 className="font-display mt-2 text-2xl font-bold text-ao-900">交换友链</h3>
                <p className="mt-2 text-sm leading-7 text-ao-800/75">
                  把右边本站的信息发给我就好。
                </p>
              </div>
              <dl className="grid gap-3 sm:grid-cols-2 lg:w-[30rem]">
                {SITE_FIELDS.map((field) => (
                  <div
                    key={field.label}
                    className="rounded-2xl bg-ao-50/90 px-4 py-3 ring-1 ring-ao-200/70"
                  >
                    <dt className="text-[11px] tracking-widest text-ao-500">{field.label}</dt>
                    <dd className="mt-1 truncate text-sm text-ao-900" title={field.value}>
                      {field.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
