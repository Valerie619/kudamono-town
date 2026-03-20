import Link from 'next/link'

const seasonalFruits = [
  { emoji: '🍓', name: 'いちご', season: '12月〜5月' },
  { emoji: '🍊', name: 'みかん', season: '11月〜3月' },
  { emoji: '🍎', name: 'りんご', season: '9月〜12月' },
  { emoji: '🍇', name: 'ぶどう', season: '7月〜10月' },
  { emoji: '🍑', name: 'もも', season: '6月〜9月' },
  { emoji: '🍈', name: 'メロン', season: '5月〜8月' },
]

const features = [
  {
    title: 'お店を探す',
    description: '地図から近くのフルーツ専門店・農園・産直市場を検索',
    href: '/stores',
    icon: '📍',
  },
  {
    title: 'レシピ',
    description: '旬の果物を使った簡単レシピをご紹介',
    href: '/recipes',
    icon: '🍳',
  },
  {
    title: '健康コラム',
    description: '果物と健康に関する最新情報・栄養知識',
    href: '/columns',
    icon: '📖',
  },
  {
    title: 'ふるさと納税',
    description: '全国の絶品フルーツをふるさと納税でお得にゲット',
    href: '/furusato',
    icon: '🎁',
  },
]

export default function HomePage() {
  return (
    <>
      {/* ヒーローセクション */}
      <section className="bg-green-mid py-20 text-center text-white">
        <div className="mx-auto max-w-4xl px-4">
          <h1 className="mb-4 text-4xl font-bold leading-tight md:text-5xl">
            おいしい果物に出会える場所、
            <br />
            ここにあります。
          </h1>
          <p className="mb-8 text-lg text-green-pale">
            全国のフルーツ専門店・農園・産直市場の口コミ情報を
            地図と連動して探せるポータルサイト
          </p>
          <Link
            href="/stores"
            className="inline-block rounded-full bg-orange px-8 py-3 font-semibold text-white transition-colors hover:bg-orange-light"
          >
            お店を探す
          </Link>
        </div>
      </section>

      {/* 旬のくだもの */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-8 text-center text-2xl font-bold text-green-deep">
            🗓 旬のくだもの
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
            {seasonalFruits.map((fruit) => (
              <div
                key={fruit.name}
                className="rounded-xl bg-white p-4 text-center shadow-sm transition-shadow hover:shadow-md"
              >
                <span className="text-4xl">{fruit.emoji}</span>
                <p className="mt-2 font-semibold text-green-deep">{fruit.name}</p>
                <p className="text-xs text-green-light">{fruit.season}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 機能紹介 */}
      <section className="bg-cream-dark py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-8 text-center text-2xl font-bold text-green-deep">
            くだものタウンでできること
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <Link
                key={feature.href}
                href={feature.href}
                className="rounded-xl bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <span className="text-3xl">{feature.icon}</span>
                <h3 className="mt-3 text-lg font-bold text-green-deep">
                  {feature.title}
                </h3>
                <p className="mt-1 text-sm text-green-light">
                  {feature.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* メルマガ登録 */}
      <section className="py-16">
        <div className="mx-auto max-w-xl px-4 text-center">
          <h2 className="mb-3 text-2xl font-bold text-green-deep">
            🍊 旬の情報をお届け
          </h2>
          <p className="mb-6 text-sm text-green-light">
            メルマガに登録すると、旬の果物情報やお得なふるさと納税情報をお届けします
          </p>
          <form className="flex gap-2">
            <input
              type="email"
              placeholder="メールアドレス"
              className="flex-1 rounded-full border border-green-light/30 px-4 py-2.5 text-sm outline-none focus:border-green-mid"
              required
            />
            <button
              type="submit"
              className="rounded-full bg-orange px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-light"
            >
              登録
            </button>
          </form>
        </div>
      </section>
    </>
  )
}
