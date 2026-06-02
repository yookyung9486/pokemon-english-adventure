'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import StarsBg from '@/components/StarsBg'
import PokeButton from '@/components/PokeButton'
import { STARTERS_INFO } from '@/data/chapter1'
import { getDefaultGameState, saveGameState } from '@/lib/storage'
import type { StarterType } from '@/types'

const STARTERS: StarterType[] = ['pikachu', 'charmander', 'squirtle', 'bulbasaur']

export default function SetupPage() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [selected, setSelected] = useState<StarterType | null>(null)
  const [step, setStep] = useState<'name' | 'starter'>('name')
  const [error, setError] = useState('')

  function handleNameSubmit() {
    if (!name.trim() || name.trim().length < 2) {
      setError('이름을 2글자 이상 입력해주세요!')
      return
    }
    setError('')
    setStep('starter')
  }

  function handleStart() {
    if (!selected) return
    const state = getDefaultGameState(name.trim(), selected)
    saveGameState(state)
    router.push('/home')
  }

  return (
    <div className="min-h-screen flex flex-col pb-6">
      <StarsBg />

      <div className="max-w-md mx-auto w-full px-4 pt-10 flex flex-col gap-6 flex-1">
        {/* Logo */}
        <div className="text-center">
          <p
            className="text-poke-yellow text-xs tracking-widest mb-1"
            style={{ fontFamily: '"Press Start 2P", monospace' }}
          >
            ⚡ POKEMON ⚡
          </p>
          <h1
            className="text-white text-lg leading-relaxed"
            style={{ fontFamily: '"Press Start 2P", monospace' }}
          >
            ENGLISH<br />ADVENTURE
          </h1>
          <p className="text-white/40 text-xs mt-2 font-bold tracking-widest uppercase">
            새 트레이너 시작
          </p>
        </div>

        {step === 'name' ? (
          <div className="flex flex-col gap-5 animate-fade-up">
            <div className="game-card text-center py-8">
              <div className="text-5xl mb-4">🧢</div>
              <h2
                className="text-sm text-white mb-2"
                style={{ fontFamily: '"Press Start 2P", monospace' }}
              >
                트레이너 이름
              </h2>
              <p className="text-white/50 text-sm mb-6">이름을 알려주세요, 트레이너!</p>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleNameSubmit()}
                maxLength={12}
                placeholder="이름을 입력하세요..."
                className="w-full bg-white/10 border-2 border-white/20 rounded-lg px-4 py-3
                           text-white text-center text-lg font-bold placeholder:text-white/30
                           focus:outline-none focus:border-poke-yellow transition-colors"
                autoFocus
              />
              {error && <p className="text-poke-red text-xs mt-2 font-bold">{error}</p>}
            </div>
            <PokeButton variant="yellow" fullWidth onClick={handleNameSubmit}>
              ▶ 다음
            </PokeButton>
          </div>
        ) : (
          <div className="flex flex-col gap-5 animate-fade-up">
            <div className="text-center">
              <h2
                className="text-sm text-white"
                style={{ fontFamily: '"Press Start 2P", monospace' }}
              >
                파트너 선택!
              </h2>
              <p className="text-white/50 text-sm mt-2">첫 번째 파트너 포켓몬을 골라보세요</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {STARTERS.map((id) => {
                const info = STARTERS_INFO[id]
                const isSelected = selected === id
                return (
                  <button
                    key={id}
                    onClick={() => setSelected(id)}
                    className={`
                      game-card text-center py-5 cursor-pointer transition-all duration-200
                      no-tap-highlight select-none
                      ${isSelected
                        ? 'border-2 !border-poke-yellow bg-poke-yellow/10 scale-105'
                        : 'border-2 border-white/10 hover:border-white/30'}
                    `}
                  >
                    <div
                      className={`text-4xl mb-2 ${isSelected ? 'animate-float' : ''}`}
                      style={{ filter: `drop-shadow(0 0 10px ${info.typeColor}88)` }}
                    >
                      {info.emoji}
                    </div>
                    <div className="font-bold text-sm text-white">{info.name}</div>
                    <div
                      className="text-[9px] mt-1 uppercase"
                      style={{
                        color: info.typeColor,
                        fontFamily: '"Press Start 2P", monospace',
                      }}
                    >
                      {info.type}
                    </div>
                    <p className="text-white/40 text-[10px] mt-2 leading-relaxed">
                      {info.description}
                    </p>
                  </button>
                )
              })}
            </div>

            {selected && (
              <div className="game-card border-poke-yellow/40 animate-fade-up">
                <p className="text-white/70 text-sm text-center">
                  <span className="text-poke-yellow font-bold">{STARTERS_INFO[selected].name}</span>
                  {' '}이/가 영어 모험에 함께해요! 🎉
                </p>
              </div>
            )}

            <PokeButton
              variant="yellow"
              fullWidth
              onClick={handleStart}
              disabled={!selected}
            >
              ▶ 모험 시작!
            </PokeButton>

            <button
              onClick={() => setStep('name')}
              className="text-white/30 text-xs text-center hover:text-white/50 transition-colors"
            >
              ← 뒤로
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
