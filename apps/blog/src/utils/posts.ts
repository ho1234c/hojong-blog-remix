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
