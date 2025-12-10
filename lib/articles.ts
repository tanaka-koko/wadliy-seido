// lib/articles.ts
import { supabase } from "@/lib/supabase";
import { remark } from "remark";
import html from "remark-html";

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

export async function getAllArticles(): Promise<ArticleMeta[]> {
  const { data, error } = await supabase
    .from("articles")
    .select(
      "slug, title, summary, category, tags, created_at, updated_at, published",
    )
    .eq("published", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Failed to fetch articles:", error);
    return [];
  }

  return (
    data?.map((row) => ({
      slug: row.slug as string,
      title: row.title as string,
      summary: (row.summary as string) ?? "",
      category: (row.category as string) ?? null,
      tags: (row.tags as string[]) ?? [],
      createdAt: row.created_at as string | null,
      updatedAt: row.updated_at as string | null,
    })) ?? []
  );
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const { data, error } = await supabase
    .from("articles")
    .select(
      "slug, title, summary, category, tags, body_markdown, created_at, updated_at, published",
    )
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle(); // 0件でもOK

  if (error) {
    console.error("Failed to fetch article:", error);
    return null;
  }
  if (!data) return null;

  const markdown = (data.body_markdown as string) ?? "";

  const processed = await remark().use(html).process(markdown);
  const bodyHtml = processed.toString();

  return {
    slug: data.slug as string,
    title: data.title as string,
    summary: (data.summary as string) ?? "",
    category: (data.category as string) ?? null,
    tags: (data.tags as string[]) ?? [],
    createdAt: data.created_at as string | null,
    updatedAt: data.updated_at as string | null,
    bodyHtml,
  };
}