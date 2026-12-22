import { ArrowUpRight, FolderGit, Sparkles } from "lucide-react";
import Image from "next/image";
import { projects } from "@/data/projects";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const STATUS_STYLE: Record<NonNullable<(typeof projects)[number]["status"]>, string> = {
  已完成: "bg-leaf-200/70 text-lime-800",
  进行中: "bg-ao-100 text-ao-700",
  计划中: "bg-lilac-100 text-ao-700",
};

const COVERS = [
  "from-ao-200 via-lilac-200 to-sakura-100",
  "from-lilac-200 via-ao-100 to-ao-200",
  "from-ao-100 via-lilac-100 to-sakura-100",
];

export function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Projects"
            title="作品 · 项目"
            desc="做过的小东西、正在折腾的计划，都放在这里。"
          />
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.title + index} delay={index * 0.08}>
              <article className="card group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_-24px_rgba(27,42,74,0.3)]">
                {/* 封面 */}
                <div
                  className={`relative overflow-hidden ${
                    project.image ? "aspect-[16/9]" : "h-32 sm:h-36"
                  }`}
                >
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${
                        COVERS[index % COVERS.length]
                      }`}
                    >
                      <FolderGit className="h-10 w-10 text-white/90 drop-shadow-sm" />
                    </div>
                  )}
                  {project.status && (
                    <span
                      className={`absolute top-3 left-3 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        STATUS_STYLE[project.status]
                      }`}
                    >
                      {project.status}
                    </span>
                  )}
                </div>

                {/* 正文 */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold text-ao-900">{project.title}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-7 text-ao-800/80">{project.desc}</p>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <ul className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full bg-ao-50 px-2.5 py-0.5 text-[11px] text-ao-600 ring-1 ring-ao-200/70"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                    {project.link && (
                      <a
                        href={project.link}
                        target={project.link.startsWith("http") ? "_blank" : undefined}
                        rel={project.link.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-ao-600 transition-colors hover:text-sakura-500"
                      >
                        {project.linkLabel ?? "查看"}
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="mt-10 flex items-center justify-center gap-2 text-center text-sm text-ao-700/70">
            <Sparkles className="h-4 w-4 text-sakura-400" />
            更多作品正在路上，敬请期待。
          </p>
        </Reveal>
      </div>
    </section>
  );
}
