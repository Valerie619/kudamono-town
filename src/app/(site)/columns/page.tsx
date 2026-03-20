import type { Metadata } from 'next'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'

export const metadata: Metadata = {
  title: '健康コラム | くだものタウン',
  description: '果物と健康に関する最新情報・栄養知識をお届け',
}

const categoryLabel: Record<string, string> = {
  health: '🏥 健康',
  nutrition: '🧬 栄養',
  season: '🌸 旬',
  howto: '📝 ハウツー',
}

export default async function ColumnsPage() {
  const supabase = await createClient()
  const { data: articles } = await supabase
    .from('articles')
    .select('slug, title, category, body_mdx, created_at')
    .order('created_at', { ascending: false })

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="mb-2 text-3xl font-bold text-green-deep">健康コラム</h1>
      <p className="mb-8 text-green-light">
        果物と健康に関する最新情報・栄養知識をお届けします
      </p>

      {articles && articles.length > 0 ? (
        <div className="space-y-4">
          {articles.map((article) => {
            const excerpt = article.body_mdx
              .replace(/^#+\s.+$/gm, '')
              .replace(/\n+/g, ' ')
              .trim()
              .slice(0, 120)

            return (
              <Link
                key={article.slug}
                href={`/columns/${article.slug}`}
                className="block rounded-xl bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mb-2 flex items-center gap-3">
                  <span className="text-xs text-green-light">
                    {categoryLabel[article.category] ?? article.category}
                  </span>
                  <span className="text-xs text-green-light/60">
                    {new Date(article.created_at).toLocaleDateString('ja-JP')}
                  </span>
                </div>
                <h3 className="mb-2 text-xl font-bold text-green-deep">{article.title}</h3>
                <p className="text-sm leading-relaxed text-green-deep/70">
                  {excerpt}…
                </p>
              </Link>
            )
          })}
        </div>
      ) : (
        <p className="text-center text-green-light">
          コラムデータがありません。Supabase にシードデータを投入してください。
        </p>
      )}
    </div>
  )
}
