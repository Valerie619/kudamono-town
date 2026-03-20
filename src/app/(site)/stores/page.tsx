import type { Metadata } from 'next'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'

export const metadata: Metadata = {
  title: 'お店を探す | くだものタウン',
  description: '全国のフルーツ専門店・農園・産直市場を地図から探せます',
}

const storeTypeLabel: Record<string, string> = {
  farm: '農園',
  market: '市場・直売所',
  supermarket: 'スーパー・専門店',
  roadside: '道の駅・路面店',
}

export default async function StoresPage() {
  const supabase = await createClient()
  const { data: stores } = await supabase
    .from('stores')
    .select('id, name, type, address, prefecture, description, lat, lng')
    .order('created_at', { ascending: false })

  const storeIds = stores?.map((s) => s.id) ?? []
  const { data: allFruits } = storeIds.length > 0
    ? await supabase
        .from('store_fruits')
        .select('store_id, fruit_name')
        .in('store_id', storeIds)
    : { data: [] }

  const fruitsByStore = (allFruits ?? []).reduce<Record<string, string[]>>((acc, f) => {
    if (!acc[f.store_id]) acc[f.store_id] = []
    acc[f.store_id].push(f.fruit_name)
    return acc
  }, {})

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="mb-2 text-3xl font-bold text-green-deep">お店を探す</h1>
      <p className="mb-8 text-green-light">
        全国のフルーツ専門店・農園・産直市場を探せます
      </p>

      {/* 地図プレースホルダー */}
      <div className="mb-8 flex h-64 items-center justify-center rounded-xl bg-green-pale text-green-mid">
        <p className="text-sm">📍 Google Maps はここに表示されます（API キー設定後）</p>
      </div>

      {stores && stores.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stores.map((store) => (
            <Link
              key={store.id}
              href={`/stores/${store.id}`}
              className="rounded-xl bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-2 flex items-start justify-between">
                <h3 className="text-lg font-bold text-green-deep">{store.name}</h3>
                <span className="shrink-0 rounded-full bg-green-pale px-2.5 py-0.5 text-xs font-medium text-green-mid">
                  {storeTypeLabel[store.type] ?? store.type}
                </span>
              </div>
              <p className="mb-2 text-xs text-green-light">{store.address}</p>
              <p className="mb-3 line-clamp-2 text-sm text-green-deep/80">
                {store.description}
              </p>
              {fruitsByStore[store.id] && (
                <div className="flex flex-wrap gap-1.5">
                  {fruitsByStore[store.id].map((fruit) => (
                    <span
                      key={fruit}
                      className="rounded-full bg-cream-dark px-2.5 py-0.5 text-xs"
                    >
                      {fruit}
                    </span>
                  ))}
                </div>
              )}
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-center text-green-light">
          店舗データがありません。Supabase にシードデータを投入してください。
        </p>
      )}
    </div>
  )
}
