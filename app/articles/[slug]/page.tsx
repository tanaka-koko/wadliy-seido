// app/articles/[slug]/page.tsx
import { notFound } from "next/navigation";
import { getAllArticles, getArticleBySlug } from "@/lib/articles";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const articles = await getAllArticles();

  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export default async function ArticlePage({ params }: PageProps) {
  // ★ React 19 / Next 16 では params は Promise
  const { slug } = await params;

  const article = await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <main className="min-h-screen px-4 py-10 md:px-8 lg:px-16">
      <article className="mx-auto max-w-3xl space-y-6">
        <header className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">
            {article.title}
          </h1>
          <div className="flex flex-wrap gap-2 text-xs text-slate-500">
            {article.category && (
              <span className="rounded-full bg-slate-100 px-2 py-0.5">
                {article.category}
              </span>
            )}
            {article.tags?.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-slate-100 px-2 py-0.5"
              >
                #{tag}
              </span>
            ))}
          </div>
        </header>

        <div className="prose prose-slate bg-white p-6 rounded-lg shadow-sm">
          {/* Markdown → HTML の結果をそのまま描画 */}
          <div dangerouslySetInnerHTML={{ __html: article.bodyHtml }} />
        </div>
      </article>
    </main>
  );
}