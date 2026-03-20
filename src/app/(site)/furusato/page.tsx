import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'

export const metadata: Metadata = {
  title: 'ふるさと納税フルーツ特集 | くだものタウン',
  description: '全国の絶品フルーツをふるさと納税でお得にゲット',
}

const platformLabel: Record<string, string> = {
  'furusato-choice': 'ふるさとチョイス',
  satofull: 'さとふる',
  rakuten: '楽天ふるさと納税',
}

function formatPrice(yen: number) {
  return yen.toLocaleString('ja-JP')
}

export default async function FurusatoPage() {
  const supabase = await createClient()
  const { data: products } = await supabase
    .from('affiliate_products')
    .select('*')
    .order('featured', { ascending: false })

  const featured = products?.filter((p) => p.featured) ?? []
  const all = products ?? []

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="mb-2 text-3xl font-bold text-green-deep">
        🎁 ふるさと納税フルーツ特集
      </h1>
      <p className="mb-8 text-green-light">
        全国の絶品フルーツをふるさと納税でお得にゲットしましょう
      </p>

      {featured.length > 0 && (
        <>
          <h2 className="mb-4 text-xl font-bold text-green-deep">注目の返礼品</h2>
          <div className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product) => (
              <div
                key={product.id}
                className="rounded-xl bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mb-3 flex h-32 items-center justify-center rounded-lg bg-cream-dark text-4xl">
                  {product.fruit_tag}
                </div>
                <h3 className="mt-2 font-bold text-green-deep">{product.title}</h3>
                <p className="mt-1 text-xs text-green-light">📍 {product.region}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-lg font-bold text-orange">
                    ¥{formatPrice(product.price)}
                  </span>
                  <a
                    href={product.url}
                    rel="nofollow sponsored"
                    target="_blank"
                    className="rounded-full bg-orange px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-orange-light"
                  >
                    {platformLabel[product.platform] ?? product.platform}で見る →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <h2 className="mb-4 text-xl font-bold text-green-deep">すべての返礼品</h2>
      {all.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {all.map((product) => (
            <div
              key={product.id}
              className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-cream-dark text-2xl">
                {product.fruit_tag}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="truncate font-semibold text-green-deep">{product.title}</h3>
                <p className="text-xs text-green-light">📍 {product.region}</p>
                <div className="mt-1 flex items-center justify-between">
                  <span className="font-bold text-orange">¥{formatPrice(product.price)}</span>
                  <a
                    href={product.url}
                    rel="nofollow sponsored"
                    target="_blank"
                    className="text-xs text-green-mid underline"
                  >
                    詳細 →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-green-light">
          商品データがありません。Supabase にシードデータを投入してください。
        </p>
      )}
    </div>
  )
}
