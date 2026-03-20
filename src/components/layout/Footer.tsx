import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-green-deep text-green-pale">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <h3 className="mb-3 text-lg font-bold text-white">🍊 くだものタウン</h3>
            <p className="text-sm leading-relaxed">
              全国のフルーツ専門店・農園・産直市場の
              口コミ情報を地図と連動して探せるポータルサイト
            </p>
          </div>
          <div>
            <h4 className="mb-3 font-semibold text-white">コンテンツ</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/stores" className="hover:text-white">お店を探す</Link></li>
              <li><Link href="/recipes" className="hover:text-white">レシピ</Link></li>
              <li><Link href="/columns" className="hover:text-white">健康コラム</Link></li>
              <li><Link href="/furusato" className="hover:text-white">ふるさと納税</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 font-semibold text-white">サイトについて</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-white">利用規約</Link></li>
              <li><Link href="#" className="hover:text-white">プライバシーポリシー</Link></li>
              <li><Link href="#" className="hover:text-white">お問い合わせ</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-green-light/30 pt-6 text-center text-xs">
          © 2026 くだものタウン All rights reserved.
        </div>
      </div>
    </footer>
  )
}
