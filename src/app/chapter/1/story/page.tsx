'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import StarsBg from '@/components/StarsBg'
import PokeButton from '@/components/PokeButton'
import { getGameState, updateChapterProgress } from '@/lib/storage'
import { getSession } from '@/lib/auth'
import { CHAPTER_1 } from '@/data/chapter1'

export default function StoryPage() {
  const router = useRouter()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!getSession()) { router.replace('/login'); return }
    const s = getGameState()
    if (!s) { router.replace('/login'); return }
    setReady(true)
    updateChapterProgress(1, { storyRead: true })
  }, [router])

  if (!ready) return null

  const { storyLines, missionChunks } = CHAPTER_1

  return (
    <div className="min-h-screen flex flex-col pb-8">
      <StarsBg />

      <div className="max-w-md mx-auto w-full px-4 pt-6 flex flex-col gap-5">
        {/* Header */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push('/chapters')}
            className="text-white/40 hover:text-white text-lg leading-none no-tap-highlight"
          >
            ‹
          </button>
          <div>
            <p
              className="text-[8px] text-poke-yellow/70"
              style={{ fontFamily: '"Press Start 2P", monospace' }}
            >
              챕터 1
            </p>
            <h1
              className="text-white text-sm"
              style={{ fontFamily: '"Press Start 2P", monospace' }}
            >
              A New Journey
            </h1>
          </div>
        </div>

        {/* Scene illustration */}
        <div
          className="rounded-2xl overflow-hidden border-2 border-white/10"
          style={{
            background: 'linear-gradient(180deg, #1a3a6e 0%, #0d1f3c 80%, #2d5016 100%)',
          }}
        >
          <div className="flex items-end justify-center gap-4 px-6 pt-6 pb-4">
            <span className="text-6xl animate-float" style={{ animationDelay: '0.2s' }}>
              🐭
            </span>
            <span className="text-5xl animate-float">{CHAPTER_1.storyEmoji}</span>
            <span className="text-5xl animate-float" style={{ animationDelay: '0.4s' }}>
              ⚡
            </span>
          </div>
          <p className="text-center text-blue-200/70 text-xs italic pb-4 font-bold">
            {CHAPTER_1.storySetting} — 새로운 모험이 시작됩니다...
          </p>
        </div>

        {/* Story snapshot */}
        <div className="dialog-box">
          <p
            className="text-[8px] text-gray-500 mb-3 uppercase"
            style={{ fontFamily: '"Press Start 2P", monospace' }}
          >
            오늘의 이야기
          </p>
          {storyLines.map((line, i) => (
            <p key={i} className="mb-2 text-[13px]">
              {line}
            </p>
          ))}
        </div>

        {/* Today's Mission */}
        <div>
          <p
            className="text-[9px] text-poke-yellow flex items-center gap-2 mb-3"
            style={{ fontFamily: '"Press Start 2P", monospace' }}
          >
            🎯 오늘의 미션
          </p>
          <div className="flex flex-col gap-2">
            {[
              { icon: '📖', label: '핵심 문장 5개 배우기', color: 'border-poke-yellow' },
              { icon: '⚔️', label: '배틀 퀴즈 (3라운드)', color: 'border-poke-red' },
              { icon: '🔎', label: '스토리 퀘스트 (3문제)', color: 'border-poke-green' },
            ].map((m) => (
              <div
                key={m.label}
                className={`flex items-center gap-3 bg-white/5 rounded-xl px-4 py-3 border-l-4 ${m.color}`}
              >
                <span className="text-xl">{m.icon}</span>
                <span className="font-bold text-sm text-white">{m.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Key phrases preview */}
        <div>
          <p
            className="text-[9px] text-white/40 mb-2"
            style={{ fontFamily: '"Press Start 2P", monospace' }}
          >
            오늘의 핵심 표현
          </p>
          <div className="flex flex-wrap gap-2">
            {missionChunks.map((c) => (
              <span
                key={c.id}
                className="bg-poke-yellow/10 border border-poke-yellow/30 text-poke-yellow
                           text-xs font-bold px-3 py-1 rounded-full"
              >
                {c.phrase}
              </span>
            ))}
          </div>
        </div>

        <PokeButton
          variant="yellow"
          fullWidth
          onClick={() => router.push('/chapter/1/chunks')}
        >
          📖 핵심 문장 공부하기 →
        </PokeButton>
        <PokeButton
          variant="ghost"
          fullWidth
          onClick={() => router.push('/chapters')}
        >
          ← 챕터 목록으로
        </PokeButton>
      </div>
    </div>
  )
}
