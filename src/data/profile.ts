/**
 * 个人资料 —— 改这里就能更新「首页」「关于我」「联系方式」
 * 凡是写着「待填写」的地方，都是留给 HMZ 自己填的占位。
 */

export interface Social {
  /** 平台名，显示在卡片上 */
  label: string;
  /** 账号或地址，显示在卡片上 */
  handle: string;
  /** 点击跳转的链接；留空则变成「点击复制」 */
  href?: string;
  /** 图标：github / bilibili / mail / qq / x / wechat / link */
  icon: "github" | "bilibili" | "mail" | "qq" | "x" | "wechat" | "link";
  /** true 表示还没填：卡片上显示「待填写」，且不可点击 */
  placeholder?: boolean;
}

export const profile = {
  /** 名字，显示在首页大标题和导航栏 */
  name: "HMZ",
  /** 一句话身份 */
  role: "男高中生",
  /** 首页打字机循环播放的短句 */
  typewriter: [
    "喜欢夏天的海风。",
    "最喜欢的人是空门苍。",
    "在这里记录日常与热爱。",
    "慢慢来，比较快。",
  ],
  /** 头像 */
  avatar: "/images/avatar.webp",

  /* ---------- 关于我 ---------- */
  intro: [
    "你好，我是 HMZ，一名男高中生。这里是我的个人小站，用来放喜欢的图片、想说的话和一些小作品。",
    "我很喜欢《Summer Pockets》里的空门苍——安静的夏天的气息、海风，还有提灯的微光。所以把这个网站做成了她的颜色。",
  ],
  /** 资料卡：左边是标签，右边是内容 */
  facts: [
    { label: "身份", value: "男高中生" },
    { label: "年级", value: "待填写" },
    { label: "坐标", value: "待填写" },
    { label: "入坑", value: "待填写" },
  ],
  /** 爱好标签 */
  hobbies: ["空门苍", "视觉小说", "看动画", "听音乐", "待添加"],
  /** 个人签名 / 座右铭 */
  motto: "夏天总会再来，所以慢慢走也没关系。",
  /** 「最近」小卡片 */
  now: {
    busy: "待填写",
    listen: "待填写",
    watch: "待填写",
  },

  /* ---------- 联系方式 ---------- */
  socials: [
    { label: "GitHub", handle: "待填写", icon: "github", placeholder: true },
    { label: "哔哩哔哩", handle: "待填写", icon: "bilibili", placeholder: true },
    { label: "邮箱", handle: "待填写", icon: "mail", placeholder: true },
    { label: "QQ", handle: "待填写", icon: "qq", placeholder: true },
  ] as Social[],
};
