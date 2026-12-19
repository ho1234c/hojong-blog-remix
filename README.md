## 정종호의 블로그

Astro, Turborepo, Vercel

[https://hojong.me](https://hojong.me)

### 글 쓰기

`apps/blog/src/content/posts/`에 마크다운 파일을 추가합니다.

```md
---
title: "글 제목"
slug: "url-slug"
date: "2026-12-20T00:00:00+09:00"
draft: false
ogImage: "/images/url-slug/thumbnail.webp" # 선택
---
```

이미지는 `apps/blog/public/images/` 아래에 두고 `/images/...` 경로로 참조합니다.

### 개발

Node 26 (`.nvmrc`), yarn 1.22.17

```bash
yarn install
yarn dev     # http://localhost:4321
yarn build
```
