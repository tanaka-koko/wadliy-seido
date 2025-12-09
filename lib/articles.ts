// lib/articles.ts
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const CONTENT_DIR = path.join(process.cwd(), "content");

export type ArticleMeta = {
  slug: string;
  title: string;
  summary: string;
  category?: string | null;
  tags?: string[];
  createdAt?: string | null;
  updatedAt?: string | null;
};

export type Article = ArticleMeta & {
  bodyHtml: string;
};

function readMarkdownFile(fileName: string) {
  const fullPath = path.join(CONTENT_DIR, fileName);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  return matter(fileContents);
}

export async function getAllArticles(): Promise<ArticleMeta[]> {
  const files = fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".md"));

  const articles = files.map((fileName) => {
    const { data } = readMarkdownFile(fileName);

    return {
      slug: data.slug as string,
      title: data.title as string,
      summary: (data.summary as string) ?? "",
      category: (data.category as string) ?? null,
      tags: (data.tags as string[]) ?? [],
      createdAt: (data.created_at as string) ?? null,
      updatedAt: (data.updated_at as string) ?? null,
    };
  });

  // ここで createdAt でソートしたりも可能（今はそのまま）
  return articles;
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const files = fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".md"));

  const targetFile = files.find((fileName) => {
    const { data } = readMarkdownFile(fileName);
    return data.slug === slug;
  });

  if (!targetFile) return null;

  const { data, content } = readMarkdownFile(targetFile);

  const processed = await remark().use(html).process(content);
  const bodyHtml = processed.toString();

  return {
    slug: data.slug as string,
    title: data.title as string,
    summary: (data.summary as string) ?? "",
    category: (data.category as string) ?? null,
    tags: (data.tags as string[]) ?? [],
    createdAt: (data.created_at as string) ?? null,
    updatedAt: (data.updated_at as string) ?? null,
    bodyHtml,
  };
}