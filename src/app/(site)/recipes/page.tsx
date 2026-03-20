import type { Metadata } from 'next'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'

export const metadata: Metadata = {
  title: 'レシピ | くだものタウン',
  description: '旬の果物を使った簡単レシピをご紹介',
}

const difficultyLabel: Record<string, { text: string; className: string }> = {
  easy: { text: 'かんたん', className: 'bg-green-pale text-green-mid' },
  medium: { text: 'ふつう', className: 'bg-gold-light text-gold' },
  hard: { text: 'こだわり', className: 'bg-orange-light/30 text-orange' },
}

const categoryLabel: Record<string, string> = {
  breakfast: '🍞 朝食',
  salad: '🥗 サラダ',
  dessert: '🍰 デザート',
  drink: '🥤 ドリンク',
  side: '🍽 副菜',
}

export default async function RecipesPage() {
  const supabase = await createClient()
  const { data: recipes } = await supabase
    .from('recipes')
    .select('slug, title, category, cook_time, difficulty, fruit_tags')
    .order('created_at', { ascending: false })

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="mb-2 text-3xl font-bold text-green-deep">レシピ</h1>
      <p className="mb-8 text-green-light">
        旬の果物を使った簡単レシピをご紹介します
      </p>

      {recipes && recipes.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.map((recipe) => {
            const diff = difficultyLabel[recipe.difficulty] ?? {
              text: recipe.difficulty,
              className: 'bg-cream-dark text-green-deep',
            }
            return (
              <Link
                key={recipe.slug}
                href={`/recipes/${recipe.slug}`}
                className="rounded-xl bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mb-2 flex items-center gap-2">
                  <span className="text-xs text-green-light">
                    {categoryLabel[recipe.category] ?? recipe.category}
                  </span>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${diff.className}`}>
                    {diff.text}
                  </span>
                </div>
                <h3 className="mb-3 text-lg font-bold text-green-deep">{recipe.title}</h3>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1.5">
                    {recipe.fruit_tags?.map((tag: string) => (
                      <span key={tag} className="rounded-full bg-cream-dark px-2.5 py-0.5 text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs text-green-light">⏱ {recipe.cook_time}分</span>
                </div>
              </Link>
            )
          })}
        </div>
      ) : (
        <p className="text-center text-green-light">
          レシピデータがありません。Supabase にシードデータを投入してください。
        </p>
      )}
    </div>
  )
}
