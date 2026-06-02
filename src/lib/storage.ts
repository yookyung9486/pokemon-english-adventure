import type { GameState, TrainerData, ChapterProgressItem, StarterType } from '@/types'

const KEY = 'pokemon_adventure_v1'

export const DEFAULT_CHAPTER_PROGRESS: ChapterProgressItem = {
  unlocked: false,
  completed: false,
  storyRead: false,
  chunksCompleted: false,
  battleCompleted: false,
  questCompleted: false,
  battleCorrect: 0,
  questCorrect: 0,
  xpEarned: 0,
}

export function getDefaultGameState(name: string, starter: StarterType): GameState {
  return {
    setupComplete: true,
    trainer: {
      name,
      starter,
      xp: 0,
      coins: 0,
      level: 1,
      hp: 100,
      maxHp: 100,
      badges: [],
    },
    chapterProgress: {
      1: { ...DEFAULT_CHAPTER_PROGRESS, unlocked: true },
      2: { ...DEFAULT_CHAPTER_PROGRESS },
      3: { ...DEFAULT_CHAPTER_PROGRESS },
      4: { ...DEFAULT_CHAPTER_PROGRESS },
    },
  }
}

export function getGameState(): GameState | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as GameState) : null
  } catch {
    return null
  }
}

export function saveGameState(state: GameState): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(KEY, JSON.stringify(state))
}

export function isSetupComplete(): boolean {
  const state = getGameState()
  return state?.setupComplete ?? false
}

export function updateTrainer(updates: Partial<TrainerData>): void {
  const state = getGameState()
  if (!state) return
  state.trainer = { ...state.trainer, ...updates }
  saveGameState(state)
}

export function addXPAndCoins(xp: number, coins: number): TrainerData {
  const state = getGameState()
  if (!state) throw new Error('No game state')
  const trainer = state.trainer
  const newXp = trainer.xp + xp
  const newCoins = trainer.coins + coins
  const newLevel = Math.floor(newXp / 200) + 1
  const updated: TrainerData = { ...trainer, xp: newXp, coins: newCoins, level: newLevel }
  state.trainer = updated
  saveGameState(state)
  return updated
}

export function updateChapterProgress(
  chapterId: number,
  updates: Partial<ChapterProgressItem>
): void {
  const state = getGameState()
  if (!state) return
  state.chapterProgress[chapterId] = {
    ...(state.chapterProgress[chapterId] ?? { ...DEFAULT_CHAPTER_PROGRESS }),
    ...updates,
  }
  saveGameState(state)
}

export function unlockChapter(chapterId: number): void {
  updateChapterProgress(chapterId, { unlocked: true })
}

export function resetGame(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(KEY)
}
