import { createClient } from "contentful";
import type { Document } from "@contentful/rich-text-types";
import { getMedia } from "@/data/media";

export type Article = {
  title: string;
  slug: string;
  cover: string | null;
  coverAlt?: string;
  author: string;
  publishDate: string;
  tags: string[];
  excerpt: string;
  content: Document;
};

let hasWarnedAboutMissingConfig = false;
const warnedContentfulFailures = new Set<string>();

function getSafeErrorMessage(error: unknown): string {
  return error instanceof Error && error.message.trim()
    ? error.message.trim()
    : "Unknown Contentful error";
}

function reportContentfulFailure(operation: string, error: unknown): void {
  const message = `Contentful ${operation} failed: ${getSafeErrorMessage(error)}`;

  // Static exports bake article data into the deployed files. Do not publish a
  // successful-looking production build with missing Contentful content.
  if (process.env.NODE_ENV === "production") {
    throw new Error(message);
  }

  // Next.js treats console.error calls from Server Components as development
  // issues and opens its error overlay. Contentful is optional while working
  // locally, so keep the fallback behavior visible without interrupting the UI.
  if (!warnedContentfulFailures.has(message)) {
    console.warn(message);
    warnedContentfulFailures.add(message);
  }
}

function getClient(): ReturnType<typeof createClient> | null {
  const space = process.env.CONTENTFUL_SPACE_ID?.trim();
  const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN?.trim();

  if (!space || !accessToken) {
    const message =
      "Contentful is disabled: set CONTENTFUL_SPACE_ID and " +
      "CONTENTFUL_ACCESS_TOKEN to load articles.";

    if (process.env.NODE_ENV === "production") {
      throw new Error(message);
    }

    if (!hasWarnedAboutMissingConfig) {
      console.warn(message);
      hasWarnedAboutMissingConfig = true;
    }

    return null;
  }

  return createClient({ space, accessToken });
}

const ARTICLE_FALLBACK_COVERS = [
  getMedia("vientianePatuxai").src,
  getMedia("vangVieng").src,
  getMedia("namNgum").src,
  getMedia("muangFuang").src,
  getMedia("khamsavathStation").src,
] as const;

/**
 * บทความเดิมที่ถอนออกเพราะมีข้อมูลราคา กฎหมาย หรือคำกล่าวอ้างที่ยังไม่ได้ยืนยัน
 * Vercel จะตอบ 308 ไปยังหน้าทดแทนตามรายการใน vercel.json
 */
export const RETIRED_ARTICLE_REDIRECTS = {
  "car-rental-laos": "/car-with-driver/",
  "laos-currency-and-payment-guide": "/articles/",
  "laos-high-speed-train-guide": "/services/train-ticket/",
  "van-rental-laos": "/van-laos/",
} as const;

const RETIRED_ARTICLE_SLUGS = new Set<string>(Object.keys(RETIRED_ARTICLE_REDIRECTS));

function getContentfulAssetUrl(file: unknown): string | null {
  if (!file || typeof file !== "object" || !("url" in file) || typeof file.url !== "string") {
    return null;
  }

  const url = file.url.trim();
  if (!url) return null;
  return url.startsWith("//") ? `https:${url}` : url;
}

function getFallbackCover(searchText: string, slug: string): string {
  if (searchText.includes("รถไฟ") || searchText.includes("train")) return getMedia("khamsavathStation").src;
  if (searchText.includes("รถตู้") || searchText.includes("van")) return getMedia("vehicleVan").src;
  if (searchText.includes("รถ") || searchText.includes("car")) return getMedia("vehicleSedan").src;
  if (searchText.includes("วังเวียง") || searchText.includes("vang")) return getMedia("vangVieng").src;
  if (searchText.includes("น้ำงึม") || searchText.includes("nam ngum")) return getMedia("namNgum").src;
  if (searchText.includes("เมืองเฟือง") || searchText.includes("muang fuang")) return getMedia("muangFuang").src;

  const hash = Array.from(slug).reduce((total, character) => total + character.codePointAt(0)!, 0);
  return ARTICLE_FALLBACK_COVERS[hash % ARTICLE_FALLBACK_COVERS.length];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function toArticle(entry: any): Article {
  const fields = entry.fields;
  const searchText = `${fields.slug ?? ""} ${fields.title ?? ""} ${fields.category ?? ""}`.toLocaleLowerCase("th-TH");
  const slug = String(fields.slug ?? "");
  const contentfulCover = getContentfulAssetUrl(fields.cover?.fields?.file);
  const cover = contentfulCover ?? getFallbackCover(searchText, slug);
  return {
    title: fields.title ?? "",
    slug,
    cover,
    coverAlt: contentfulCover ? fields.cover?.fields?.description || fields.cover?.fields?.title || undefined : undefined,
    author: fields.author ?? "",
    publishDate: fields.publishDate || entry.sys.createdAt,
    tags: String(fields.category ?? "")
      .split(",")
      .map((t: string) => t.trim())
      .filter(Boolean),
    excerpt: fields.excerpt ?? "",
    content: fields.content,
  };
}

/** บทความทั้งหมดใช้ URL กลาง /articles/[slug] เพื่อป้องกันหน้าเนื้อหาซ้ำ */
export async function getAllArticles(): Promise<Article[]> {
  const client = getClient();
  if (!client) return [];

  try {
    const res = await client.getEntries({
      content_type: "article",
      order: ["-fields.publishDate"],
    });
    const seenSlugs = new Set<string>();
    const seenTitles = new Set<string>();

    return res.items
      .map(toArticle)
      .filter((article) => article.slug.trim() && article.title.trim())
      .filter((article) => !RETIRED_ARTICLE_SLUGS.has(article.slug.trim()))
      .filter((article) => {
        const slugKey = article.slug.trim().toLocaleLowerCase("en-US");
        const titleKey = article.title.trim().replace(/\s+/g, " ").toLocaleLowerCase("th-TH");
        if (seenSlugs.has(slugKey) || seenTitles.has(titleKey)) return false;
        seenSlugs.add(slugKey);
        seenTitles.add(titleKey);
        return true;
      });
  } catch (err) {
    reportContentfulFailure("getAllArticles", err);
    return [];
  }
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  if (RETIRED_ARTICLE_SLUGS.has(slug.trim())) return null;

  const client = getClient();
  if (!client) return null;

  try {
    const res = await client.getEntries({
      content_type: "article",
      "fields.slug": slug,
      limit: 1,
    });
    if (!res.items.length) return null;
    return toArticle(res.items[0]);
  } catch (err) {
    reportContentfulFailure("getArticleBySlug", err);
    return null;
  }
}

