export type StarterType = 'pikachu' | 'charmander' | 'squirtle' | 'bulbasaur'

export type ButtonVariant = 'yellow' | 'red' | 'blue' | 'green' | 'ghost'

export interface StarterInfo {
  id: StarterType
  name: string
  emoji: string
  type: string
  typeColor: string
  bgGradient: string
  ringColor: string
  moves: string[]
  description: string
  attackEmoji: string
}

export interface TrainerData {
  name: string
  starter: StarterType
  xp: number
  coins: number
  level: number
  hp: number
  maxHp: number
  badges: string[]
}

export interface ChapterProgressItem {
  unlocked: boolean
  completed: boolean
  storyRead: boolean
  chunksCompleted: boolean
  battleCompleted: boolean
  questCompleted: boolean
  battleCorrect: number
  questCorrect: number
  xpEarned: number
}

export interface GameState {
  setupComplete: boolean
  trainer: TrainerData
  chapterProgress: Record<number, ChapterProgressItem>
}

export interface MissionChunk {
  id: number
  phrase: string
  simpleEnglish: string
  emoji: string
}

export interface SentenceChunk {
  text: string
  meaning: string
}

export interface KeySentence {
  id: number
  english: string
  korean: string
  chunks: SentenceChunk[]
}

export interface WordSpotlight {
  word: string
  definition: string
  emoji: string
}

export interface QuizQuestion {
  id: number
  question: string
  choices: string[]
  answer: number
  xpReward: number
  attackName: string
}

export interface QuestQuestion {
  id: number
  question: string
  choices: string[]
  answer: number
}

export interface ChapterBadge {
  id: string
  name: string
  emoji: string
  description: string
}

export interface ChapterRewards {
  xp: number
  coins: number
  badge: ChapterBadge
  unlocksChapter: number
}

export interface ChapterData {
  id: number
  title: string
  bookTitle: string
  storyLines: string[]
  storyEmoji: string
  storySetting: string
  missionChunks: MissionChunk[]
  keySentences: KeySentence[]
  wordSpotlight: WordSpotlight[]
  battleQuiz: QuizQuestion[]
  storyQuest: QuestQuestion[]
  rewards: ChapterRewards
}
