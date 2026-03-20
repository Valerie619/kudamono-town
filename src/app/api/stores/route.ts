import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const prefecture = searchParams.get('prefecture')
  const fruit = searchParams.get('fruit')

  const supabase = await createClient()
  let query = supabase.from('stores').select('*')

  if (prefecture) {
    query = query.eq('prefecture', prefecture)
  }

  const { data: stores, error } = await query.order('created_at', { ascending: false })

  if (error) {
    return NextResponse.json({ error: '店舗データの取得に失敗しました' }, { status: 500 })
  }

  if (fruit && stores) {
    const storeIds = stores.map((s) => s.id)
    const { data: storeFruits } = await supabase
      .from('store_fruits')
      .select('store_id')
      .in('store_id', storeIds)
      .eq('fruit_name', fruit)

    const matchingIds = new Set(storeFruits?.map((sf) => sf.store_id) ?? [])
    const filtered = stores.filter((s) => matchingIds.has(s.id))
    return NextResponse.json(filtered)
  }

  return NextResponse.json(stores)
}
