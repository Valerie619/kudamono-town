import type { Metadata } from 'next'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const supabase = await createClient()
  const { data: article } = await supabase
    .from('articles')
    .select('title')
    .eq('slug', slug)
    .single()

  if (!article) return { title: 'コラムが見つかりません | くだものタウン' }

  return { title: `${article.title} | くだものタウン` }
}

const categoryLabel: Record<string, string> = {
  health: '🏥 健康',
  nutrition: '🧬 栄養',
  season: '🌸 旬',
  howto: '📝 ハウツー',
}

export default async function ColumnDetailPage({ params }: Props) {
  const { slug } = await params
  const supabase = await createClient()

  const { data: article } = await supabase
    .from('articles')
    .select('*')
    .eq('slug', slug)
    .single()

  if (!article) notFound()

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/columns" className="mb-4 inline-block text-sm text-green-mid hover:underline">
        ← コラム一覧に戻る
      </Link>

      <article className="rounded-xl bg-white p-6 shadow-sm">
        <div className="mb-3 flex items-center gap-3 text-xs">
          <span className="text-green-light">
            {categoryLabel[article.category] ?? article.category}
          </span>
          <span className="text-green-light/60">
            {new Date(article.created_at).toLocaleDateString('ja-JP')}
          </span>
        </div>

        <h1 className="mb-6 text-2xl font-bold text-green-deep">{article.title}</h1>

        <div className="prose max-w-none text-green-deep/90">
          {article.body_mdx.split('\n').map((line: string, i: number) => {
            if (line.startsWith('## '))
              return <h2 key={i} className="mb-3 mt-6 text-xl font-bold text-green-deep">{line.slice(3)}</h2>
            if (line.startsWith('### '))
              return <h3 key={i} className="mb-2 mt-4 text-lg font-semibold text-green-deep">{line.slice(4)}</h3>
            if (line.startsWith('- '))
              return <li key={i} className="ml-4 list-disc text-sm">{line.slice(2)}</li>
            if (line.startsWith('**') && line.endsWith('**'))
              return <p key={i} className="mt-3 text-sm font-semibold">{line.slice(2, -2)}</p>
            if (line.match(/^\d+\. /))
              return <li key={i} className="ml-4 list-decimal text-sm">{line.replace(/^\d+\. /, '')}</li>
            if (line.trim() === '') return <br key={i} />
            return <p key={i} className="text-sm leading-relaxed">{line}</p>
          })}
        </div>

        {article.source_url && (
          <div className="mt-6 border-t border-green-pale pt-4">
            <p className="text-xs text-green-light">
              参照元:{' '}
              <a
                href={article.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-mid underline"
              >
                {article.source_url}
              </a>
            </p>
          </div>
        )}
      </article>
    </div>
  )
}
