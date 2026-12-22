/**
 * 作品 / 项目 —— 以后有作品了就往这里加。
 * image 选填：放在 public/images/projects/ 里；不填会显示一个渐变封面。
 */

export interface Project {
  title: string;
  desc: string;
  /** 技术栈 / 标签 */
  tags: string[];
  /** 项目链接 */
  link?: string;
  linkLabel?: string;
  /** 封面图 */
  image?: string;
  /** 状态 */
  status?: "已完成" | "进行中" | "计划中";
}

export const projects: Project[] = [
  {
    title: "这个网站",
    desc: "用 Next.js 和 Tailwind CSS 做的空门苍主题个人站，从设计到部署都是自己折腾的。",
    tags: ["Next.js", "Tailwind CSS", "Vercel"],
    image: "/images/hero.jpg",
    status: "已完成",
  },
  {
    title: "下一个作品",
    desc: "做好了就放进来。",
    tags: ["待添加"],
    status: "计划中",
  },
];
