'use client'
import { useEffect, useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import StarsBg from '@/components/StarsBg'
import HPBar from '@/components/HPBar'
import PokeButton from '@/components/PokeButton'
import { getGameState, updateChapterProgress, addXPAndCoins } from '@/lib/storage'
import { getSession } from '@/lib/auth'
import { CHAPTER_1, STARTERS_INFO } from '@/data/chapter1'
import type { StarterType } from '@/types'

type BattlePhase = 'question' | 'player-attack' | 'enemy-attack' | 'end'

export default function BattlePage() {
  const router = useRouter()
  const [starter, setStarter] = useState<StarterType>('pikachu')
  const [questionIndex, setQuestionIndex] = useState(0)
  const [playerHp, setPlayerHp] = useState(100)
  const [enemyHp, setEnemyHp] = useState(100)
  const [phase, setPhase] = useState<BattlePhase>('question')
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [wasCorrect, setWasCorrect] = useState(false)
  const [message, setMessage] = useState('')
  const [xpGained, setXpGained] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [playerAnim, setPlayerAnim] = useState('')
  const [enemyAnim, setEnemyAnim] = useState('')
  const [showXpFloat, setShowXpFloat] = useState(false)

  const questions = CHAPTER_1.battleQuiz

  useEffect(() => {
    if (!getSession()) { router.replace('/login'); return }
    const s = getGameState()
    if (!s) { router.replace('/login'); return }
    setStarter(s.trainer.starter)
  }, [router])

  const advance = useCallback(() => {
    if (questionIndex + 1 >= questions.length) {
      setPhase('end')
    } else {
      setQuestionIndex((i) => i + 1)
      setSelectedAnswer(null)
      setPhase('question')
      setMessage('')
      setShowXpFloat(false)
    }
  }, [questionIndex, questions.length])

  const handleAnswer = useCallback(
    (choiceIndex: number) => {
      if (phase !== 'question') return
      const q = questions[questionIndex]
      const correct = choiceIndex === q.answer
      setSelectedAnswer(choiceIndex)
      setWasCorrect(correct)

      if (correct) {
        setPhase('player-attack')
        setPlayerAnim('animate-attack-right')
        setMessage(`${STARTERS_INFO[starter].name}의 ${q.attackName}!`)
        setTimeout(() => {
          setPlayerAnim('')
          setEnemyAnim('animate-shake')
          setEnemyHp((hp) => Math.max(0, hp - 34))
          setXpGained((x) => x + q.xpReward)
          setCorrectCount((c) => c + 1)
          setShowXpFloat(true)
          setTimeout(() => {
            setEnemyAnim('')
            setTimeout(advance, 600)
          }, 700)
        }, 500)
      } else {
        setPhase('enemy-attack')
        setEnemyAnim('animate-attack-left')
        setMessage('워드몬의 혼란 공격! 😵')
        setTimeout(() => {
          setEnemyAnim('')
          setPlayerAnim('animate-shake')
          setPlayerHp((hp) => Math.max(0, hp - 20))
          setTimeout(() => {
            setPlayerAnim('')
            setTimeout(advance, 600)
          }, 700)
        }, 500)
      }
    },
    [phase, questionIndex, questions, starter, advance]
  )

  function handleContinue() {
    addXPAndCoins(xpGained, 0)
    updateChapterProgress(1, {
      battleCompleted: true,
      battleCorrect: correctCount,
    })
    router.push('/chapter/1/quest')
  }

  const info = STARTERS_INFO[starter]
  const currentQ = questions[questionIndex]
  const isBattleEnd = phase === 'end'

  return (
    <div className="min-h-screen flex flex-col pb-8">
      <StarsBg />

      <div className="max-w-md mx-auto w-full px-4 pt-4 flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push('/chapter/1/chunks')}
            className="text-white/40 hover:text-white text-lg no-tap-highlight"
          >
            ‹
          </button>
          <div>
            <p
              className="text-[8px] text-poke-yellow/70"
              style={{ fontFamily: '"Press Start 2P", monospace' }}
            >
              챕터 1 · 배틀 퀴즈
            </p>
          </div>
          {/* Question dots */}
          <div className="flex gap-2 ml-auto">
            {questions.map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full border-2 transition-all ${
                  i < questionIndex
                    ? 'bg-poke-green border-poke-green'
                    : i === questionIndex
                    ? 'border-poke-yellow animate-pulse'
                    : 'border-white/20'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Battle Arena */}
        <div
          className="rounded-2xl overflow-hidden border-2 border-white/10 relative"
          style={{
            background: 'linear-gradient(180deg, #1a3a6e 0%, #2d5016 100%)',
            minHeight: '220px',
          }}
        >
          {/* Ground line */}
          <div className="absolute bottom-14 left-0 right-0 h-px bg-white/15" />

          {/* Enemy HP (top-left) */}
          <div className="absolute top-4 left-4">
            <div className="bg-black/60 rounded-xl px-3 py-2 border border-white/15 min-w-[140px]">
              <div className="flex justify-between items-center mb-1">
                <span className="text-white text-[11px] font-black">WORD-MON</span>
                <span
                  className="text-poke-yellow text-[7px]"
                  style={{ fontFamily: '"Press Start 2P", monospace' }}
                >
                  Lv.5
                </span>
              </div>
              <HPBar hp={enemyHp} maxHp={100} />
              <p className="text-white/40 text-[9px] mt-1">{enemyHp}/100</p>
            </div>
          </div>

          {/* Enemy sprite (top-right) */}
          <div
            className={`absolute top-4 right-6 text-6xl ${enemyAnim}`}
            style={{ filter: 'drop-shadow(0 0 12px rgba(229,57,53,0.6))' }}
          >
            👾
          </div>

          {/* XP float */}
          {showXpFloat && (
            <div
              className="absolute top-16 right-12 text-poke-yellow font-black text-lg animate-xp-float pointer-events-none"
              style={{ fontFamily: '"Press Start 2P", monospace' }}
            >
              +{currentQ?.xpReward ?? 10} XP!
            </div>
          )}

          {/* Player sprite (bottom-left) */}
          <div
            className={`absolute bottom-16 left-6 text-5xl ${playerAnim}`}
            style={{ filter: `drop-shadow(0 0 16px ${info.typeColor}88)` }}
          >
            {info.emoji}
          </div>

          {/* Player HP (bottom-right) */}
          <div className="absolute bottom-4 right-4">
            <div className="bg-black/60 rounded-xl px-3 py-2 border border-white/15 min-w-[140px]">
              <div className="flex justify-between items-center mb-1">
                <span className="text-white text-[11px] font-black">
                  {info.name.toUpperCase()}
                </span>
                <span
                  className="text-poke-yellow text-[7px]"
                  style={{ fontFamily: '"Press Start 2P", monospace' }}
                >
                  Lv.5
                </span>
              </div>
              <HPBar hp={playerHp} maxHp={100} />
              <p className="text-white/40 text-[9px] mt-1">{playerHp}/100</p>
            </div>
          </div>
        </div>

        {/* Battle End */}
        {isBattleEnd ? (
          <div className="animate-fade-up flex flex-col gap-3">
            <div className="game-card text-center py-6 border-poke-yellow/40">
              <div className="text-4xl mb-3">
                {correctCount === 3 ? '🏆' : correctCount >= 2 ? '⭐' : '💪'}
              </div>
              <p
                className="text-poke-yellow text-xs"
                style={{ fontFamily: '"Press Start 2P", monospace' }}
              >
                배틀 완료!
              </p>
              <p className="font-bold text-white mt-2 text-lg">
                {correctCount}/3 정답 — +{xpGained} XP 획득!
              </p>
              {correctCount === 3 && (
                <p className="text-poke-yellow text-sm mt-1">완벽한 점수! 🎉</p>
              )}
              {correctCount < 3 && (
                <p className="text-white/50 text-sm mt-1">다음엔 더 잘할 수 있어요! 💪</p>
              )}
            </div>
            <PokeButton variant="yellow" fullWidth onClick={handleContinue}>
              ▶ 스토리 퀘스트 →
            </PokeButton>
          </div>
        ) : (
          <>
            {/* Battle message */}
            {message && (
              <div
                className={`dialog-box text-sm ${
                  wasCorrect ? 'border-poke-green' : 'border-poke-red'
                }`}
              >
                <p>{message}</p>
                {wasCorrect ? (
                  <p className="text-poke-green font-black mt-1">정답! +{questions[questionIndex]?.xpReward ?? 10} XP ⭐</p>
                ) : (
                  <p className="text-poke-red font-black mt-1">아쉬워요! 다음엔 더 잘할 수 있어요! 💪</p>
                )}
              </div>
            )}

            {/* Question */}
            {!message && (
              <div className="dialog-box">
                <p
                  className="text-[8px] text-gray-500 mb-2"
                  style={{ fontFamily: '"Press Start 2P", monospace' }}
                >
                  문제 {questionIndex + 1}/3 · +{currentQ.xpReward} XP
                </p>
                <p className="text-[15px] font-black">{currentQ.question}</p>
              </div>
            )}

            {/* Answer choices */}
            <div className="grid grid-cols-2 gap-2">
              {currentQ.choices.map((choice, i) => {
                const isSelected = selectedAnswer === i
                const showResult = selectedAnswer !== null
                const isRight = i === currentQ.answer
                let cls =
                  'bg-white/8 border-white/15 hover:bg-poke-yellow/10 hover:border-poke-yellow/40'
                if (showResult && isRight)
                  cls = 'bg-poke-green/30 border-poke-green'
                else if (showResult && isSelected && !isRight)
                  cls = 'bg-poke-red/30 border-poke-red'
                else if (showResult)
                  cls = 'bg-white/5 border-white/10 opacity-50'

                return (
                  <button
                    key={i}
                    onClick={() => handleAnswer(i)}
                    disabled={selectedAnswer !== null}
                    className={`
                      border-2 rounded-xl px-4 py-3 text-left font-bold text-sm text-white
                      transition-all duration-150 cursor-pointer no-tap-highlight
                      disabled:cursor-not-allowed
                      ${cls}
                    `}
                  >
                    <span className="text-white/40 text-xs mr-2">
                      {['A', 'B', 'C', 'D'][i]}.
                    </span>
                    {choice}
                  </button>
                )
              })}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
