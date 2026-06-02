'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import StarsBg from '@/components/StarsBg'
import PokeButton from '@/components/PokeButton'
import { loginTrainer } from '@/lib/auth'
import { getDefaultGameState, saveGameState } from '@/lib/storage'
import type { TrainerData, ChapterProgressItem } from '@/types'

export default function LoginPage() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogin() {
    if (!name.trim() || !password) {
      setError('이름과 비밀번호를 입력해주세요!')
      return
    }
    setLoading(true)
    setError('')
    const result = await loginTrainer(name.trim(), password)
    if (result.error) {
      setError(result.error)
      setLoading(false)
      return
    }
    // Save server data to localStorage for fast access
    const d = result.data as Record<string, unknown>
    const trainer: TrainerData = {
      name: d.name as string,
      starter: d.starter as TrainerData['starter'],
      xp: d.xp as number,
      coins: d.coins as number,
      level: d.level as number,
      hp: d.hp as number,
      maxHp: d.max_hp as number,
      badges: d.badges as string[],
    }
    const chapterProgress = d.chapter_progress as Record<number, ChapterProgressItem>
    const state = getDefaultGameState(trainer.name, trainer.starter)
    state.trainer = trainer
    state.chapterProgress = chapterProgress
    saveGameState(state)
    router.replace('/home')
  }

  return (
    <div className="min-h-screen flex flex-col">
      <StarsBg />
      <div className="max-w-md mx-auto w-full px-4 pt-16 flex flex-col gap-6">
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
        </div>

        {/* Login card */}
        <div className="game-card flex flex-col gap-4 py-8 px-6">
          <div className="text-center mb-2">
            <div className="text-5xl mb-3">🧢</div>
            <h2
              className="text-white text-sm"
              style={{ fontFamily: '"Press Start 2P", monospace' }}
            >
              로그인
            </h2>
            <p className="text-white/40 text-xs mt-2">트레이너 이름과 비밀번호를 입력하세요</p>
          </div>

          <div className="flex flex-col gap-3">
            <div>
              <label className="text-white/50 text-xs font-bold mb-1.5 block">트레이너 이름</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                placeholder="이름 입력..."
                maxLength={12}
                className="w-full bg-white/10 border-2 border-white/20 rounded-lg px-4 py-3
                           text-white font-bold placeholder:text-white/30
                           focus:outline-none focus:border-poke-yellow transition-colors"
                autoFocus
              />
            </div>
            <div>
              <label className="text-white/50 text-xs font-bold mb-1.5 block">비밀번호</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                placeholder="비밀번호 입력..."
                className="w-full bg-white/10 border-2 border-white/20 rounded-lg px-4 py-3
                           text-white font-bold placeholder:text-white/30
                           focus:outline-none focus:border-poke-yellow transition-colors"
              />
            </div>
          </div>

          {error && (
            <div className="bg-poke-red/20 border border-poke-red/50 rounded-lg px-4 py-2.5">
              <p className="text-poke-red text-xs font-bold text-center">{error}</p>
            </div>
          )}

          <PokeButton
            variant="yellow"
            fullWidth
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? '로그인 중...' : '▶ 로그인'}
          </PokeButton>
        </div>

        {/* Register link */}
        <div className="text-center">
          <p className="text-white/40 text-xs mb-3">처음 오셨나요?</p>
          <PokeButton variant="ghost" onClick={() => router.push('/setup')}>
            새 트레이너 등록
          </PokeButton>
        </div>

        <p className="text-center text-white/20 text-[10px] pb-8">
          💡 처음 비밀번호는 1111이에요
        </p>
      </div>
    </div>
  )
}
