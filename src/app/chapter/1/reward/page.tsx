'use client'
import { useEffect, useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import StarsBg from '@/components/StarsBg'
import XPBar from '@/components/XPBar'
import PokeButton from '@/components/PokeButton'
import { getGameState, saveGameState, addXPAndCoins, updateChapterProgress, unlockChapter } from '@/lib/storage'
import { getSession, syncProgressToSupabase } from '@/lib/auth'
import { CHAPTER_1 } from '@/data/chapter1'
import type { TrainerData } from '@/types'

export default function RewardPage() {
  const router = useRouter()
  const [trainer, setTrainer] = useState<TrainerData | null>(null)
  const confettiRef = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (!getSession()) { router.replace('/login'); return }
    const s = getGameState()
    if (!s) { router.replace('/login'); return }

    const ch = s.chapterProgress[1]

    if (!ch?.completed) {
      const { xp, coins } = CHAPTER_1.rewards
      addXPAndCoins(xp, coins)
      updateChapterProgress(1, { completed: true, xpEarned: xp })
      unlockChapter(2)

      const latest = getGameState()
      if (latest) {
        const badgeId = CHAPTER_1.rewards.badge.id
        if (!latest.trainer.badges.includes(badgeId)) {
          latest.trainer.badges = [...latest.trainer.badges, badgeId]
          saveGameState(latest)
        }
        setTrainer(latest.trainer)

        // Sync to Supabase
        const session = getSession()
        if (session) {
          syncProgressToSupabase(session.trainerId, latest.trainer, latest.chapterProgress)
        }
      }
    } else {
      setTrainer(s.trainer)
    }

    const t = setTimeout(() => setShow(true), 100)
    spawnConfetti()
    return () => clearTimeout(t)
  }, [router])

  function spawnConfetti() {
    const colors = ['#FFCB05', '#FF6B6B', '#4FC3F7', '#81C784', '#CE93D8', '#FF8A65']
    for (let i = 0; i < 50; i++) {
      setTimeout(() => {
        const c = document.createElement('div')
        const size = 6 + Math.random() * 8
        c.style.cssText = `
          position:fixed;top:0;
          left:${Math.random() * 100}vw;
          width:${size}px;height:${size}px;
          background:${colors[Math.floor(Math.random() * colors.length)]};
          border-radius:${Math.random() > 0.5 ? '50%' : '2px'};
          animation:confetti-fall ${2 + Math.random() * 2}s ease-in forwards;
          animation-delay:${Math.random() * 0.5}s;
          pointer-events:none;z-index:200;
        `
        document.body.appendChild(c)
        setTimeout(() => c.remove(), 3500)
      }, i * 40)
    }
  }

  if (!trainer) return null

  const { rewards } = CHAPTER_1

  return (
    <div className="min-h-screen flex flex-col pb-8">
      <StarsBg />
      <div ref={confettiRef} className="pointer-events-none" />

      <div className="max-w-md mx-auto w-full px-4 pt-8 flex flex-col gap-5 items-center text-center">
        {/* Banner */}
        <div>
          <p
            className="text-poke-yellow text-[9px] tracking-widest"
            style={{ fontFamily: '"Press Start 2P", monospace' }}
          >
            챕터 1 완료!
          </p>
          <h1
            className="text-white text-base mt-2 leading-relaxed"
            style={{ fontFamily: '"Press Start 2P", monospace' }}
          >
            A NEW<br />JOURNEY
          </h1>
        </div>

        {/* Celebration emoji */}
        <div
          className="text-7xl animate-float"
          style={{ filter: 'drop-shadow(0 0 25px rgba(255,203,5,0.7))' }}
        >
          ⚡
        </div>
        <p className="text-poke-yellow font-black text-lg">잘했어요! 최고예요! ⭐</p>

        {/* Badge */}
        <div>
          <p
            className="text-[9px] text-white/40 mb-4 tracking-widest"
            style={{ fontFamily: '"Press Start 2P", monospace' }}
          >
            새 배지 획득!
          </p>
          <div
            className={`w-28 h-28 rounded-full mx-auto flex items-center justify-center text-5xl
                         border-4 border-white transition-all duration-700 ${
                           show ? 'animate-bounce-in' : 'scale-0 opacity-0'
                         }`}
            style={{
              background: 'radial-gradient(circle, #FFCB05, #b8960c)',
              boxShadow: '0 0 30px rgba(255,203,5,0.8), 0 0 60px rgba(255,203,5,0.4)',
            }}
          >
            {rewards.badge.emoji}
          </div>
          <p className="text-poke-yellow font-black text-lg mt-4">{rewards.badge.name}</p>
          <p className="text-white/40 text-xs mt-1">{rewards.badge.description}</p>
        </div>

        {/* Reward cards */}
        <div className="grid grid-cols-2 gap-3 w-full">
          {[
            { icon: '⭐', label: 'XP 획득', value: `+${rewards.xp}` },
            { icon: '🪙', label: '코인', value: `+${rewards.coins}` },
          ].map((r) => (
            <div
              key={r.label}
              className="game-card border-poke-yellow/30 py-5"
            >
              <div className="text-3xl mb-2">{r.icon}</div>
              <p className="text-white/50 text-xs mb-1">{r.label}</p>
              <p
                className={`text-poke-yellow text-xl transition-all duration-500 ${
                  show ? 'animate-bounce-in' : 'opacity-0'
                }`}
                style={{ fontFamily: '"Press Start 2P", monospace' }}
              >
                {r.value}
              </p>
            </div>
          ))}
        </div>

        {/* XP Progress */}
        <div className="w-full game-card">
          <p
            className="text-[8px] text-white/40 mb-2"
            style={{ fontFamily: '"Press Start 2P", monospace' }}
          >
            전체 진행 상황
          </p>
          <XPBar xp={trainer.xp} level={trainer.level} />
        </div>

        {/* Score breakdown */}
        <div className="w-full text-left">
          <p
            className="text-[9px] text-poke-yellow mb-3"
            style={{ fontFamily: '"Press Start 2P", monospace' }}
          >
            📊 점수 내역
          </p>
          {[
            { label: '📖 청크 탐험기', xp: '+20 XP' },
            { label: '⚔️ 배틀 퀴즈 (3라운드)', xp: '+30 XP' },
            { label: '🔎 스토리 퀘스트', xp: '+50 XP' },
          ].map((row) => (
            <div
              key={row.label}
              className="flex justify-between px-4 py-2.5 bg-white/5 rounded-xl mb-2 text-sm font-bold"
            >
              <span className="text-white">{row.label}</span>
              <span className="text-poke-green">{row.xp}</span>
            </div>
          ))}
        </div>

        {/* Chapter unlock */}
        <div className="w-full bg-poke-blue/20 border-2 border-poke-blue/50 rounded-xl p-4 text-center">
          <p
            className="text-[9px] text-poke-blue-light mb-1"
            style={{ fontFamily: '"Press Start 2P", monospace' }}
          >
            잠금 해제!
          </p>
          <p className="font-bold text-white">🔓 챕터 2가 열렸어요!</p>
        </div>

        {/* Buttons */}
        <div className="w-full flex flex-col gap-3">
          <PokeButton variant="yellow" fullWidth onClick={() => router.push('/home')}>
            🏠 홈으로
          </PokeButton>
          <PokeButton variant="blue" fullWidth onClick={() => router.push('/chapters')}>
            📖 챕터 맵 보기
          </PokeButton>
        </div>

        <p className="text-white/30 text-xs pb-4">
          ⚡ 포켓몬 마스터가 되는 길을 달리고 있어요! ⚡
        </p>
      </div>
    </div>
  )
}
