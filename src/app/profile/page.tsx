'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import StarsBg from '@/components/StarsBg'
import GameNav from '@/components/GameNav'
import XPBar from '@/components/XPBar'
import PokemonSprite from '@/components/PokemonSprite'
import PokeButton from '@/components/PokeButton'
import { getGameState, resetGame } from '@/lib/storage'
import { STARTERS_INFO, CHAPTER_1 } from '@/data/chapter1'
import type { GameState } from '@/types'

export default function ProfilePage() {
  const router = useRouter()
  const [state, setState] = useState<GameState | null>(null)
  const [confirmReset, setConfirmReset] = useState(false)

  useEffect(() => {
    const s = getGameState()
    if (!s?.setupComplete) { router.replace('/setup'); return }
    setState(s)
  }, [router])

  function handleReset() {
    if (confirmReset) {
      resetGame()
      router.replace('/setup')
    } else {
      setConfirmReset(true)
      setTimeout(() => setConfirmReset(false), 3000)
    }
  }

  if (!state) return null

  const { trainer } = state
  const info = STARTERS_INFO[trainer.starter]

  return (
    <div className="min-h-screen flex flex-col pb-24">
      <StarsBg />
      <div className="max-w-md mx-auto w-full px-4 pt-8 flex flex-col gap-5">
        <h1
          className="text-white text-sm"
          style={{ fontFamily: '"Press Start 2P", monospace' }}
        >
          트레이너 프로필
        </h1>

        {/* Trainer info */}
        <div className="pixel-border bg-gradient-to-br from-poke-dark to-poke-darker p-5">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-full bg-poke-dark border-3 border-poke-yellow
                            flex items-center justify-center text-3xl">
              🧢
            </div>
            <div>
              <p
                className="text-[8px] text-white/40"
                style={{ fontFamily: '"Press Start 2P", monospace' }}
              >
                트레이너
              </p>
              <h2 className="text-xl font-black text-white">{trainer.name}</h2>
              <p className="text-white/40 text-sm">레벨 {trainer.level}</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 mb-4">
            {[
              { icon: '⭐', label: '총 XP', v: trainer.xp },
              { icon: '🪙', label: '코인', v: trainer.coins },
              { icon: '🏅', label: '배지', v: trainer.badges.length },
            ].map((s) => (
              <div key={s.label} className="bg-black/30 rounded-xl p-3 text-center">
                <div className="text-xl mb-1">{s.icon}</div>
                <div
                  className="text-poke-yellow text-xs"
                  style={{ fontFamily: '"Press Start 2P", monospace' }}
                >
                  {s.v}
                </div>
                <div className="text-white/40 text-[10px] mt-1">{s.label}</div>
              </div>
            ))}
          </div>
          <XPBar xp={trainer.xp} level={trainer.level} />
        </div>

        {/* Partner Pokemon */}
        <div className="game-card flex items-center gap-4">
          <PokemonSprite starter={trainer.starter} size="lg" />
          <div>
            <p
              className="text-[8px] text-white/40"
              style={{ fontFamily: '"Press Start 2P", monospace' }}
            >
              파트너 포켓몬
            </p>
            <h3 className="text-xl font-black text-white mt-0.5">{info.name}</h3>
            <p
              className="text-[9px] mt-1"
              style={{
                color: info.typeColor,
                fontFamily: '"Press Start 2P", monospace',
              }}
            >
              {info.type} 타입
            </p>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {info.moves.map((m) => (
                <span
                  key={m}
                  className="bg-poke-blue/30 border border-poke-blue/50 text-white/70
                             text-[10px] font-bold px-2 py-0.5 rounded-full"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Badges */}
        <div className="game-card">
          <p
            className="text-[9px] text-poke-yellow mb-3"
            style={{ fontFamily: '"Press Start 2P", monospace' }}
          >
            🏅 획득한 배지
          </p>
          {trainer.badges.length === 0 ? (
            <p className="text-white/30 text-sm text-center py-4">
              아직 배지가 없어요. 챕터를 완료해서 배지를 획득해보세요!
            </p>
          ) : (
            <div className="flex flex-wrap gap-3">
              {trainer.badges.includes('new-journey') && (
                <div className="text-center">
                  <div
                    className="w-16 h-16 rounded-full mx-auto flex items-center justify-center text-3xl
                                border-2 border-poke-yellow bg-poke-yellow/10"
                  >
                    {CHAPTER_1.rewards.badge.emoji}
                  </div>
                  <p className="text-white/60 text-[10px] mt-1 font-bold">
                    {CHAPTER_1.rewards.badge.name}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        <PokeButton
          variant={confirmReset ? 'red' : 'ghost'}
          fullWidth
          onClick={handleReset}
        >
          {confirmReset ? '⚠️ 한 번 더 누르면 초기화돼요' : '🔄 게임 초기화'}
        </PokeButton>
      </div>
      <GameNav />
    </div>
  )
}
