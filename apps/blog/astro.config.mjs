// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import { satteri } from "@astrojs/markdown-satteri";

export default defineConfig({
  site: "https://hojong.me",
  integrations: [react()],
  markdown: {
    // 기존 블로그(marked + prismjs)와 같은 결과를 내도록 맞춤
    // - 따옴표를 둥근 따옴표로 자동 변환하지 않음
    // - 코드 하이라이트는 prism (prism-tomorrow 테마 유지)
    processor: satteri({ features: { smartPunctuation: false } }),
    syntaxHighlight: "prism",
  },
});
