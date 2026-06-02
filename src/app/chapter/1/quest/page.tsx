'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import StarsBg from '@/components/StarsBg'
import PokeButton from '@/components/PokeButton'
import { getGameState, updateChapterProgress } from '@/lib/storage'
import { getSession } from '@/lib/auth'
import { CHAPTER_1 } from '@/data/chapter1'

export default function QuestPage() {
  const router = useRouter()
  const [ready, setReady] = useState(false)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>([null, null, null])
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!getSession()) { router.replace('/login'); return }
    const s = getGameState()
    if (!s) { router.replace('/login'); return }
    setReady(true)
  }, [router])

  function handleAnswer(choice: number) {
    const next = [...answers]
    next[questionIndex] = choice
    setAnswers(next)
    if (questionIndex + 1 < CHAPTER_1.storyQuest.length) {
      setTimeout(() => setQuestionIndex((i) => i + 1), 700)
    } else {
      setTimeout(() => setDone(true), 700)
    }
  }

  function handleFinish() {
    const correct = answers.filter(
      (a, i) => a === CHAPTER_1.storyQuest[i].answer
    ).length
    updateChapterProgress(1, { questCompleted: true, questCorrect: correct })
    router.push('/chapter/1/reward')
  }

  if (!ready) return null

  const questions = CHAPTER_1.storyQuest
  const currentQ = questions[questionIndex]
  const correctCount = answers.filter(
    (a, i) => a === questions[i]?.answer
  ).length

  return (
    <div className="min-h-screen flex flex-col pb-8">
      <StarsBg />

      <div className="max-w-md mx-auto w-full px-4 pt-6 flex flex-col gap-5">
        {/* Header */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push('/chapter/1/battle')}
            className="text-white/40 hover:text-white text-lg no-tap-highlight"
          >
            ‹
          </button>
          <div>
            <p
              className="text-[8px] text-poke-yellow/70"
              style={{ fontFamily: '"Press Start 2P", monospace' }}
            >
              챕터 1 · 스토리 퀘스트
            </p>
            <h1
              className="text-white text-sm"
              style={{ fontFamily: '"Press Start 2P", monospace' }}
            >
              읽기 퀘스트
            </h1>
          </div>
          {/* Progress dots */}
          <div className="flex gap-2 ml-auto">
            {questions.map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full border-2 transition-all ${
                  answers[i] !== null
                    ? answers[i] === questions[i].answer
                      ? 'bg-poke-green border-poke-green'
                      : 'bg-poke-red border-poke-red'
                    : i === questionIndex
                    ? 'border-poke-yellow animate-pulse'
                    : 'border-white/20'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Story reminder */}
        <div className="dialog-box text-sm">
          <p
            className="text-[8px] text-gray-500 mb-2"
            style={{ fontFamily: '"Press Start 2P", monospace' }}
          >
            📖 스토리 다시 보기
          </p>
          {CHAPTER_1.storyLines.map((line, i) => (
            <p key={i} className="mb-1.5">
              {line}
            </p>
          ))}
        </div>

        {/* Done state */}
        {done ? (
          <div className="flex flex-col gap-4 animate-fade-up">
            <div className="game-card text-center py-8 border-poke-yellow/40">
              <div className="text-5xl mb-3">🎉</div>
              <p
                className="text-poke-yellow text-xs"
                style={{ fontFamily: '"Press Start 2P", monospace' }}
              >
                퀘스트 완료!
              </p>
              <p className="font-bold text-white mt-3 text-lg">
                {correctCount} / {questions.length} 정답!
              </p>
              <p className="text-white/50 text-sm mt-2">
                {correctCount === 3
                  ? '완벽해요! 최고 트레이너! 🏆'
                  : correctCount >= 2
                  ? '잘했어요! 거의 다 맞혔어요! ⭐'
                  : '다음엔 더 잘할 수 있어요! 💪'}
              </p>

              {/* Answer review */}
              <div className="flex flex-col gap-2 mt-4 text-sm text-left">
                {questions.map((q, i) => {
                  const userAns = answers[i]
                  const correct = userAns === q.answer
                  return (
                    <div
                      key={i}
                      className={`flex items-start gap-2 p-2 rounded-lg ${
                        correct ? 'bg-poke-green/10' : 'bg-poke-red/10'
                      }`}
                    >
                      <span>{correct ? '✅' : '❌'}</span>
                      <div>
                        <p className="font-bold text-white text-xs">{q.question}</p>
                        <p className="text-white/50 text-xs">
                          정답: {q.choices[q.answer]}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
            <PokeButton variant="yellow" fullWidth onClick={handleFinish}>
              🏆 보상 받기! →
            </PokeButton>
          </div>
        ) : (
          /* Active question */
          <div className="flex flex-col gap-4 animate-fade-up" key={questionIndex}>
            <div className="game-card border-poke-yellow/30">
              <p
                className="text-[8px] text-poke-yellow mb-3"
                style={{ fontFamily: '"Press Start 2P", monospace' }}
              >
                문제 {questionIndex + 1} / {questions.length}
              </p>
              <p className="font-black text-white text-base leading-relaxed">
                {currentQ.question}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              {currentQ.choices.map((choice, i) => {
                const selected = answers[questionIndex] !== null
                const isChosen = answers[questionIndex] === i
                const isRight = i === currentQ.answer
                let cls =
                  'border-white/15 bg-white/5 hover:border-poke-yellow/50 hover:bg-poke-yellow/5'
                if (selected && isRight) cls = 'border-poke-green bg-poke-green/20'
                else if (selected && isChosen) cls = 'border-poke-red bg-poke-red/20'
                else if (selected) cls = 'border-white/10 opacity-40'

                return (
                  <button
                    key={i}
                    onClick={() => !selected && handleAnswer(i)}
                    disabled={selected}
                    className={`
                      border-2 rounded-xl px-4 py-4 text-left font-bold text-sm text-white
                      transition-all duration-150 cursor-pointer no-tap-highlight disabled:cursor-default
                      ${cls}
                    `}
                  >
                    <span className="text-white/40 mr-2 text-xs">
                      {['A', 'B', 'C'][i]}.
                    </span>
                    {choice}
                    {selected && isRight && <span className="ml-2">✅</span>}
                    {selected && isChosen && !isRight && <span className="ml-2">❌</span>}
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
