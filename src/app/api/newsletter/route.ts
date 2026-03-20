import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: Request) {
  const body = await request.json()
  const email = typeof body.email === 'string' ? body.email.trim() : ''

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: 'メールアドレスの形式が正しくありません' },
      { status: 400 },
    )
  }

  const supabase = await createClient()
  const { error } = await supabase
    .from('newsletter_subscribers')
    .insert({ email })

  if (error) {
    if (error.code === '23505') {
      return NextResponse.json(
        { error: 'このメールアドレスは登録済みです' },
        { status: 409 },
      )
    }
    return NextResponse.json(
      { error: '登録に失敗しました' },
      { status: 500 },
    )
  }

  return NextResponse.json({ message: '登録が完了しました' })
}
