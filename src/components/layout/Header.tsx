import Link from 'next/link'

const navItems = [
  { href: '/stores', label: 'お店を探す' },
  { href: '/recipes', label: 'レシピ' },
  { href: '/columns', label: 'コラム' },
  { href: '/furusato', label: 'ふるさと納税' },
]

export default function Header() {
  return (
    <header className="bg-green-deep text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-bold tracking-wide">
          🍊 くだものタウン
        </Link>
        <nav className="hidden gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-green-pale transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
