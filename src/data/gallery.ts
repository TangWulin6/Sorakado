/**
 * 图集 —— 把图片放进 public/images/gallery/ 后，在这里加一项即可。
 *
 * width / height 填图片的真实像素尺寸（macOS 选中图片按空格就能看到），
 * 填对了页面才不会在图片加载时跳动。
 */

export type GalleryCategory = "立绘" | "官方图" | "同人" | "截图";

export interface GalleryItem {
  src: string;
  width: number;
  height: number;
  title: string;
  category: GalleryCategory;
  /** 出处说明（选填） */
  source?: string;
  /** 缩略图（选填）：不填就用原图。截图带对话框时可以单独裁一张干净的缩略图 */
  thumb?: string;
  /** 缩略图裁切位置（选填），Tailwind 的 object-* 类名。立绘一般用 "object-top"，默认居中 */
  thumbPosition?: string;
}

export const gallery: GalleryItem[] = [
  /* ---------- 立绘 ---------- */
  {
    src: "/images/ao-stand.webp",
    width: 640,
    height: 1340,
    title: "空门苍 · 全身立绘",
    category: "立绘",
    source: "官方立绘",
    thumbPosition: "object-[50%_12%]",
  },
  {
    src: "/images/gallery/ao-02.jpg",
    width: 1124,
    height: 1800,
    title: "抱着小生物的苍",
    category: "立绘",
    source: "官方立绘 · 泉つばす",
    thumbPosition: "object-[50%_12%]",
  },
  {
    src: "/images/gallery/ao-03.jpg",
    width: 1240,
    height: 1754,
    title: "白色礼服立绘",
    category: "立绘",
    source: "官方立绘",
    thumbPosition: "object-top",
  },

  /* ---------- 官方图 / CG ---------- */
  {
    src: "/images/hero.jpg",
    width: 1920,
    height: 1080,
    title: "树下小憩",
    category: "官方图",
    source: "游戏 CG",
  },
  {
    src: "/images/gallery/ao-05.jpg",
    width: 1800,
    height: 1016,
    title: "撑伞的苍",
    category: "官方图",
    source: "官方插画 · 泉つばす",
  },
  {
    src: "/images/gallery/ao-04.jpg",
    width: 1800,
    height: 1008,
    title: "浮在水面",
    category: "官方图",
    source: "官方插画 · 泉つばす",
  },
  {
    src: "/images/ao-night.jpg",
    width: 580,
    height: 822,
    title: "月下提灯",
    category: "官方图",
    source: "官方插画",
    thumbPosition: "object-[50%_60%]",
  },
  {
    src: "/images/gallery/ao-18.jpg",
    width: 1277,
    height: 1800,
    title: "短篇小说《空门苍》封面",
    category: "官方图",
    source: "官方短篇 · humuyun",
    thumbPosition: "object-top",
  },

  /* ---------- 截图 ---------- */
  {
    src: "/images/ao-butterfly.jpg",
    width: 1920,
    height: 1080,
    title: "指尖的蝴蝶",
    category: "截图",
    source: "游戏截图",
    thumb: "/images/gallery/ao-butterfly-thumb.jpg",
  },

  /* ---------- 群像（主视觉） ---------- */
  {
    src: "/images/gallery/ao-07.jpg",
    width: 1800,
    height: 1012,
    title: "Summer Pockets 主视觉",
    category: "官方图",
    source: "Key 官网",
  },
  {
    src: "/images/gallery/ao-08.jpg",
    width: 1800,
    height: 1012,
    title: "REFLECTION BLUE 主视觉",
    category: "官方图",
    source: "Key 官网",
  },
];
