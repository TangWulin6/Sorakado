/**
 * 动态 / 碎碎念 —— 按时间倒序写，最新的放最上面。
 * 下面是示例内容，可以直接改掉。
 *
 * mood 可以填：开心 / 摸鱼 / 期待 / 感动 / 日常 / 思考
 */

export type Mood = "开心" | "摸鱼" | "期待" | "感动" | "日常" | "思考";

export interface Moment {
  date: string;
  mood: Mood;
  content: string;
  /** 可选：配图（放在 public/images/moments/ 里） */
  image?: string;
  /** 可选：置顶 */
  pinned?: boolean;
}

export const moments: Moment[] = [
  {
    date: "2026-12-23",
    mood: "期待",
    content: "小站开张啦！折腾了好一阵子，终于把空门苍主题的首页做出来了。以后这里会慢慢更新。",
    pinned: true,
  },
  {
    date: "2026-12-20",
    mood: "开心",
    content: "今天又看了一遍夏空的剧情，还是很感动。",
  },
  {
    date: "2026-12-15",
    mood: "日常",
    content: "期末复习中，偷偷摸鱼来改网站。",
  },
  {
    date: "2026-12-01",
    mood: "思考",
    content: "把喜欢的东西做成自己的作品，是一件很酷的事。",
  },
];
