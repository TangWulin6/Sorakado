/**
 * 友链 —— 以后加朋友只需要在这个数组里加一项。
 *
 * 每项字段：
 *   name   朋友的名字（必填）
 *   url    朋友的网站地址（必填）
 *   avatar 头像图片地址（必填）。可以填网络图片链接，也可以把图片放到 public/images/friends/ 里再写 "/images/friends/xxx.jpg"
 *   desc   一句话介绍（选填）
 *   tag    分类标签（选填），比如 "同学" "博主" "网友"
 *
 * 头像建议用正方形图片。如果图片加载失败，卡片会自动用名字首字当头像。
 */

export interface Friend {
  name: string;
  url: string;
  avatar: string;
  desc?: string;
  tag?: string;
  /** true 表示占位卡片：不可点击，填上真实信息后删掉这一行 */
  placeholder?: boolean;
}

/** 本站自己的信息 —— 别人申请友链时把这几项发给他们（部署后把 url 换成真实域名） */
export const siteInfo = {
  name: "HMZ 的小站",
  url: "待填写",
  avatar: "/images/avatar.webp",
  desc: "男高中生 · 空门苍主题个人站",
};

/** 友链列表：照着下面的格式加就行 */
export const friends: Friend[] = [
  {
    name: "朋友的名字",
    url: "https://example.com",
    avatar: "/images/friends/placeholder-1.png",
    desc: "这里以后放你的朋友",
    tag: "待添加",
    placeholder: true,
  },
  {
    name: "朋友的名字",
    url: "https://example.com",
    avatar: "/images/friends/placeholder-2.png",
    desc: "这里以后放你的朋友",
    tag: "待添加",
    placeholder: true,
  },
  {
    name: "朋友的名字",
    url: "https://example.com",
    avatar: "/images/friends/placeholder-3.png",
    desc: "这里以后放你的朋友",
    tag: "待添加",
    placeholder: true,
  },
];
