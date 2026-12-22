import type { Quote } from "@/components/QuoteCard";

/**
 * 空门苍的角色资料与「我喜欢她的理由」。
 *
 * 资料来源：
 *   - 声优、身份、喜欢的东西：Key 官方角色档案（REFLECTION BLUE）
 *   - 生日、身高：VNDB / AniList 等资料站，官网未明文列出
 * reasons 是 HMZ 自己的感受，可以随意改成你自己的话。
 */
export const character = {
  name: "空门苍",
  /** 官方日文写法 */
  nameJp: "空門 蒼",
  nameEn: "Sorakado Ao",
  /** 作品名 */
  work: "Summer Pockets",
  /** 版权方 */
  rightsHolder: "Key / VISUAL ARTS ",
  /** 首页名牌上显示的出处 */
  source: "Key《Summer Pockets》",
  cv: "高森奈津美",
  standImage: "/images/ao-stand.webp",
  nightImage: "/images/ao-night.jpg",
  bio: "鸟白岛上的少女，在岛上的粗点心店兼职，是守护岛屿的巫女一族「空门家」的成员。总是睡眼惺忪，常常在岛上各处就睡着了；对谁都很亲近，岛上的男女老少都喜欢她。",
  facts: [
    { label: "声优", value: "高森奈津美" },
    { label: "生日", value: "9 月 20 日" },
    { label: "身高", value: "160 cm" },
    { label: "喜欢的东西", value: "刨冰" },
  ],
  reasons: [
    {
      title: "夏天的气息",
      text: "她身上有那种只在夏天才有的安静和透明感，像傍晚的海风。",
    },
    {
      title: "睡不醒的可爱",
      text: "总是睡眼惺忪、随处就睡的样子，光是看着就让人放松下来。",
    },
    {
      title: "温柔又倔强",
      text: "对谁都很亲近，却也有自己认定的事情，一步都不肯退让。",
    },
  ],
  quotes: [
    {
      text: "島の伝統を追う少女",
      translation: "追寻岛屿传承的少女。",
      source: "官方角色定位",
    },
  ] as Quote[],
};
