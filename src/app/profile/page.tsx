'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import StarsBg from '@/components/StarsBg'
import GameNav from '@/components/GameNav'
import XPBar from '@/components/XPBar'
import PokemonSprite from '@/components/PokemonSprite'
import PokeButton from '@/components/PokeButton'
import { getGameState, resetGame } from '@/lib/storage'
import { getSession, clearSession, changePassword } from '@/lib/auth'
import { STARTERS_INFO, CHAPTER_1 } from '@/data/chapter1'
import type { GameState } from '@/types'

export default function ProfilePage() {
  const router = useRouter()
  const [state, setState] = useState<GameState | null>(null)
  const [confirmReset, setConfirmReset] = useState(false)

  // Password change state
  const [showPwForm, setShowPwForm] = useState(false)
  const [oldPw, setOldPw] = useState('')
  const [newPw, setNewPw] = useState('')
  const [confirmPw, setConfirmPw] = useState('')
  const [pwError, setPwError] = useState('')
  const [pwSuccess, setPwSuccess] = useState(false)
  const [pwLoading, setPwLoading] = useState(false)

  useEffect(() => {
    if (!getSession()) { router.replace('/login'); return }
    const s = getGameState()
    if (!s) { router.replace('/login'); return }
    setState(s)
  }, [router])

  function handleLogout() {
    clearSession()
    resetGame()
    router.replace('/login')
  }

  function handleReset() {
    if (confirmReset) {
      clearSession()
      resetGame()
      router.replace('/login')
    } else {
      setConfirmReset(true)
      setTimeout(() => setConfirmReset(false), 3000)
    }
  }

  async function handleChangePassword() {
    setPwError('')
    if (!oldPw || !newPw || !confirmPw) { setPwError('모든 칸을 입력해주세요!'); return }
    if (newPw.length < 4) { setPwError('비밀번호는 4자리 이상이어야 해요!'); return }
    if (newPw !== confirmPw) { setPwError('새 비밀번호가 일치하지 않아요!'); return }
    const session = getSession()
    if (!session) return
    setPwLoading(true)
    const result = await changePassword(session.trainerId, oldPw, newPw)
    setPwLoading(false)
    if (result.error) { setPwError(result.error); return }
    setPwSuccess(true)
    setOldPw(''); setNewPw(''); setConfirmPw('')
    setTimeout(() => { setPwSuccess(false); setShowPwForm(false) }, 2000)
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

        {/* Change password */}
        <div className="game-card">
          <button
            onClick={() => { setShowPwForm(!showPwForm); setPwError(''); setPwSuccess(false) }}
            className="w-full flex items-center justify-between text-left"
          >
            <p className="text-[9px] text-poke-yellow" style={{ fontFamily: '"Press Start 2P", monospace' }}>🔑 비밀번호 변경</p>
            <span className={`text-white/40 transition-transform ${showPwForm ? 'rotate-180' : ''}`}>▼</span>
          </button>

          {showPwForm && (
            <div className="mt-4 flex flex-col gap-3 animate-fade-up">
              {pwSuccess ? (
                <div className="bg-poke-green/20 border border-poke-green/50 rounded-lg p-3 text-center">
                  <p className="text-poke-green font-bold text-sm">✅ 비밀번호가 변경됐어요!</p>
                </div>
              ) : (
                <>
                  {[
                    { label: '현재 비밀번호', val: oldPw, set: setOldPw, placeholder: '현재 비밀번호' },
                    { label: '새 비밀번호', val: newPw, set: setNewPw, placeholder: '새 비밀번호 (4자리 이상)' },
                    { label: '새 비밀번호 확인', val: confirmPw, set: setConfirmPw, placeholder: '다시 입력' },
                  ].map((field) => (
                    <div key={field.label}>
                      <label className="text-white/50 text-xs font-bold mb-1 block">{field.label}</label>
                      <input
                        type="password"
                        value={field.val}
                        onChange={(e) => field.set(e.target.value)}
                        placeholder={field.placeholder}
                        className="w-full bg-white/10 border-2 border-white/20 rounded-lg px-4 py-2.5
                                   text-white font-bold placeholder:text-white/30
                                   focus:outline-none focus:border-poke-yellow transition-colors text-sm"
                      />
                    </div>
                  ))}
                  {pwError && <p className="text-poke-red text-xs font-bold text-center">{pwError}</p>}
                  <PokeButton variant="blue" fullWidth onClick={handleChangePassword} disabled={pwLoading}>
                    {pwLoading ? '변경 중...' : '비밀번호 변경'}
                  </PokeButton>
                </>
              )}
            </div>
          )}
        </div>

        {/* Logout */}
        <PokeButton variant="ghost" fullWidth onClick={handleLogout}>
          🚪 로그아웃
        </PokeButton>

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
