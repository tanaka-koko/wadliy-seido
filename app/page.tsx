// app/page.tsx
import Link from "next/link";
import { getAllArticles } from "@/lib/articles";

export const revalidate = 60; // 60秒ごとに再生成（静的 + ISR）

export default async function HomePage() {
  const articles = await getAllArticles();

  return (
    <main className="min-h-screen px-4 py-10 md:px-8 lg:px-16">
      <div className="mx-auto max-w-4xl space-y-8">
        <header className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            Wadliy-Seido
          </h1>
          <p className="text-slate-600">
            日本の制度（雇用保険・年金・税金など）を、やさしく整理してまとめサイト。
          </p>
        </header>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">記事一覧</h2>

          {articles.length === 0 && (
            <p className="text-sm text-slate-500">
              まだ記事がありません。まずは content ディレクトリに Markdown を追加していきましょう。
            </p>
          )}

          <ul className="space-y-4">
            {articles.map((article) => (
              <li
                key={article.slug}
                className="rounded-lg border bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <Link
                  href={`/articles/${article.slug}`}
                  className="block space-y-1"
                >
                  <h3 className="text-lg font-semibold text-slate-900">
                    {article.title}
                  </h3>
                  {article.summary && (
                    <p className="text-sm text-slate-600 line-clamp-2">
                      {article.summary}
                    </p>
                  )}
                  <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-500">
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
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}