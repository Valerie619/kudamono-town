import type { Metadata } from 'next'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const supabase = await createClient()
  const { data: recipe } = await supabase
    .from('recipes')
    .select('title')
    .eq('slug', slug)
    .single()

  if (!recipe) return { title: 'レシピが見つかりません | くだものタウン' }

  return { title: `${recipe.title} | くだものタウン` }
}

const difficultyLabel: Record<string, string> = {
  easy: 'かんたん',
  medium: 'ふつう',
  hard: 'こだわり',
}

const categoryLabel: Record<string, string> = {
  breakfast: '🍞 朝食',
  salad: '🥗 サラダ',
  dessert: '🍰 デザート',
  drink: '🥤 ドリンク',
  side: '🍽 副菜',
}

export default async function RecipeDetailPage({ params }: Props) {
  const { slug } = await params
  const supabase = await createClient()

  const { data: recipe } = await supabase
    .from('recipes')
    .select('*')
    .eq('slug', slug)
    .single()

  if (!recipe) notFound()

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/recipes" className="mb-4 inline-block text-sm text-green-mid hover:underline">
        ← レシピ一覧に戻る
      </Link>

      <article className="rounded-xl bg-white p-6 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-green-light">
            {categoryLabel[recipe.category] ?? recipe.category}
          </span>
          <span className="rounded-full bg-green-pale px-2.5 py-0.5 font-medium text-green-mid">
            {difficultyLabel[recipe.difficulty] ?? recipe.difficulty}
          </span>
          <span className="text-green-light">⏱ {recipe.cook_time}分</span>
        </div>

        <h1 className="mb-4 text-2xl font-bold text-green-deep">{recipe.title}</h1>

        {recipe.fruit_tags && recipe.fruit_tags.length > 0 && (
          <div className="mb-6 flex flex-wrap gap-1.5">
            {recipe.fruit_tags.map((tag: string) => (
              <span key={tag} className="rounded-full bg-cream-dark px-3 py-1 text-sm">
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="prose max-w-none text-green-deep/90">
          {recipe.body_mdx.split('\n').map((line: string, i: number) => {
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
      </article>
    </div>
  )
}
