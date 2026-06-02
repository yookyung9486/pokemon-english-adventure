'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  { href: '/home', label: '홈', icon: '🏠' },
  { href: '/chapters', label: '챕터', icon: '📖' },
  { href: '/profile', label: '프로필', icon: '👤' },
  { href: '/collection', label: '포켓몬', icon: '🎮' },
]

export default function GameNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-poke-darker border-t-2 border-poke-yellow/30">
      <div className="max-w-md mx-auto flex">
        {navItems.map((item) => {
          const active = pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex-1 flex flex-col items-center py-2.5 gap-1 transition-colors no-tap-highlight ${
                active ? 'text-poke-yellow' : 'text-white/40 hover:text-white/70'
              }`}
            >
              <span className="text-xl leading-none">{item.icon}</span>
              <span className="text-[9px] font-bold leading-none">{item.label}</span>
              {active && (
                <div className="w-1.5 h-1.5 rounded-full bg-poke-yellow" />
              )}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
