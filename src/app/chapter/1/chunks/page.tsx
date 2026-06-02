'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import StarsBg from '@/components/StarsBg'
import PokeButton from '@/components/PokeButton'
import { getGameState, updateChapterProgress } from '@/lib/storage'
import { getSession } from '@/lib/auth'
import { CHAPTER_1 } from '@/data/chapter1'

export default function ChunksPage() {
  const router = useRouter()
  const [ready, setReady] = useState(false)
  const [expanded, setExpanded] = useState<number | null>(null)
  const [explored, setExplored] = useState<Set<number>>(new Set())

  useEffect(() => {
    if (!getSession()) { router.replace('/login'); return }
    const s = getGameState()
    if (!s) { router.replace('/login'); return }
    setReady(true)
  }, [router])

  function toggle(id: number) {
    setExpanded((prev) => (prev === id ? null : id))
    setExplored((prev) => new Set(Array.from(prev).concat(id)))
  }

  function handleReady() {
    updateChapterProgress(1, { chunksCompleted: true })
    router.push('/chapter/1/battle')
  }

  if (!ready) return null

  const { keySentences, wordSpotlight } = CHAPTER_1

  return (
    <div className="min-h-screen flex flex-col pb-8">
      <StarsBg />

      <div className="max-w-md mx-auto w-full px-4 pt-6 flex flex-col gap-5">
        {/* Header */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push('/chapter/1/story')}
            className="text-white/40 hover:text-white text-lg no-tap-highlight"
          >
            ‹
          </button>
          <div>
            <p
              className="text-[8px] text-poke-yellow/70"
              style={{ fontFamily: '"Press Start 2P", monospace' }}
            >
              챕터 1 · 핵심 문장
            </p>
            <h1
              className="text-white text-sm"
              style={{ fontFamily: '"Press Start 2P", monospace' }}
            >
              청크 탐험기
            </h1>
          </div>
        </div>

        <p className="text-white/50 text-sm font-bold">
          👆 문장을 탭해서 청크로 나눠봐요!
        </p>

        {/* Progress dots */}
        <div className="flex items-center gap-2">
          {keySentences.map((s) => (
            <div
              key={s.id}
              className={`w-3 h-3 rounded-full border-2 transition-all ${
                explored.has(s.id)
                  ? 'bg-poke-green border-poke-green shadow-[0_0_6px_#4CAF50]'
                  : expanded === s.id
                  ? 'border-poke-yellow shadow-[0_0_6px_#FFCB05]'
                  : 'border-white/20'
              }`}
            />
          ))}
          <span className="text-white/40 text-xs ml-auto font-bold">
            {explored.size} / {keySentences.length}
          </span>
        </div>

        {/* Sentence cards */}
        <div className="flex flex-col gap-3">
          {keySentences.map((sentence) => {
            const isOpen = expanded === sentence.id
            const isDone = explored.has(sentence.id)

            return (
              <div
                key={sentence.id}
                className={`
                  game-card cursor-pointer transition-all duration-200
                  ${isDone ? 'border-poke-green/40 bg-poke-green/5' : ''}
                  ${isOpen && !isDone ? 'border-poke-yellow/40' : ''}
                `}
                onClick={() => toggle(sentence.id)}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`
                      w-7 h-7 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0
                      ${isDone ? 'bg-poke-green text-white' : 'bg-white/10 text-white/50'}
                    `}
                  >
                    {isDone ? '✓' : sentence.id}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm text-white leading-relaxed">
                      {sentence.english}
                    </p>
                    <p className="text-white/40 text-xs mt-1">{sentence.korean}</p>

                    {isOpen && (
                      <div className="mt-3 bg-black/30 rounded-xl p-3 animate-fade-up">
                        <p
                          className="text-[9px] text-poke-yellow mb-3"
                          style={{ fontFamily: '"Press Start 2P", monospace' }}
                        >
                          🔍 청크 분석
                        </p>
                        <div className="flex flex-col gap-2">
                          {sentence.chunks.map((chunk, i) => (
                            <div key={i} className="flex items-start gap-3">
                              <span
                                className="bg-poke-yellow/20 border border-poke-yellow/40
                                           text-poke-yellow text-xs font-bold px-2 py-1
                                           rounded-md whitespace-nowrap flex-shrink-0"
                              >
                                {chunk.text}
                              </span>
                              <span className="text-white/60 text-xs pt-1">{chunk.meaning}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  <span
                    className={`text-white/30 text-sm transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  >
                    ▼
                  </span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Word Spotlight */}
        <div>
          <p
            className="text-[9px] text-poke-yellow mb-3"
            style={{ fontFamily: '"Press Start 2P", monospace' }}
          >
            💡 단어 스포트라이트
          </p>
          <div className="grid grid-cols-2 gap-2">
            {wordSpotlight.map((w) => (
              <div key={w.word} className="game-card py-3 text-center">
                <div className="text-xl mb-1">{w.emoji}</div>
                <p className="font-bold text-poke-yellow text-sm">{w.word}</p>
                <p className="text-white/50 text-xs mt-1">{w.definition}</p>
              </div>
            ))}
          </div>
        </div>

        <PokeButton variant="red" fullWidth onClick={handleReady}>
          ⚔️ 배틀 준비 완료! →
        </PokeButton>
        <PokeButton
          variant="ghost"
          fullWidth
          onClick={() => router.push('/chapter/1/story')}
        >
          ← 스토리로 돌아가기
        </PokeButton>
      </div>
    </div>
  )
}
