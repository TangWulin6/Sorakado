# HMZ 的个人小站 · 空门苍主题

基于 **Next.js（App Router）+ Tailwind CSS + Framer Motion** 的单页个人网站，可直接部署到 Vercel。

## 目录结构

```
src/
  app/            页面入口（layout.tsx 是全站框架，page.tsx 把各板块串起来）
  components/     各板块组件（Hero、About、Character、Gallery、Moments、Projects、Friends、Contact…）
  data/           ★ 所有文字内容都在这里，改这里就能更新网站
public/images/    图片（头像、Hero 大图、图集等）
```

## 怎么改内容

| 想改什么 | 改哪个文件 |
| --- | --- |
| 名字、简介、爱好、社交账号 | `src/data/profile.ts` |
| 空门苍的资料、喜欢她的理由、台词 | `src/data/character.ts` |
| 友链（加朋友、改本站信息） | `src/data/friends.ts` |
| 图集（加图片、改标题） | `src/data/gallery.ts` |
| 动态 / 碎碎念 | `src/data/moments.ts` |
| 作品 / 项目 | `src/data/projects.ts` |

带「（）」的都是占位文字，搜一下就能找到并替换。

### 加一个友链

打开 `src/data/friends.ts`，在 `friends` 数组里加一项：

```ts
{
  name: "朋友的名字",
  url: "https://朋友的网站",
  avatar: "https://朋友的头像图片地址",   // 也可以放到 public/images/friends/ 里再写 "/images/friends/xxx.jpg"
  desc: "一句话介绍",
  tag: "同学",
},
```

### 加一张图集图片

1. 把图片放到 `public/images/gallery/`。
2. 在 `src/data/gallery.ts` 的 `gallery` 数组里加一项，`width` / `height` 填图片真实像素尺寸（macOS 里选中图片按空格即可看到）。

## 本地预览

```bash
npm install
npm run dev        # 打开 http://localhost:3000
```

## 部署到 Vercel

站点通过 GitHub 仓库部署到 Vercel：改动只要 `git push`，Vercel 会自动重新部署。

### 双推（一次 push 更新两个仓库）

本地 `origin` 配了两个推送地址，`git push` 会同时更新：

- `TangWulin6/Sorakado` —— 源码仓库
- `TangWulin6/sorakado_vercel` —— Vercel 部署仓库

用 `git remote -v` 可以看到 origin 有两条 `(push)` 地址。换电脑后这样重新配置：

```bash
git remote set-url --add --push origin git@github.com:TangWulin6/Sorakado.git
git remote set-url --add --push origin git@github.com:TangWulin6/sorakado_vercel.git
```

### Vercel 设置

1. 登录 [vercel.com](https://vercel.com) → **Add New → Project** → 选择 `sorakado_vercel` → **Deploy**（Framework 会自动识别为 Next.js，不用改任何设置）。
2. 部署完成后，在 Vercel 项目的 **Settings → Environment Variables** 添加：
   `NEXT_PUBLIC_SITE_URL` = `https://你的正式域名`，然后 **Redeploy**。这一步是让分享链接和预览图指向你的真实地址。

提示：`*.vercel.app` 域名在中国大陆访问可能不稳定，以后可以绑定自己的域名。

## 图片与版权

- 本站是个人非商业粉丝站。空门苍与《Summer Pockets》相关版权归 Key / VISUAL ARTS 所有。
- 图集中的图片来自官方公开素材与同人画师，版权归原作者及权利方所有，来源见 [CREDITS.md](./CREDITS.md)。
- 字体：霞鹜文楷（LXGW WenKai）、Zen Maru Gothic，均为 SIL OFL 开源字体，已随项目自托管，不依赖 Google Fonts。
