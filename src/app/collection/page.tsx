'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import StarsBg from '@/components/StarsBg'
import GameNav from '@/components/GameNav'
import { getGameState } from '@/lib/storage'
import { getSession } from '@/lib/auth'
import { STARTERS_INFO } from '@/data/chapter1'
import type { StarterType } from '@/types'

const ORDER: StarterType[] = ['pikachu', 'charmander', 'squirtle', 'bulbasaur']

export default function CollectionPage() {
  const router = useRouter()
  const [myStarter, setMyStarter] = useState<StarterType | null>(null)

  useEffect(() => {
    if (!getSession()) { router.replace('/login'); return }
    const s = getGameState()
    if (!s) { router.replace('/login'); return }
    setMyStarter(s.trainer.starter)
  }, [router])

  if (!myStarter) return null

  return (
    <div className="min-h-screen flex flex-col pb-24">
      <StarsBg />
      <div className="max-w-md mx-auto w-full px-4 pt-8 flex flex-col gap-5">
        <div>
          <h1
            className="text-white text-sm"
            style={{ fontFamily: '"Press Start 2P", monospace' }}
          >
            포켓몬 컬렉션
          </h1>
          <p className="text-white/40 text-sm mt-2">나의 포켓몬 파트너들</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {ORDER.map((id) => {
            const info = STARTERS_INFO[id]
            const owned = id === myStarter
            return (
              <div
                key={id}
                className={`
                  game-card text-center py-6 transition-all
                  ${owned ? 'border-2 !border-poke-yellow bg-poke-yellow/5' : 'opacity-50'}
                `}
              >
                <div
                  className={`text-5xl mb-3 ${owned ? 'animate-float' : 'grayscale brightness-50'}`}
                  style={
                    owned
                      ? { filter: `drop-shadow(0 0 14px ${info.typeColor}88)` }
                      : {}
                  }
                >
                  {owned ? info.emoji : '❓'}
                </div>
                <p className={`font-bold text-sm ${owned ? 'text-white' : 'text-white/30'}`}>
                  {owned ? info.name : '???'}
                </p>
                <p
                  className="text-[8px] mt-1"
                  style={{
                    color: owned ? info.typeColor : 'rgba(255,255,255,0.2)',
                    fontFamily: '"Press Start 2P", monospace',
                  }}
                >
                  {owned ? info.type : '???'}
                </p>
                {owned && (
                  <span className="mt-2 inline-block bg-poke-yellow text-black text-[9px]
                                   font-black px-2 py-0.5 rounded-full">
                    내 파트너!
                  </span>
                )}
                {!owned && (
                  <span className="mt-2 inline-block text-white/20 text-[9px] font-bold">
                    🔒 미획득
                  </span>
                )}
              </div>
            )
          })}
        </div>

        <div className="game-card text-center py-4">
          <p className="text-white/40 text-sm font-bold">
            더 많은 포켓몬은 다음 챕터에서 만나요! 🌟
          </p>
        </div>
      </div>
      <GameNav />
    </div>
  )
}
