import type { NextConfig } from "next";
import path from "node:path";

// 项目根目录（本文件夹）。家目录里如果也有 package-lock.json，不指定的话 Next.js 会给出多余警告
const projectRoot = path.resolve(process.cwd());

const nextConfig: NextConfig = {
  reactStrictMode: true,
  turbopack: {
    root: projectRoot,
  },
  outputFileTracingRoot: projectRoot,
  images: {
    // 只用 WebP：AVIF 转换在部分尺寸下会丢掉透明通道（立绘的透明底会变成白底）
    formats: ["image/webp"],
  },
};

export default nextConfig;
