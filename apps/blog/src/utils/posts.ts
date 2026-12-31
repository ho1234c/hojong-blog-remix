import { getCollection } from "astro:content";

/** 개발 서버에서는 초안까지, 배포 빌드에서는 공개 글만 최신순으로 */
export async function getPosts() {
  const posts = await getCollection(
    "posts",
    ({ data }) => import.meta.env.DEV || !data.draft
  );
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

/** 기존 dayjs 포맷 "MMM DD. YYYY"와 동일 (UTC 기준) */
export function formatDate(date: Date) {
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${MONTHS[date.getUTCMonth()]} ${day}. ${date.getUTCFullYear()}`;
}

const EXCERPT_LENGTH = 150;

const HTML_ENTITIES: Record<string, string> = {
  // 설명에 HTML 태그 모양이 남으면 슬랙이 카드를 버린다는 보고가 있어 꺾쇠는 뺀다
  "&lt;": "",
  "&gt;": "",
  "&quot;": '"',
  "&#39;": "'",
  "&nbsp;": " ",
  "&amp;": "&",
};

// 공유 미리보기 설명: 렌더된 본문의 문단에서 태그를 걷어낸 앞부분
export function getExcerpt(html = "") {
  const text = [...html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)]
    .map((match) => match[1].replace(/<[^>]*>/g, ""))
    .join(" ")
    .replace(/&(?:lt|gt|quot|#39|nbsp|amp);/g, (entity) => HTML_ENTITIES[entity])
    .replace(/\s+/g, " ")
    .trim();
  const chars = [...text];
  return chars.length > EXCERPT_LENGTH
    ? `${chars.slice(0, EXCERPT_LENGTH).join("").trimEnd()}…`
    : text;
}
