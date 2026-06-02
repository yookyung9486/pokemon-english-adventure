'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import StarsBg from '@/components/StarsBg'
import GameNav from '@/components/GameNav'
import PokeButton from '@/components/PokeButton'
import { getGameState } from '@/lib/storage'
import { getSession } from '@/lib/auth'
import { ALL_CHAPTERS } from '@/data/chapter1'
import type { GameState } from '@/types'

export default function ChaptersPage() {
  const router = useRouter()
  const [state, setState] = useState<GameState | null>(null)

  useEffect(() => {
    if (!getSession()) { router.replace('/login'); return }
    const s = getGameState()
    if (!s) { router.replace('/login'); return }
    setState(s)
  }, [router])

  if (!state) return null

  return (
    <div className="min-h-screen flex flex-col pb-24">
      <StarsBg />

      <div className="max-w-md mx-auto w-full px-4 pt-8 flex flex-col gap-5">
        <div>
          <p
            className="text-[9px] text-poke-yellow/70 uppercase tracking-widest"
            style={{ fontFamily: '"Press Start 2P", monospace' }}
          >
            Book 1
          </p>
          <h1
            className="text-white text-sm mt-1 leading-relaxed"
            style={{ fontFamily: '"Press Start 2P", monospace' }}
          >
            ASH&apos;S BIG<br />CHALLENGE
          </h1>
        </div>

        <div className="flex flex-col gap-3">
          {ALL_CHAPTERS.map((chapter) => {
            const progress = state.chapterProgress[chapter.id]
            const isUnlocked = progress?.unlocked ?? false
            const isCompleted = progress?.completed ?? false

            return (
              <div
                key={chapter.id}
                className={`
                  game-card flex items-center gap-4 transition-all
                  ${isUnlocked
                    ? 'cursor-pointer hover:border-poke-yellow/40'
                    : 'opacity-50 cursor-not-allowed'}
                  ${isCompleted ? 'border-poke-green/50 bg-poke-green/5' : ''}
                `}
                onClick={() =>
                  isUnlocked && router.push(`/chapter/${chapter.id}/story`)
                }
              >
                <div className="text-4xl">
                  {isCompleted ? '✅' : isUnlocked ? chapter.emoji : '🔒'}
                </div>
                <div className="flex-1">
                  <p
                    className="text-[8px] text-white/40 uppercase"
                    style={{ fontFamily: '"Press Start 2P", monospace' }}
                  >
                    챕터 {chapter.id}
                  </p>
                  <p className="font-bold text-white mt-0.5">{chapter.title}</p>
                  <p className="text-xs text-white/40 mt-1">
                    {isCompleted
                      ? '🏅 완료'
                      : isUnlocked
                      ? '▶ 플레이 가능'
                      : '🔒 이전 챕터를 완료하세요'}
                  </p>
                </div>
                {isUnlocked && !isCompleted && (
                  <span className="text-poke-yellow text-lg">›</span>
                )}
              </div>
            )
          })}
        </div>

        <PokeButton variant="ghost" fullWidth onClick={() => router.push('/home')}>
          ← 홈으로
        </PokeButton>
      </div>

      <GameNav />
    </div>
  )
}
