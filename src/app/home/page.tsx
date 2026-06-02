'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import StarsBg from '@/components/StarsBg'
import GameNav from '@/components/GameNav'
import XPBar from '@/components/XPBar'
import PokemonSprite from '@/components/PokemonSprite'
import PokeButton from '@/components/PokeButton'
import { getGameState } from '@/lib/storage'
import { getSession } from '@/lib/auth'
import { STARTERS_INFO } from '@/data/chapter1'
import type { GameState } from '@/types'

export default function HomePage() {
  const router = useRouter()
  const [state, setState] = useState<GameState | null>(null)

  useEffect(() => {
    const session = getSession()
    if (!session) { router.replace('/login'); return }
    const s = getGameState()
    if (!s) { router.replace('/login'); return }
    setState(s)
  }, [router])

  if (!state) return null

  const { trainer } = state
  const info = STARTERS_INFO[trainer.starter]
  const ch1 = state.chapterProgress[1]
  const ch1Completed = ch1?.completed ?? false

  return (
    <div className="min-h-screen flex flex-col pb-24">
      <StarsBg />

      <div className="max-w-md mx-auto w-full px-4 pt-8 flex flex-col gap-5">
        {/* Title */}
        <div>
          <p
            className="text-poke-yellow text-[9px] tracking-widest"
            style={{ fontFamily: '"Press Start 2P", monospace' }}
          >
            ⚡ POKEMON ⚡
          </p>
          <h1
            className="text-white text-base mt-1 leading-relaxed"
            style={{ fontFamily: '"Press Start 2P", monospace' }}
          >
            ENGLISH<br />ADVENTURE
          </h1>
        </div>

        {/* Trainer Card */}
        <div className="pixel-border bg-gradient-to-br from-poke-dark to-poke-darker p-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full border-[12px]
                          border-white/3 translate-x-10 -translate-y-10 pointer-events-none" />
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-poke-dark border-3 border-poke-yellow
                            flex items-center justify-center text-3xl flex-shrink-0
                            shadow-[0_0_15px_rgba(255,203,5,0.3)]">
              🧢
            </div>
            <div className="flex-1 min-w-0">
              <p
                className="text-[9px] text-white/40 uppercase"
                style={{ fontFamily: '"Press Start 2P", monospace' }}
              >
                트레이너
              </p>
              <h2 className="text-xl font-black text-white truncate mt-0.5">{trainer.name}</h2>
              <p className="text-white/40 text-xs">레벨 {trainer.level} 트레이너</p>
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-2 mt-4 flex-wrap">
            {[
              { icon: '⭐', label: 'XP', value: trainer.xp },
              { icon: '🪙', label: '코인', value: trainer.coins },
              { icon: '🏅', label: '배지', value: trainer.badges.length },
            ].map((s) => (
              <div
                key={s.label}
                className="flex items-center gap-2 bg-black/30 border border-white/10
                           rounded-full px-3 py-1.5 text-xs"
              >
                <span>{s.icon}</span>
                <span className="text-white/60">{s.label}</span>
                <span
                  className="text-poke-yellow text-[9px]"
                  style={{ fontFamily: '"Press Start 2P", monospace' }}
                >
                  {s.value.toLocaleString()}
                </span>
              </div>
            ))}
          </div>

          <XPBar xp={trainer.xp} level={trainer.level} className="mt-4" />
        </div>

        {/* Partner Pokemon */}
        <div className="game-card flex items-center gap-5">
          <PokemonSprite starter={trainer.starter} size="md" />
          <div className="flex-1">
            <p
              className="text-[9px] text-white/40 uppercase"
              style={{ fontFamily: '"Press Start 2P", monospace' }}
            >
              파트너
            </p>
            <h3 className="text-lg font-black text-white mt-0.5">{info.name}</h3>
            <p
              className="text-[10px] mt-0.5"
              style={{ color: info.typeColor, fontFamily: '"Press Start 2P", monospace' }}
            >
              {info.type} 타입
            </p>
            <p className="text-white/50 text-xs mt-1">{info.moves[0]} 준비 완료!</p>
          </div>
        </div>

        {/* Today's Quest */}
        <div className="bg-poke-yellow/8 border-2 border-poke-yellow/30 rounded-xl p-4 flex items-center gap-4">
          <div className="text-4xl">{ch1Completed ? '✅' : '📚'}</div>
          <div className="flex-1">
            <p
              className="text-[9px] text-poke-yellow uppercase"
              style={{ fontFamily: '"Press Start 2P", monospace' }}
            >
              {ch1Completed ? '완료!' : '오늘의 퀘스트'}
            </p>
            <p className="font-bold text-sm text-white mt-1">챕터 1: A New Journey</p>
            <p className="text-white/40 text-xs mt-0.5">
              {ch1Completed
                ? '배지 획득 완료! ⭐'
                : '5개 표현 · 배틀 3라운드 · 배지 1개'}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3">
          <PokeButton
            variant="yellow"
            fullWidth
            onClick={() => router.push(ch1Completed ? '/chapters' : '/chapter/1/story')}
          >
            {ch1Completed ? '▶ 챕터 맵' : '▶ 모험 계속하기'}
          </PokeButton>
          <PokeButton
            variant="ghost"
            fullWidth
            onClick={() => router.push('/chapters')}
          >
            📖 챕터 맵 보기
          </PokeButton>
        </div>
      </div>

      <GameNav />
    </div>
  )
}
