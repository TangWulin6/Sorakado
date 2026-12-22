import Link from "next/link";
import { character } from "@/data/character";
import { profile } from "@/data/profile";

const FOOTER_LINKS = [
  { href: "#about", label: "关于我" },
  { href: "#ao", label: "空门苍" },
  { href: "#gallery", label: "图集" },
  { href: "#moments", label: "动态" },
  { href: "#projects", label: "作品" },
  { href: "#friends", label: "友链" },
  { href: "#contact", label: "联系" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ao-950 text-ao-100">
      <div aria-hidden className="bg-blob -top-24 left-1/4 h-64 w-64 bg-ao-500/20" />

      <div className="relative mx-auto max-w-6xl px-6 pt-14 pb-24 sm:px-10 sm:pb-10">
        <div className="grid gap-10 md:grid-cols-12">
          {/* 品牌 */}
          <div className="md:col-span-5">
            <Link href="#top" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-ao-400 to-lilac-400 text-xs font-bold text-white">
                苍
              </span>
              <span className="text-lg font-bold tracking-wider text-white">{profile.name}</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-7 text-ao-200/75">
              {profile.role}，{character.name}的忠实粉丝。这是一个记录日常与热爱的个人小站。
            </p>
          </div>

          {/* 导航 */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-medium tracking-widest text-ao-300 uppercase">导航</h3>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ao-200/75 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 技术说明 */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-medium tracking-widest text-ao-300 uppercase">关于本站</h3>
            <p className="mt-4 text-sm leading-7 text-ao-200/75">
              使用 Next.js 与 Tailwind CSS 构建，部署在 Vercel。
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs leading-6 text-ao-200/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {profile.name}</p>
          <p className="sm:text-right">
            本站为个人非商业粉丝站。{character.name}与《{character.work}》相关版权归
            {character.rightsHolder}所有，图片版权归原作者及权利方所有。
          </p>
        </div>
      </div>
    </footer>
  );
}
