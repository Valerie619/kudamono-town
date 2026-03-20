import type { Metadata } from 'next'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'

type Props = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const supabase = await createClient()
  const { data: store } = await supabase
    .from('stores')
    .select('name, description')
    .eq('id', id)
    .single()

  if (!store) return { title: '店舗が見つかりません | くだものタウン' }

  return {
    title: `${store.name} | くだものタウン`,
    description: store.description,
  }
}

export default async function StoreDetailPage({ params }: Props) {
  const { id } = await params
  const supabase = await createClient()

  const [{ data: store }, { data: fruits }, { data: reviews }] = await Promise.all([
    supabase.from('stores').select('*').eq('id', id).single(),
    supabase.from('store_fruits').select('fruit_name, season').eq('store_id', id),
    supabase
      .from('reviews')
      .select('id, rating, body, created_at, users(display_name)')
      .eq('store_id', id)
      .order('created_at', { ascending: false }),
  ])

  if (!store) notFound()

  const storeTypeLabel: Record<string, string> = {
    farm: '農園',
    market: '市場・直売所',
    supermarket: 'スーパー・専門店',
    roadside: '道の駅・路面店',
  }

  const avgRating =
    reviews && reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : null

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <Link href="/stores" className="mb-4 inline-block text-sm text-green-mid hover:underline">
        ← お店一覧に戻る
      </Link>

      <div className="rounded-xl bg-white p-6 shadow-sm">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-green-deep">{store.name}</h1>
            <span className="mt-1 inline-block rounded-full bg-green-pale px-3 py-0.5 text-xs font-medium text-green-mid">
              {storeTypeLabel[store.type] ?? store.type}
            </span>
          </div>
          {avgRating && (
            <div className="text-right">
              <span className="text-2xl font-bold text-gold">{avgRating}</span>
              <span className="ml-1 text-sm text-green-light">/ 5.0</span>
              <p className="text-xs text-green-light">{reviews!.length}件の口コミ</p>
            </div>
          )}
        </div>

        <p className="mb-4 leading-relaxed text-green-deep/80">{store.description}</p>

        <dl className="grid gap-2 text-sm sm:grid-cols-2">
          {store.address && (
            <div>
              <dt className="font-semibold text-green-deep">📍 住所</dt>
              <dd className="text-green-deep/70">{store.address}</dd>
            </div>
          )}
          {store.phone && (
            <div>
              <dt className="font-semibold text-green-deep">📞 電話</dt>
              <dd className="text-green-deep/70">{store.phone}</dd>
            </div>
          )}
          {store.opening_hours && (
            <div>
              <dt className="font-semibold text-green-deep">🕐 営業時間</dt>
              <dd className="text-green-deep/70">{store.opening_hours}</dd>
            </div>
          )}
          {store.website && (
            <div>
              <dt className="font-semibold text-green-deep">🌐 ウェブサイト</dt>
              <dd>
                <a
                  href={store.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-mid underline"
                >
                  {store.website}
                </a>
              </dd>
            </div>
          )}
        </dl>

        {fruits && fruits.length > 0 && (
          <div className="mt-6">
            <h2 className="mb-2 font-semibold text-green-deep">取り扱いフルーツ</h2>
            <div className="flex flex-wrap gap-2">
              {fruits.map((f) => (
                <span
                  key={f.fruit_name}
                  className="rounded-full bg-cream-dark px-3 py-1 text-sm"
                >
                  {f.fruit_name}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 口コミセクション */}
      <div className="mt-8">
        <h2 className="mb-4 text-xl font-bold text-green-deep">
          口コミ {reviews ? `(${reviews.length}件)` : ''}
        </h2>
        {reviews && reviews.length > 0 ? (
          <div className="space-y-3">
            {reviews.map((review) => {
              const users = review.users as unknown as { display_name: string }[] | null
              const user = users?.[0] ?? null
              return (
                <div key={review.id} className="rounded-xl bg-white p-4 shadow-sm">
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-sm font-medium text-green-deep">
                      {user?.display_name ?? '匿名ユーザー'}
                    </span>
                    <span className="text-sm text-gold">
                      {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                    </span>
                  </div>
                  <p className="text-sm text-green-deep/70">{review.body}</p>
                  <p className="mt-1 text-xs text-green-light/60">
                    {new Date(review.created_at).toLocaleDateString('ja-JP')}
                  </p>
                </div>
              )
            })}
          </div>
        ) : (
          <p className="text-sm text-green-light">まだ口コミはありません</p>
        )}
      </div>
    </div>
  )
}
