# Pokemon English Adventure — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a fully working Next.js 15 web app that teaches English reading comprehension to 10-year-olds through Pokemon-themed gameplay with story → chunk → battle → quest → reward flow.

**Architecture:** Client-only Next.js 15 App Router with all state persisted to LocalStorage. No backend. Each screen is a `'use client'` page component that reads/writes game state via a `storage.ts` utility. Navigation is handled by `useRouter` from `next/navigation`.

**Tech Stack:** Next.js 15, TypeScript, Tailwind CSS 3, Google Fonts (Press Start 2P + Nunito), LocalStorage, No backend.

---

## File Map

| File | Responsibility |
|---|---|
| `package.json` | Dependencies — Next 15, React 18, Tailwind 3 |
| `next.config.ts` | Minimal Next.js config |
| `tailwind.config.ts` | Custom Pokemon colors, pixel font, animation keyframes |
| `tsconfig.json` | Standard Next.js TS config with path aliases |
| `postcss.config.mjs` | Tailwind + autoprefixer |
| `src/app/globals.css` | Google Font import, Tailwind directives, CSS keyframes |
| `src/app/layout.tsx` | Root layout — dark background, font class |
| `src/types/index.ts` | All shared TypeScript interfaces |
| `src/data/chapter1.ts` | All Chapter 1 content: story, chunks, sentences, quiz, quest, rewards |
| `src/lib/storage.ts` | LocalStorage read/write helpers — `getGameState`, `saveGameState`, `resetGame` |
| `src/components/StarsBg.tsx` | Animated starfield background div |
| `src/components/GameNav.tsx` | Bottom navigation bar (Home / Chapters / Profile / Collection) |
| `src/components/XPBar.tsx` | XP progress bar with label |
| `src/components/HPBar.tsx` | HP bar that changes color at low HP |
| `src/components/PokeButton.tsx` | Styled button variants (yellow / red / blue / ghost) |
| `src/components/PokemonSprite.tsx` | Pokemon emoji display with float animation, color ring |
| `src/app/page.tsx` | Root redirect: → `/setup` or `/home` based on localStorage |
| `src/app/setup/page.tsx` | Trainer name input + 4 starter Pokemon selection cards |
| `src/app/home/page.tsx` | Trainer card, XP bar, starter Pokemon, "Continue Journey" CTA |
| `src/app/chapters/page.tsx` | Chapter map — Chapter 1 unlocked, Chapters 2-4 locked |
| `src/app/chapter/1/story/page.tsx` | Story snapshot + mission chunk list |
| `src/app/chapter/1/chunks/page.tsx` | 5 key sentences with expandable chunk breakdowns + Korean translations |
| `src/app/chapter/1/battle/page.tsx` | Pokemon battle UI — 3 quiz questions with HP bars + attack animations |
| `src/app/chapter/1/quest/page.tsx` | Story quest — 3 comprehension questions (card style, no battle UI) |
| `src/app/chapter/1/reward/page.tsx` | Reward screen — XP/coins, badge, confetti, chapter unlock |
| `src/app/profile/page.tsx` | Trainer stats, Pokemon detail, badges earned list |
| `src/app/collection/page.tsx` | 4 Pokemon cards — owned starter highlighted, others silhouetted |

---

## Task 1: Project Scaffold

**Files:**
- Create: `pokemon-english-adventure/package.json`
- Create: `pokemon-english-adventure/next.config.ts`
- Create: `pokemon-english-adventure/tsconfig.json`
- Create: `pokemon-english-adventure/postcss.config.mjs`

- [ ] **Step 1: Create package.json**

```json
{
  "name": "pokemon-english-adventure",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "^15.1.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0"
  },
  "devDependencies": {
    "@types/node": "^20",
    "@types/react": "^18",
    "@types/react-dom": "^18",
    "typescript": "^5",
    "tailwindcss": "^3.4.1",
    "postcss": "^8",
    "autoprefixer": "^10.0.1",
    "eslint": "^8",
    "eslint-config-next": "^15.1.0"
  }
}
```

- [ ] **Step 2: Create next.config.ts**

```typescript
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
}

export default nextConfig
```

- [ ] **Step 3: Create tsconfig.json**

```json
{
  "compilerOptions": {
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./src/*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 4: Create postcss.config.mjs**

```javascript
const config = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
export default config
```

---

## Task 2: Tailwind Config + Global Styles

**Files:**
- Create: `tailwind.config.ts`
- Create: `src/app/globals.css`

- [ ] **Step 1: Create tailwind.config.ts**

```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'poke-yellow': '#FFCB05',
        'poke-yellow-dark': '#c9a004',
        'poke-blue': '#3B4CCA',
        'poke-blue-light': '#5a6fd8',
        'poke-red': '#CC0000',
        'poke-red-dark': '#9a0000',
        'poke-dark': '#1a1a2e',
        'poke-darker': '#0f0f1a',
        'poke-green': '#4CAF50',
        'poke-green-dark': '#2e7d32',
        'poke-purple': '#7b1fa2',
        'poke-card': 'rgba(255,255,255,0.06)',
        'poke-card-border': 'rgba(255,255,255,0.12)',
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
        game: ['Nunito', 'sans-serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'float-fast': 'float 2s ease-in-out infinite',
        'attack-right': 'attackRight 0.5s ease-in-out',
        'attack-left': 'attackLeft 0.5s ease-in-out',
        'shake': 'shake 0.4s ease-in-out',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
        'bounce-in': 'bounceIn 0.5s cubic-bezier(0.68,-0.55,0.27,1.55) forwards',
        'fade-up': 'fadeUp 0.35s ease-out forwards',
        'xp-float': 'xpFloat 1.2s ease-out forwards',
        'confetti-fall': 'confettiFall 3s ease-in forwards',
        'twinkle': 'twinkle 3s ease-in-out infinite alternate',
        'slide-in': 'slideIn 0.3s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        attackRight: {
          '0%': { transform: 'translateX(0)' },
          '40%': { transform: 'translateX(28px) scale(1.1)' },
          '100%': { transform: 'translateX(0)' },
        },
        attackLeft: {
          '0%': { transform: 'translateX(0)' },
          '40%': { transform: 'translateX(-28px) scale(1.1)' },
          '100%': { transform: 'translateX(0)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-8px)' },
          '60%': { transform: 'translateX(8px)' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255,203,5,0.5), 0 0 40px rgba(255,203,5,0.2)' },
          '50%': { boxShadow: '0 0 40px rgba(255,203,5,1), 0 0 80px rgba(255,203,5,0.5)' },
        },
        bounceIn: {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '60%': { transform: 'scale(1.15)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        xpFloat: {
          '0%': { opacity: '1', transform: 'translateY(0) scale(1)' },
          '80%': { opacity: '1' },
          '100%': { opacity: '0', transform: 'translateY(-40px) scale(1.2)' },
        },
        confettiFall: {
          '0%': { transform: 'translateY(-10px) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(100vh) rotate(720deg)', opacity: '0' },
        },
        twinkle: {
          '0%': { opacity: '0.2', transform: 'scale(1)' },
          '100%': { opacity: '1', transform: 'scale(1.4)' },
        },
        slideIn: {
          from: { opacity: '0', transform: 'translateX(-12px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
```

- [ ] **Step 2: Create src/app/globals.css**

```css
@import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Nunito:wght@400;700;800;900&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    font-family: 'Nunito', sans-serif;
    -webkit-tap-highlight-color: transparent;
  }
  body {
    background-color: #0f0f1a;
    color: #f5f5f5;
    overflow-x: hidden;
  }
  * {
    box-sizing: border-box;
  }
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: #111; }
  ::-webkit-scrollbar-thumb { background: #FFCB05; border-radius: 3px; }
}

@layer components {
  .pixel-border {
    border: 3px solid #FFCB05;
    border-radius: 12px;
    box-shadow: 0 0 0 2px #0f0f1a, 0 0 20px rgba(255,203,5,0.15);
  }

  .dialog-box {
    background: #f0f0f0;
    color: #111;
    border-radius: 12px;
    padding: 16px 20px;
    border: 4px solid #333;
    box-shadow: inset 0 0 0 2px #fff;
    font-size: 14px;
    line-height: 1.8;
    font-weight: 700;
    position: relative;
  }

  .dialog-box::after {
    content: '▼';
    position: absolute;
    bottom: 8px;
    right: 14px;
    font-size: 11px;
    animation: blink 1s infinite;
    color: #555;
  }

  .game-card {
    background: rgba(255,255,255,0.06);
    border: 2px solid rgba(255,255,255,0.10);
    border-radius: 14px;
    padding: 18px;
    transition: border-color 0.2s, transform 0.15s;
  }

  .game-card:hover {
    border-color: rgba(255,203,5,0.4);
  }
}

@layer utilities {
  .text-shadow-glow {
    text-shadow: 0 0 20px currentColor;
  }
  .no-tap-highlight {
    -webkit-tap-highlight-color: transparent;
  }
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}
```

---

## Task 3: TypeScript Types

**Files:**
- Create: `src/types/index.ts`

- [ ] **Step 1: Write all shared types**

```typescript
// src/types/index.ts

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

// --- Chapter Content Types ---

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
```

---

## Task 4: Chapter 1 Game Data

**Files:**
- Create: `src/data/chapter1.ts`

- [ ] **Step 1: Write all Chapter 1 content**

```typescript
// src/data/chapter1.ts
import type { ChapterData } from '@/types'

export const CHAPTER_1: ChapterData = {
  id: 1,
  title: 'A New Journey',
  bookTitle: "Ash's Big Challenge",
  storyLines: [
    'Ash is starting a new journey.',
    'Professor Oak gives Ash a special mission.',
    'Ash, Misty and Brock head for the Orange Islands.',
    'A new adventure is about to begin.',
  ],
  storyEmoji: '🌅',
  storySetting: 'Pallet Town',
  missionChunks: [
    { id: 1, phrase: 'start a journey', simpleEnglish: 'begin a trip', emoji: '🚀' },
    { id: 2, phrase: 'give a mission', simpleEnglish: 'tell someone a special job', emoji: '📋' },
    { id: 3, phrase: 'head for', simpleEnglish: 'go toward a place', emoji: '🗺️' },
    { id: 4, phrase: "can't wait", simpleEnglish: 'feel very excited', emoji: '⚡' },
    { id: 5, phrase: 'be about to', simpleEnglish: 'going to happen very soon', emoji: '⏰' },
  ],
  keySentences: [
    {
      id: 1,
      english: 'Ash was ready to start a new journey.',
      korean: '애쉬는 새로운 여행을 시작할 준비가 되었다.',
      chunks: [
        { text: 'Ash', meaning: "the main character's name" },
        { text: 'was ready to', meaning: 'had prepared and was able to do something' },
        { text: 'start a new journey', meaning: 'begin a brand new adventure trip' },
      ],
    },
    {
      id: 2,
      english: 'Professor Oak gave Ash a special mission.',
      korean: '오박사는 애쉬에게 특별한 임무를 주었다.',
      chunks: [
        { text: 'Professor Oak', meaning: "Ash's Pokemon mentor and scientist" },
        { text: 'gave Ash', meaning: 'handed or provided something to Ash' },
        { text: 'a special mission', meaning: 'an important and unique job to do' },
      ],
    },
    {
      id: 3,
      english: 'The group headed for the Orange Islands.',
      korean: '일행은 오렌지 제도로 향했다.',
      chunks: [
        { text: 'The group', meaning: 'Ash, Misty, and Brock together' },
        { text: 'headed for', meaning: 'started traveling toward a place' },
        { text: 'the Orange Islands', meaning: 'a warm tropical island region' },
      ],
    },
    {
      id: 4,
      english: "Ash couldn't wait to get there.",
      korean: '애쉬는 빨리 가고 싶었다.',
      chunks: [
        { text: 'Ash', meaning: "the main character's name" },
        { text: "couldn't wait", meaning: 'was very excited and impatient' },
        { text: 'to get there', meaning: 'to arrive at that place' },
      ],
    },
    {
      id: 5,
      english: 'A new adventure was about to begin.',
      korean: '새로운 모험이 시작되려고 했다.',
      chunks: [
        { text: 'A new adventure', meaning: 'an exciting new experience' },
        { text: 'was about to', meaning: 'was going to happen very soon' },
        { text: 'begin', meaning: 'start for the first time' },
      ],
    },
  ],
  wordSpotlight: [
    { word: 'journey', definition: 'a long trip', emoji: '🗺️' },
    { word: 'mission', definition: 'an important job', emoji: '📋' },
    { word: 'adventure', definition: 'an exciting experience', emoji: '⚡' },
    { word: 'island', definition: 'land surrounded by water', emoji: '🏝️' },
    { word: 'professor', definition: 'a teacher with special knowledge', emoji: '👨‍🔬' },
  ],
  battleQuiz: [
    {
      id: 1,
      question: '"head for" means:',
      choices: ['sleep at', 'go toward', 'run away from', 'look for'],
      answer: 1,
      xpReward: 10,
      attackName: 'Thunderbolt',
    },
    {
      id: 2,
      question: '"can\'t wait" means:',
      choices: ['excited', 'angry', 'tired', 'confused'],
      answer: 0,
      xpReward: 10,
      attackName: 'Quick Attack',
    },
    {
      id: 3,
      question: '"mission" means:',
      choices: ['food', 'special job', 'toy', 'place'],
      answer: 1,
      xpReward: 10,
      attackName: 'Thunder Shock',
    },
  ],
  storyQuest: [
    {
      id: 1,
      question: 'Who gave Ash a mission?',
      choices: ['Pikachu', 'Professor Oak', 'Brock'],
      answer: 1,
    },
    {
      id: 2,
      question: 'Where are they going?',
      choices: ['Orange Islands', 'Viridian City', 'Pallet Town'],
      answer: 0,
    },
    {
      id: 3,
      question: 'How did Ash feel?',
      choices: ['Excited', 'Sleepy', 'Sad'],
      answer: 0,
    },
  ],
  rewards: {
    xp: 100,
    coins: 30,
    badge: {
      id: 'new-journey',
      name: 'New Journey Badge',
      emoji: '🌟',
      description: 'Completed Chapter 1: A New Journey',
    },
    unlocksChapter: 2,
  },
}

export const STARTERS_INFO = {
  pikachu: {
    id: 'pikachu' as const,
    name: 'Pikachu',
    emoji: '⚡',
    type: 'Electric',
    typeColor: '#FFCB05',
    bgGradient: 'from-yellow-900/60 to-poke-darker',
    ringColor: 'border-poke-yellow',
    moves: ['Thunder Shock', 'Quick Attack', 'Thunderbolt', 'Electro Ball'],
    description: 'Loves adventures! Shocks enemies with electricity.',
    attackEmoji: '⚡',
  },
  charmander: {
    id: 'charmander' as const,
    name: 'Charmander',
    emoji: '🔥',
    type: 'Fire',
    typeColor: '#FF6D00',
    bgGradient: 'from-orange-900/60 to-poke-darker',
    ringColor: 'border-orange-400',
    moves: ['Ember', 'Scratch', 'Flamethrower', 'Dragon Rage'],
    description: 'Brave and fiery! Burns enemies with hot flames.',
    attackEmoji: '🔥',
  },
  squirtle: {
    id: 'squirtle' as const,
    name: 'Squirtle',
    emoji: '💧',
    type: 'Water',
    typeColor: '#29B6F6',
    bgGradient: 'from-blue-900/60 to-poke-darker',
    ringColor: 'border-blue-400',
    moves: ['Water Gun', 'Tackle', 'Bubble Beam', 'Withdraw'],
    description: 'Cool and collected! Soaks enemies with water.',
    attackEmoji: '💧',
  },
  bulbasaur: {
    id: 'bulbasaur' as const,
    name: 'Bulbasaur',
    emoji: '🌿',
    type: 'Grass',
    typeColor: '#66BB6A',
    bgGradient: 'from-green-900/60 to-poke-darker',
    ringColor: 'border-green-400',
    moves: ['Vine Whip', 'Tackle', 'Razor Leaf', 'Sleep Powder'],
    description: 'Wise and calm! Defeats enemies with nature power.',
    attackEmoji: '🌿',
  },
}

export const ALL_CHAPTERS = [
  { id: 1, title: 'A New Journey', emoji: '🌅', unlocked: true },
  { id: 2, title: 'The First Gym', emoji: '🏟️', unlocked: false },
  { id: 3, title: 'Team Rocket Strikes', emoji: '🚀', unlocked: false },
  { id: 4, title: 'The Orange League', emoji: '🏆', unlocked: false },
]
```

---

## Task 5: LocalStorage Utility

**Files:**
- Create: `src/lib/storage.ts`

- [ ] **Step 1: Write storage helpers**

```typescript
// src/lib/storage.ts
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
```

---

## Task 6: Shared Components

**Files:**
- Create: `src/components/StarsBg.tsx`
- Create: `src/components/GameNav.tsx`
- Create: `src/components/XPBar.tsx`
- Create: `src/components/HPBar.tsx`
- Create: `src/components/PokeButton.tsx`
- Create: `src/components/PokemonSprite.tsx`

- [ ] **Step 1: StarsBg.tsx**

```tsx
// src/components/StarsBg.tsx
'use client'
import { useEffect, useRef } from 'react'

export default function StarsBg() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    for (let i = 0; i < 80; i++) {
      const star = document.createElement('div')
      const size = Math.random() * 2.5 + 1
      star.style.cssText = `
        position:absolute;
        width:${size}px;height:${size}px;
        background:white;border-radius:50%;
        top:${Math.random() * 100}%;left:${Math.random() * 100}%;
        animation:twinkle ${2 + Math.random() * 4}s ease-in-out infinite alternate;
        animation-delay:${Math.random() * 3}s;
        opacity:0.3;
      `
      el.appendChild(star)
    }
    return () => { if (el) el.innerHTML = '' }
  }, [])

  return (
    <div
      ref={ref}
      className="fixed inset-0 -z-10 pointer-events-none"
      style={{ background: 'radial-gradient(ellipse at 20% 50%, #16213e 0%, #0f0f1a 70%)' }}
    />
  )
}
```

- [ ] **Step 2: GameNav.tsx**

```tsx
// src/components/GameNav.tsx
'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  { href: '/home', label: 'Home', icon: '🏠' },
  { href: '/chapters', label: 'Chapters', icon: '📖' },
  { href: '/profile', label: 'Profile', icon: '👤' },
  { href: '/collection', label: 'Pokémon', icon: '🎮' },
]

export default function GameNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-poke-darker border-t-2 border-poke-yellow/30 safe-area-inset-bottom">
      <div className="max-w-md mx-auto flex">
        {navItems.map((item) => {
          const active = pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex-1 flex flex-col items-center py-2.5 gap-1 transition-colors no-tap-highlight ${
                active ? 'text-poke-yellow' : 'text-white/40 hover:text-white/70'
              }`}
            >
              <span className="text-xl leading-none">{item.icon}</span>
              <span
                className="font-pixel text-[6px] leading-none uppercase tracking-wide"
                style={{ fontFamily: '"Press Start 2P", monospace' }}
              >
                {item.label}
              </span>
              {active && (
                <div className="w-1.5 h-1.5 rounded-full bg-poke-yellow mt-0.5" />
              )}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
```

- [ ] **Step 3: XPBar.tsx**

```tsx
// src/components/XPBar.tsx
interface XPBarProps {
  xp: number
  level: number
  showLabel?: boolean
  className?: string
}

export default function XPBar({ xp, level, showLabel = true, className = '' }: XPBarProps) {
  const xpPerLevel = 200
  const currentLevelXp = xp % xpPerLevel
  const percent = Math.min((currentLevelXp / xpPerLevel) * 100, 100)

  return (
    <div className={className}>
      {showLabel && (
        <div className="flex justify-between text-[10px] text-white/50 mb-1.5 font-bold">
          <span>Level {level}</span>
          <span>{currentLevelXp} / {xpPerLevel} XP</span>
        </div>
      )}
      <div className="h-3 rounded-full bg-black/40 border border-white/15 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${percent}%`,
            background: 'linear-gradient(90deg, #43e97b, #38f9d7)',
            boxShadow: '0 0 8px rgba(67,233,123,0.6)',
          }}
        />
      </div>
    </div>
  )
}
```

- [ ] **Step 4: HPBar.tsx**

```tsx
// src/components/HPBar.tsx
interface HPBarProps {
  hp: number
  maxHp: number
  label?: string
  className?: string
}

export default function HPBar({ hp, maxHp, label, className = '' }: HPBarProps) {
  const percent = Math.max(0, Math.min((hp / maxHp) * 100, 100))
  const color =
    percent > 50
      ? 'linear-gradient(90deg, #43e97b, #38f9d7)'
      : percent > 25
      ? 'linear-gradient(90deg, #f7971e, #ffd200)'
      : 'linear-gradient(90deg, #ff416c, #ff4b2b)'

  return (
    <div className={className}>
      {label && (
        <div className="flex justify-between text-[9px] font-bold text-white/70 mb-1">
          <span>{label}</span>
          <span>{hp}/{maxHp}</span>
        </div>
      )}
      <div className="h-3 rounded-full bg-black/60 border border-white/20 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${percent}%`, background: color }}
        />
      </div>
    </div>
  )
}
```

- [ ] **Step 5: PokeButton.tsx**

```tsx
// src/components/PokeButton.tsx
import type { ButtonVariant } from '@/types'

interface PokeButtonProps {
  variant?: ButtonVariant
  children: React.ReactNode
  onClick?: () => void
  disabled?: boolean
  className?: string
  fullWidth?: boolean
}

const STYLES: Record<ButtonVariant, string> = {
  yellow:
    'bg-poke-yellow text-black hover:bg-yellow-300 active:translate-y-0.5 shadow-[0_5px_0_#c9a004] hover:shadow-[0_7px_0_#c9a004] active:shadow-[0_2px_0_#c9a004]',
  red: 'bg-poke-red text-white hover:bg-red-600 active:translate-y-0.5 shadow-[0_5px_0_#9a0000] hover:shadow-[0_7px_0_#9a0000] active:shadow-[0_2px_0_#9a0000]',
  blue: 'bg-poke-blue text-white hover:bg-blue-600 active:translate-y-0.5 shadow-[0_5px_0_#2a3b9e] hover:shadow-[0_7px_0_#2a3b9e] active:shadow-[0_2px_0_#2a3b9e]',
  green:
    'bg-poke-green text-white hover:bg-green-500 active:translate-y-0.5 shadow-[0_5px_0_#2e7d32] hover:shadow-[0_7px_0_#2e7d32] active:shadow-[0_2px_0_#2e7d32]',
  ghost:
    'bg-transparent text-white/50 border-2 border-white/20 hover:border-white/40 hover:text-white/70',
}

export default function PokeButton({
  variant = 'yellow',
  children,
  onClick,
  disabled,
  className = '',
  fullWidth = false,
}: PokeButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        font-pixel text-[10px] tracking-wide uppercase leading-relaxed
        px-6 py-3.5 rounded-lg cursor-pointer transition-all duration-100
        disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none
        no-tap-highlight select-none
        ${STYLES[variant]}
        ${fullWidth ? 'w-full text-center' : ''}
        ${className}
      `}
      style={{ fontFamily: '"Press Start 2P", monospace' }}
    >
      {children}
    </button>
  )
}
```

- [ ] **Step 6: PokemonSprite.tsx**

```tsx
// src/components/PokemonSprite.tsx
import { STARTERS_INFO } from '@/data/chapter1'
import type { StarterType } from '@/types'

interface PokemonSpriteProps {
  starter: StarterType
  size?: 'sm' | 'md' | 'lg' | 'xl'
  animate?: boolean
  className?: string
}

const SIZE_MAP = { sm: 'text-4xl w-14 h-14', md: 'text-5xl w-20 h-20', lg: 'text-6xl w-28 h-28', xl: 'text-7xl w-36 h-36' }

export default function PokemonSprite({ starter, size = 'md', animate = true, className = '' }: PokemonSpriteProps) {
  const info = STARTERS_INFO[starter]
  return (
    <div
      className={`
        ${SIZE_MAP[size]}
        flex items-center justify-center rounded-full border-4
        ${info.ringColor}
        ${animate ? 'animate-float' : ''}
        ${className}
      `}
      style={{
        background: `radial-gradient(circle, #1a2a4a, #0f0f1a)`,
        filter: `drop-shadow(0 0 16px ${info.typeColor}55)`,
      }}
    >
      <span role="img" aria-label={info.name}>{info.emoji}</span>
    </div>
  )
}
```

---

## Task 7: Root Layout

**Files:**
- Create: `src/app/layout.tsx`
- Create: `src/app/page.tsx`

- [ ] **Step 1: Create src/app/layout.tsx**

```tsx
// src/app/layout.tsx
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Pokemon English Adventure',
  description: 'Learn English through Pokemon adventure stories!',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-poke-darker text-white font-game antialiased">
        {children}
      </body>
    </html>
  )
}
```

- [ ] **Step 2: Create src/app/page.tsx (redirect logic)**

```tsx
// src/app/page.tsx
'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { isSetupComplete } from '@/lib/storage'

export default function RootPage() {
  const router = useRouter()

  useEffect(() => {
    if (isSetupComplete()) {
      router.replace('/home')
    } else {
      router.replace('/setup')
    }
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-poke-darker">
      <div className="text-poke-yellow font-pixel text-xs animate-pulse"
           style={{ fontFamily: '"Press Start 2P", monospace' }}>
        Loading...
      </div>
    </div>
  )
}
```

---

## Task 8: Setup Screen (Starter Selection)

**Files:**
- Create: `src/app/setup/page.tsx`

- [ ] **Step 1: Write setup page**

```tsx
// src/app/setup/page.tsx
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
      setError('Enter at least 2 characters!')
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
          <p className="font-pixel text-poke-yellow text-xs tracking-widest mb-1"
             style={{ fontFamily: '"Press Start 2P", monospace' }}>⚡ POKEMON ⚡</p>
          <h1 className="font-pixel text-white text-lg leading-relaxed"
              style={{ fontFamily: '"Press Start 2P", monospace' }}>
            ENGLISH<br />ADVENTURE
          </h1>
          <p className="text-white/40 text-xs mt-2 font-bold tracking-widest uppercase">
            New Trainer Setup
          </p>
        </div>

        {step === 'name' ? (
          <div className="flex flex-col gap-5 animate-fade-up">
            <div className="game-card text-center py-8">
              <div className="text-5xl mb-4">🧢</div>
              <h2 className="font-pixel text-sm text-white mb-2"
                  style={{ fontFamily: '"Press Start 2P", monospace' }}>
                Your Name?
              </h2>
              <p className="text-white/50 text-sm mb-6">What shall I call you, Trainer?</p>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleNameSubmit()}
                maxLength={12}
                placeholder="Enter your name..."
                className="w-full bg-white/10 border-2 border-white/20 rounded-lg px-4 py-3
                           text-white text-center text-lg font-bold placeholder:text-white/30
                           focus:outline-none focus:border-poke-yellow transition-colors"
                autoFocus
              />
              {error && <p className="text-poke-red text-xs mt-2 font-bold">{error}</p>}
            </div>
            <PokeButton variant="yellow" fullWidth onClick={handleNameSubmit}>
              ▶ Next
            </PokeButton>
          </div>
        ) : (
          <div className="flex flex-col gap-5 animate-fade-up">
            <div className="text-center">
              <h2 className="font-pixel text-sm text-white"
                  style={{ fontFamily: '"Press Start 2P", monospace' }}>
                Choose Your Starter!
              </h2>
              <p className="text-white/50 text-sm mt-2">Pick your first partner Pokémon</p>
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
                      className="text-[9px] font-pixel mt-1 uppercase"
                      style={{ color: info.typeColor, fontFamily: '"Press Start 2P", monospace' }}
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
                  <span className="text-poke-yellow font-bold">{STARTERS_INFO[selected].name}</span> will
                  join you on your English adventure! 🎉
                </p>
              </div>
            )}

            <PokeButton
              variant="yellow"
              fullWidth
              onClick={handleStart}
              disabled={!selected}
            >
              ▶ Start Adventure!
            </PokeButton>

            <button
              onClick={() => setStep('name')}
              className="text-white/30 text-xs text-center hover:text-white/50 transition-colors"
            >
              ← Back
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
```

---

## Task 9: Home Screen

**Files:**
- Create: `src/app/home/page.tsx`

- [ ] **Step 1: Write home page**

```tsx
// src/app/home/page.tsx
'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import StarsBg from '@/components/StarsBg'
import GameNav from '@/components/GameNav'
import XPBar from '@/components/XPBar'
import PokemonSprite from '@/components/PokemonSprite'
import PokeButton from '@/components/PokeButton'
import { getGameState } from '@/lib/storage'
import { STARTERS_INFO } from '@/data/chapter1'
import type { GameState } from '@/types'

export default function HomePage() {
  const router = useRouter()
  const [state, setState] = useState<GameState | null>(null)

  useEffect(() => {
    const s = getGameState()
    if (!s?.setupComplete) { router.replace('/setup'); return }
    setState(s)
  }, [router])

  if (!state) return null

  const { trainer } = state
  const info = STARTERS_INFO[trainer.starter]
  const ch1 = state.chapterProgress[1]
  const ch1Completed = ch1?.completed ?? false

  return (
    <div className="min-h-screen flex flex-col pb-24">
      <StarsBg />

      <div className="max-w-md mx-auto w-full px-4 pt-8 flex flex-col gap-5">
        {/* Title */}
        <div>
          <p className="font-pixel text-poke-yellow text-[9px] tracking-widest"
             style={{ fontFamily: '"Press Start 2P", monospace' }}>⚡ POKEMON ⚡</p>
          <h1 className="font-pixel text-white text-base mt-1 leading-relaxed"
              style={{ fontFamily: '"Press Start 2P", monospace' }}>
            ENGLISH<br />ADVENTURE
          </h1>
        </div>

        {/* Trainer Card */}
        <div className="pixel-border bg-gradient-to-br from-poke-dark to-poke-darker p-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full border-[12px]
                          border-white/3 translate-x-10 -translate-y-10 pointer-events-none" />
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-poke-dark border-3 border-poke-yellow
                            flex items-center justify-center text-3xl flex-shrink-0
                            shadow-[0_0_15px_rgba(255,203,5,0.3)]">
              🧢
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-pixel text-[9px] text-white/40 uppercase"
                 style={{ fontFamily: '"Press Start 2P", monospace' }}>Trainer</p>
              <h2 className="text-xl font-black text-white truncate mt-0.5">{trainer.name}</h2>
              <p className="text-white/40 text-xs">Level {trainer.level} Trainer</p>
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-2 mt-4 flex-wrap">
            {[
              { icon: '⭐', label: 'XP', value: trainer.xp },
              { icon: '🪙', label: 'Coins', value: trainer.coins },
              { icon: '🏅', label: 'Badges', value: trainer.badges.length },
            ].map((s) => (
              <div key={s.label}
                   className="flex items-center gap-2 bg-black/30 border border-white/10
                              rounded-full px-3 py-1.5 text-xs">
                <span>{s.icon}</span>
                <span className="text-white/60">{s.label}</span>
                <span className="font-pixel text-poke-yellow text-[9px]"
                      style={{ fontFamily: '"Press Start 2P", monospace' }}>
                  {s.value.toLocaleString()}
                </span>
              </div>
            ))}
          </div>

          <XPBar xp={trainer.xp} level={trainer.level} className="mt-4" />
        </div>

        {/* Partner Pokemon */}
        <div className="game-card flex items-center gap-5">
          <PokemonSprite starter={trainer.starter} size="md" />
          <div className="flex-1">
            <p className="font-pixel text-[9px] text-white/40 uppercase"
               style={{ fontFamily: '"Press Start 2P", monospace' }}>Your Partner</p>
            <h3 className="text-lg font-black text-white mt-0.5">{info.name}</h3>
            <p className="text-[10px] font-pixel mt-0.5"
               style={{ color: info.typeColor, fontFamily: '"Press Start 2P", monospace' }}>
              {info.type} Type
            </p>
            <p className="text-white/50 text-xs mt-1">{info.moves[0]} ready!</p>
          </div>
        </div>

        {/* Today's Quest */}
        <div className="bg-poke-yellow/8 border-2 border-poke-yellow/30 rounded-xl p-4 flex items-center gap-4">
          <div className="text-4xl">{ch1Completed ? '✅' : '📚'}</div>
          <div className="flex-1">
            <p className="font-pixel text-[9px] text-poke-yellow uppercase"
               style={{ fontFamily: '"Press Start 2P", monospace' }}>
              {ch1Completed ? 'Completed!' : "Today's Quest"}
            </p>
            <p className="font-bold text-sm text-white mt-1">Chapter 1: A New Journey</p>
            <p className="text-white/40 text-xs mt-0.5">
              {ch1Completed ? 'New Journey Badge earned! ⭐' : '5 chunks · 3 battles · 1 badge'}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3">
          <PokeButton
            variant="yellow"
            fullWidth
            onClick={() => router.push(ch1Completed ? '/chapters' : '/chapter/1/story')}
          >
            {ch1Completed ? '▶ Chapter Map' : '▶ Continue Journey'}
          </PokeButton>
          <PokeButton
            variant="ghost"
            fullWidth
            onClick={() => router.push('/chapters')}
          >
            📖 Chapter Map
          </PokeButton>
        </div>
      </div>

      <GameNav />
    </div>
  )
}
```

---

## Task 10: Chapter Map

**Files:**
- Create: `src/app/chapters/page.tsx`

- [ ] **Step 1: Write chapters page**

```tsx
// src/app/chapters/page.tsx
'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import StarsBg from '@/components/StarsBg'
import GameNav from '@/components/GameNav'
import PokeButton from '@/components/PokeButton'
import { getGameState } from '@/lib/storage'
import { ALL_CHAPTERS } from '@/data/chapter1'
import type { GameState } from '@/types'

export default function ChaptersPage() {
  const router = useRouter()
  const [state, setState] = useState<GameState | null>(null)

  useEffect(() => {
    const s = getGameState()
    if (!s?.setupComplete) { router.replace('/setup'); return }
    setState(s)
  }, [router])

  if (!state) return null

  return (
    <div className="min-h-screen flex flex-col pb-24">
      <StarsBg />

      <div className="max-w-md mx-auto w-full px-4 pt-8 flex flex-col gap-5">
        <div>
          <p className="font-pixel text-[9px] text-poke-yellow/70 uppercase tracking-widest"
             style={{ fontFamily: '"Press Start 2P", monospace' }}>
            Book 1
          </p>
          <h1 className="font-pixel text-white text-sm mt-1 leading-relaxed"
              style={{ fontFamily: '"Press Start 2P", monospace' }}>
            ASH'S BIG<br />CHALLENGE
          </h1>
        </div>

        <div className="flex flex-col gap-3">
          {ALL_CHAPTERS.map((chapter) => {
            const progress = state.chapterProgress[chapter.id]
            const isUnlocked = progress?.unlocked ?? false
            const isCompleted = progress?.completed ?? false

            return (
              <div
                key={chapter.id}
                className={`
                  game-card flex items-center gap-4 transition-all
                  ${isUnlocked ? 'cursor-pointer hover:border-poke-yellow/40' : 'opacity-50 cursor-not-allowed'}
                  ${isCompleted ? 'border-poke-green/50 bg-poke-green/5' : ''}
                `}
                onClick={() => isUnlocked && router.push(`/chapter/${chapter.id}/story`)}
              >
                <div className="text-4xl">
                  {isCompleted ? '✅' : isUnlocked ? chapter.emoji : '🔒'}
                </div>
                <div className="flex-1">
                  <p className="font-pixel text-[8px] text-white/40 uppercase"
                     style={{ fontFamily: '"Press Start 2P", monospace' }}>
                    Chapter {chapter.id}
                  </p>
                  <p className="font-bold text-white mt-0.5">{chapter.title}</p>
                  <p className="text-xs text-white/40 mt-1">
                    {isCompleted
                      ? '🏅 Completed'
                      : isUnlocked
                      ? '▶ Available'
                      : '🔒 Complete previous chapter'}
                  </p>
                </div>
                {isUnlocked && !isCompleted && (
                  <span className="text-poke-yellow text-lg">›</span>
                )}
              </div>
            )
          })}
        </div>

        <PokeButton variant="ghost" fullWidth onClick={() => router.push('/home')}>
          ← Back to Home
        </PokeButton>
      </div>

      <GameNav />
    </div>
  )
}
```

---

## Task 11: Story Screen

**Files:**
- Create: `src/app/chapter/1/story/page.tsx`

- [ ] **Step 1: Write story page**

```tsx
// src/app/chapter/1/story/page.tsx
'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import StarsBg from '@/components/StarsBg'
import PokeButton from '@/components/PokeButton'
import { getGameState, updateChapterProgress } from '@/lib/storage'
import { CHAPTER_1 } from '@/data/chapter1'

export default function StoryPage() {
  const router = useRouter()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const s = getGameState()
    if (!s?.setupComplete) { router.replace('/setup'); return }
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
          <button onClick={() => router.push('/chapters')}
                  className="text-white/40 hover:text-white text-lg leading-none no-tap-highlight">‹</button>
          <div>
            <p className="font-pixel text-[8px] text-poke-yellow/70"
               style={{ fontFamily: '"Press Start 2P", monospace' }}>Chapter 1</p>
            <h1 className="font-pixel text-white text-sm"
                style={{ fontFamily: '"Press Start 2P", monospace' }}>A New Journey</h1>
          </div>
        </div>

        {/* Scene illustration */}
        <div className="rounded-2xl overflow-hidden border-2 border-white/10"
             style={{ background: 'linear-gradient(180deg, #1a3a6e 0%, #0d1f3c 80%, #2d5016 100%)' }}>
          <div className="flex items-end justify-center gap-4 px-6 pt-6 pb-4">
            <span className="text-6xl animate-float" style={{ animationDelay: '0.2s' }}>🐭</span>
            <span className="text-5xl animate-float">{CHAPTER_1.storyEmoji}</span>
            <span className="text-5xl animate-float" style={{ animationDelay: '0.4s' }}>⚡</span>
          </div>
          <p className="text-center text-blue-200/70 text-xs italic pb-4 font-bold">
            {CHAPTER_1.storySetting} — the adventure begins...
          </p>
        </div>

        {/* Story snapshot */}
        <div className="dialog-box">
          <p className="font-pixel text-[8px] text-gray-500 mb-3 uppercase"
             style={{ fontFamily: '"Press Start 2P", monospace' }}>Story</p>
          {storyLines.map((line, i) => (
            <p key={i} className="mb-2 text-[13px]">{line}</p>
          ))}
        </div>

        {/* Mission chunks */}
        <div>
          <p className="font-pixel text-[9px] text-poke-yellow flex items-center gap-2 mb-3"
             style={{ fontFamily: '"Press Start 2P", monospace' }}>
            🎯 Today&apos;s Missions
          </p>
          <div className="flex flex-col gap-2">
            {[
              { icon: '📖', label: 'Learn 5 Key Sentences', color: 'border-poke-yellow' },
              { icon: '⚔️', label: 'Battle Quiz (3 rounds)', color: 'border-poke-red' },
              { icon: '🔎', label: 'Story Quest (3 questions)', color: 'border-poke-green' },
            ].map((m) => (
              <div key={m.label}
                   className={`flex items-center gap-3 bg-white/5 rounded-xl px-4 py-3 border-l-4 ${m.color}`}>
                <span className="text-xl">{m.icon}</span>
                <span className="font-bold text-sm text-white">{m.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Chunk preview pills */}
        <div>
          <p className="font-pixel text-[9px] text-white/40 mb-2"
             style={{ fontFamily: '"Press Start 2P", monospace' }}>Key Phrases</p>
          <div className="flex flex-wrap gap-2">
            {missionChunks.map((c) => (
              <span key={c.id}
                    className="bg-poke-yellow/10 border border-poke-yellow/30 text-poke-yellow
                               text-xs font-bold px-3 py-1 rounded-full">
                {c.phrase}
              </span>
            ))}
          </div>
        </div>

        <PokeButton variant="yellow" fullWidth onClick={() => router.push('/chapter/1/chunks')}>
          📖 Study Key Sentences →
        </PokeButton>
        <PokeButton variant="ghost" fullWidth onClick={() => router.push('/chapters')}>
          ← Back to Chapters
        </PokeButton>
      </div>
    </div>
  )
}
```

---

## Task 12: Chunk Explorer Screen

**Files:**
- Create: `src/app/chapter/1/chunks/page.tsx`

- [ ] **Step 1: Write chunks page**

```tsx
// src/app/chapter/1/chunks/page.tsx
'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import StarsBg from '@/components/StarsBg'
import PokeButton from '@/components/PokeButton'
import { getGameState, updateChapterProgress } from '@/lib/storage'
import { CHAPTER_1 } from '@/data/chapter1'

export default function ChunksPage() {
  const router = useRouter()
  const [ready, setReady] = useState(false)
  const [expanded, setExpanded] = useState<number | null>(null)
  const [explored, setExplored] = useState<Set<number>>(new Set())

  useEffect(() => {
    const s = getGameState()
    if (!s?.setupComplete) { router.replace('/setup'); return }
    setReady(true)
  }, [router])

  function toggle(id: number) {
    setExpanded((prev) => (prev === id ? null : id))
    setExplored((prev) => new Set([...prev, id]))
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
          <button onClick={() => router.push('/chapter/1/story')}
                  className="text-white/40 hover:text-white text-lg no-tap-highlight">‹</button>
          <div>
            <p className="font-pixel text-[8px] text-poke-yellow/70"
               style={{ fontFamily: '"Press Start 2P", monospace' }}>Chapter 1 · Key Sentences</p>
            <h1 className="font-pixel text-white text-sm"
                style={{ fontFamily: '"Press Start 2P", monospace' }}>Chunk Explorer</h1>
          </div>
        </div>

        <p className="text-white/50 text-sm font-bold">
          👆 Tap a sentence to break it into chunks!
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
                  <div className={`
                    w-7 h-7 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0
                    ${isDone
                      ? 'bg-poke-green text-white'
                      : 'bg-white/10 text-white/50'}
                  `}>
                    {isDone ? '✓' : sentence.id}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm text-white leading-relaxed">
                      {sentence.english}
                    </p>
                    <p className="text-white/40 text-xs mt-1">{sentence.korean}</p>

                    {isOpen && (
                      <div className="mt-3 bg-black/30 rounded-xl p-3 animate-fade-up">
                        <p className="font-pixel text-[9px] text-poke-yellow mb-3"
                           style={{ fontFamily: '"Press Start 2P", monospace' }}>
                          🔍 Chunk Breakdown
                        </p>
                        <div className="flex flex-col gap-2">
                          {sentence.chunks.map((chunk, i) => (
                            <div key={i} className="flex items-start gap-3">
                              <span className="bg-poke-yellow/20 border border-poke-yellow/40
                                               text-poke-yellow text-xs font-bold px-2 py-1
                                               rounded-md whitespace-nowrap flex-shrink-0">
                                {chunk.text}
                              </span>
                              <span className="text-white/60 text-xs pt-1">{chunk.meaning}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  <span className={`text-white/30 text-sm transition-transform ${isOpen ? 'rotate-180' : ''}`}>▼</span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Word Spotlight */}
        <div>
          <p className="font-pixel text-[9px] text-poke-yellow mb-3"
             style={{ fontFamily: '"Press Start 2P", monospace' }}>
            💡 Word Spotlight
          </p>
          <div className="grid grid-cols-2 gap-2">
            {wordSpotlight.map((w) => (
              <div key={w.word}
                   className="game-card py-3 text-center">
                <div className="text-xl mb-1">{w.emoji}</div>
                <p className="font-bold text-poke-yellow text-sm">{w.word}</p>
                <p className="text-white/50 text-xs mt-1">{w.definition}</p>
              </div>
            ))}
          </div>
        </div>

        <PokeButton variant="red" fullWidth onClick={handleReady}>
          ⚔️ Ready to Battle! →
        </PokeButton>
        <PokeButton variant="ghost" fullWidth onClick={() => router.push('/chapter/1/story')}>
          ← Back to Story
        </PokeButton>
      </div>
    </div>
  )
}
```

---

## Task 13: Battle Quiz Screen

**Files:**
- Create: `src/app/chapter/1/battle/page.tsx`

- [ ] **Step 1: Write battle page**

```tsx
// src/app/chapter/1/battle/page.tsx
'use client'
import { useEffect, useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import StarsBg from '@/components/StarsBg'
import HPBar from '@/components/HPBar'
import PokeButton from '@/components/PokeButton'
import { getGameState, updateChapterProgress, addXPAndCoins } from '@/lib/storage'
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
  const [isCorrect, setIsCorrect] = useState(false)
  const [message, setMessage] = useState('')
  const [xpGained, setXpGained] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [playerAnim, setPlayerAnim] = useState('')
  const [enemyAnim, setEnemyAnim] = useState('')

  const questions = CHAPTER_1.battleQuiz

  useEffect(() => {
    const s = getGameState()
    if (!s?.setupComplete) { router.replace('/setup'); return }
    setStarter(s.trainer.starter)
  }, [router])

  const handleAnswer = useCallback((choiceIndex: number) => {
    if (phase !== 'question') return
    const q = questions[questionIndex]
    const correct = choiceIndex === q.answer
    setSelectedAnswer(choiceIndex)
    setIsCorrect(correct)

    if (correct) {
      setPhase('player-attack')
      setPlayerAnim('animate-attack-right')
      setMessage(`${STARTERS_INFO[starter].name} used ${q.attackName}!`)
      setTimeout(() => {
        setPlayerAnim('')
        setEnemyAnim('animate-shake')
        setEnemyHp((hp) => Math.max(0, hp - 34))
        setXpGained((x) => x + q.xpReward)
        setCorrectCount((c) => c + 1)
        setTimeout(() => {
          setEnemyAnim('')
          advance()
        }, 700)
      }, 500)
    } else {
      setPhase('enemy-attack')
      setEnemyAnim('animate-attack-left')
      setMessage("Word-Mon used Confusion! 😵")
      setTimeout(() => {
        setEnemyAnim('')
        setPlayerAnim('animate-shake')
        setPlayerHp((hp) => Math.max(0, hp - 20))
        setTimeout(() => {
          setPlayerAnim('')
          advance()
        }, 700)
      }, 500)
    }
  }, [phase, questionIndex, questions, starter])

  function advance() {
    if (questionIndex + 1 >= questions.length) {
      setPhase('end')
    } else {
      setQuestionIndex((i) => i + 1)
      setSelectedAnswer(null)
      setPhase('question')
      setMessage('')
    }
  }

  function handleContinue() {
    addXPAndCoins(xpGained, 0)
    updateChapterProgress(1, { battleCompleted: true, battleCorrect: correctCount })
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
          <button onClick={() => router.push('/chapter/1/chunks')}
                  className="text-white/40 hover:text-white text-lg no-tap-highlight">‹</button>
          <div>
            <p className="font-pixel text-[8px] text-poke-yellow/70"
               style={{ fontFamily: '"Press Start 2P", monospace' }}>Chapter 1 · Battle Quiz</p>
          </div>
          {/* Question dots */}
          <div className="flex gap-2 ml-auto">
            {questions.map((_, i) => (
              <div key={i} className={`w-3 h-3 rounded-full border-2 transition-all ${
                i < questionIndex
                  ? 'bg-poke-green border-poke-green'
                  : i === questionIndex
                  ? 'border-poke-yellow animate-pulse'
                  : 'border-white/20'
              }`} />
            ))}
          </div>
        </div>

        {/* Battle Arena */}
        <div
          className="rounded-2xl overflow-hidden border-2 border-white/10 relative"
          style={{ background: 'linear-gradient(180deg, #1a3a6e 0%, #2d5016 100%)', minHeight: '220px' }}
        >
          {/* Ground */}
          <div className="absolute bottom-14 left-0 right-0 h-px bg-white/15" />

          {/* Enemy (top-right) */}
          <div className="absolute top-4 right-4 text-right">
            <div className={`bg-black/50 rounded-xl px-3 py-2 border border-white/15 min-w-[140px]`}>
              <div className="flex justify-between items-center mb-1">
                <span className="text-white text-[11px] font-black">WORD-MON</span>
                <span className="font-pixel text-[7px] text-poke-yellow"
                      style={{ fontFamily: '"Press Start 2P", monospace' }}>Lv.5</span>
              </div>
              <HPBar hp={enemyHp} maxHp={100} />
              <p className="text-white/40 text-[9px] mt-1">{enemyHp}/100</p>
            </div>
          </div>
          <div className={`absolute top-14 right-8 text-5xl ${enemyAnim}`}
               style={{ filter: 'drop-shadow(0 0 12px rgba(229,57,53,0.6))' }}>
            👾
          </div>

          {/* Player (bottom-left) */}
          <div className={`absolute bottom-16 left-6 text-5xl ${playerAnim}`}
               style={{ filter: `drop-shadow(0 0 16px ${info.typeColor}88)` }}>
            {info.emoji}
          </div>
          <div className="absolute bottom-4 left-4">
            <div className="bg-black/50 rounded-xl px-3 py-2 border border-white/15 min-w-[140px]">
              <div className="flex justify-between items-center mb-1">
                <span className="text-white text-[11px] font-black">{info.name.toUpperCase()}</span>
                <span className="font-pixel text-[7px] text-poke-yellow"
                      style={{ fontFamily: '"Press Start 2P", monospace' }}>Lv.5</span>
              </div>
              <HPBar hp={playerHp} maxHp={100} />
              <p className="text-white/40 text-[9px] mt-1">{playerHp}/100</p>
            </div>
          </div>
        </div>

        {/* Dialog / Battle End */}
        {isBattleEnd ? (
          <div className="animate-fade-up flex flex-col gap-3">
            <div className="game-card text-center py-6 border-poke-yellow/40">
              <div className="text-4xl mb-3">
                {correctCount === 3 ? '🏆' : correctCount >= 2 ? '⭐' : '💪'}
              </div>
              <p className="font-pixel text-poke-yellow text-xs mb-1"
                 style={{ fontFamily: '"Press Start 2P", monospace' }}>
                Battle Complete!
              </p>
              <p className="font-bold text-white mt-2">
                {correctCount}/3 correct — +{xpGained} XP earned!
              </p>
              {correctCount === 3 && (
                <p className="text-poke-yellow text-sm mt-1">Perfect score! 🎉</p>
              )}
            </div>
            <PokeButton variant="yellow" fullWidth onClick={handleContinue}>
              ▶ Story Quest →
            </PokeButton>
          </div>
        ) : (
          <>
            {/* Message */}
            {message && (
              <div className={`dialog-box text-sm ${isCorrect ? 'border-poke-green' : 'border-poke-red'}`}>
                <p>{message}</p>
                {isCorrect
                  ? <p className="text-poke-green font-black mt-1">Correct! +{CHAPTER_1.battleQuiz[questionIndex - 1]?.xpReward ?? 10} XP ⭐</p>
                  : <p className="text-poke-red font-black mt-1">Almost there! Keep going! 💪</p>
                }
              </div>
            )}

            {/* Question */}
            {!message && (
              <div className="dialog-box">
                <p className="font-pixel text-[8px] text-gray-500 mb-2"
                   style={{ fontFamily: '"Press Start 2P", monospace' }}>
                  Question {questionIndex + 1}/3 · +{currentQ.xpReward} XP
                </p>
                <p className="text-[15px] font-black">{currentQ.question}</p>
              </div>
            )}

            {/* Choices */}
            <div className="grid grid-cols-2 gap-2">
              {currentQ.choices.map((choice, i) => {
                const isSelected = selectedAnswer === i
                const showResult = selectedAnswer !== null
                const isRight = i === currentQ.answer
                let cls = 'bg-white/8 border-white/15 hover:bg-poke-yellow/10 hover:border-poke-yellow/40'
                if (showResult && isRight) cls = 'bg-poke-green/30 border-poke-green'
                else if (showResult && isSelected && !isRight) cls = 'bg-poke-red/30 border-poke-red'
                else if (showResult) cls = 'bg-white/5 border-white/10 opacity-50'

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
```

---

## Task 14: Story Quest Screen

**Files:**
- Create: `src/app/chapter/1/quest/page.tsx`

- [ ] **Step 1: Write quest page**

```tsx
// src/app/chapter/1/quest/page.tsx
'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import StarsBg from '@/components/StarsBg'
import PokeButton from '@/components/PokeButton'
import { getGameState, updateChapterProgress } from '@/lib/storage'
import { CHAPTER_1 } from '@/data/chapter1'

export default function QuestPage() {
  const router = useRouter()
  const [ready, setReady] = useState(false)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>([null, null, null])
  const [done, setDone] = useState(false)

  useEffect(() => {
    const s = getGameState()
    if (!s?.setupComplete) { router.replace('/setup'); return }
    setReady(true)
  }, [router])

  function handleAnswer(choice: number) {
    const next = [...answers]
    next[questionIndex] = choice
    setAnswers(next)
    if (questionIndex + 1 < CHAPTER_1.storyQuest.length) {
      setTimeout(() => setQuestionIndex((i) => i + 1), 600)
    } else {
      setTimeout(() => setDone(true), 600)
    }
  }

  function handleFinish() {
    const correct = answers.filter((a, i) => a === CHAPTER_1.storyQuest[i].answer).length
    updateChapterProgress(1, { questCompleted: true, questCorrect: correct })
    router.push('/chapter/1/reward')
  }

  if (!ready) return null

  const questions = CHAPTER_1.storyQuest
  const currentQ = questions[questionIndex]
  const correctCount = answers.filter((a, i) => a === questions[i]?.answer).length

  return (
    <div className="min-h-screen flex flex-col pb-8">
      <StarsBg />

      <div className="max-w-md mx-auto w-full px-4 pt-6 flex flex-col gap-5">
        {/* Header */}
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/chapter/1/battle')}
                  className="text-white/40 hover:text-white text-lg no-tap-highlight">‹</button>
          <div>
            <p className="font-pixel text-[8px] text-poke-yellow/70"
               style={{ fontFamily: '"Press Start 2P", monospace' }}>Chapter 1 · Story Quest</p>
            <h1 className="font-pixel text-white text-sm"
                style={{ fontFamily: '"Press Start 2P", monospace' }}>Reading Quest</h1>
          </div>
          <div className="flex gap-2 ml-auto">
            {questions.map((_, i) => (
              <div key={i} className={`w-3 h-3 rounded-full border-2 transition-all ${
                answers[i] !== null
                  ? answers[i] === questions[i].answer
                    ? 'bg-poke-green border-poke-green'
                    : 'bg-poke-red border-poke-red'
                  : i === questionIndex
                  ? 'border-poke-yellow animate-pulse'
                  : 'border-white/20'
              }`} />
            ))}
          </div>
        </div>

        {/* Scene reminder */}
        <div className="dialog-box text-sm">
          <p className="font-pixel text-[8px] text-gray-500 mb-2"
             style={{ fontFamily: '"Press Start 2P", monospace' }}>Story Reminder</p>
          {CHAPTER_1.storyLines.map((line, i) => (
            <p key={i} className="mb-1.5">{line}</p>
          ))}
        </div>

        {done ? (
          <div className="flex flex-col gap-4 animate-fade-up">
            <div className="game-card text-center py-8 border-poke-yellow/40">
              <div className="text-5xl mb-3">🎉</div>
              <p className="font-pixel text-poke-yellow text-xs"
                 style={{ fontFamily: '"Press Start 2P", monospace' }}>Quest Complete!</p>
              <p className="font-bold text-white mt-3 text-lg">
                {correctCount} / {questions.length} correct!
              </p>
              <div className="flex flex-col gap-2 mt-4 text-sm text-left">
                {questions.map((q, i) => {
                  const userAns = answers[i]
                  const correct = userAns === q.answer
                  return (
                    <div key={i} className={`flex items-start gap-2 p-2 rounded-lg ${
                      correct ? 'bg-poke-green/10' : 'bg-poke-red/10'
                    }`}>
                      <span>{correct ? '✅' : '❌'}</span>
                      <div>
                        <p className="font-bold text-white text-xs">{q.question}</p>
                        <p className="text-white/50 text-xs">Answer: {q.choices[q.answer]}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
            <PokeButton variant="yellow" fullWidth onClick={handleFinish}>
              🏆 Claim Reward! →
            </PokeButton>
          </div>
        ) : (
          <div className="flex flex-col gap-4 animate-fade-up" key={questionIndex}>
            <div className="game-card border-poke-yellow/30">
              <p className="font-pixel text-[8px] text-poke-yellow mb-3"
                 style={{ fontFamily: '"Press Start 2P", monospace' }}>
                Question {questionIndex + 1} / {questions.length}
              </p>
              <p className="font-black text-white text-base leading-relaxed">{currentQ.question}</p>
            </div>

            <div className="flex flex-col gap-2">
              {currentQ.choices.map((choice, i) => {
                const selected = answers[questionIndex] !== null
                const isChosen = answers[questionIndex] === i
                const isRight = i === currentQ.answer
                let cls = 'border-white/15 bg-white/5 hover:border-poke-yellow/50 hover:bg-poke-yellow/5'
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
                    <span className="text-white/40 mr-2 text-xs">{['A', 'B', 'C'][i]}.</span>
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
```

---

## Task 15: Reward Screen

**Files:**
- Create: `src/app/chapter/1/reward/page.tsx`

- [ ] **Step 1: Write reward page**

```tsx
// src/app/chapter/1/reward/page.tsx
'use client'
import { useEffect, useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import StarsBg from '@/components/StarsBg'
import XPBar from '@/components/XPBar'
import PokeButton from '@/components/PokeButton'
import { getGameState, addXPAndCoins, updateChapterProgress, unlockChapter } from '@/lib/storage'
import { CHAPTER_1 } from '@/data/chapter1'
import type { TrainerData } from '@/types'

export default function RewardPage() {
  const router = useRouter()
  const [trainer, setTrainer] = useState<TrainerData | null>(null)
  const confettiRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const s = getGameState()
    if (!s?.setupComplete) { router.replace('/setup'); return }

    const ch = s.chapterProgress[1]
    if (!ch?.completed) {
      const { xp, coins } = CHAPTER_1.rewards
      const updated = addXPAndCoins(xp, coins)
      updateChapterProgress(1, { completed: true, xpEarned: xp })
      unlockChapter(2)

      const latest = getGameState()
      if (latest) {
        const badge = CHAPTER_1.rewards.badge.id
        if (!latest.trainer.badges.includes(badge)) {
          latest.trainer.badges.push(badge)
          import('@/lib/storage').then(({ saveGameState }) => saveGameState(latest))
        }
        setTrainer(updated)
      }
    } else {
      setTrainer(s.trainer)
    }

    spawnConfetti()
  }, [router])

  function spawnConfetti() {
    const el = confettiRef.current
    if (!el) return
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
          <p className="font-pixel text-poke-yellow text-[9px] tracking-widest"
             style={{ fontFamily: '"Press Start 2P", monospace' }}>
            Chapter 1 Complete!
          </p>
          <h1 className="font-pixel text-white text-base mt-2 leading-relaxed"
              style={{ fontFamily: '"Press Start 2P", monospace' }}>
            A NEW<br />JOURNEY
          </h1>
        </div>

        {/* Pokemon celebrate */}
        <div className="text-7xl animate-float"
             style={{ filter: 'drop-shadow(0 0 25px rgba(255,203,5,0.7))' }}>
          ⚡
        </div>

        {/* Badge */}
        <div>
          <p className="font-pixel text-[9px] text-white/40 mb-4 tracking-widest"
             style={{ fontFamily: '"Press Start 2P", monospace' }}>
            New Badge Earned!
          </p>
          <div
            className="w-28 h-28 rounded-full mx-auto flex items-center justify-center text-5xl
                       border-4 border-white animate-pulse-gold"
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

        {/* Reward grid */}
        <div className="grid grid-cols-2 gap-3 w-full">
          {[
            { icon: '⭐', label: 'XP Earned', value: `+${rewards.xp}` },
            { icon: '🪙', label: 'Coins', value: `+${rewards.coins}` },
          ].map((r) => (
            <div key={r.label}
                 className="game-card border-poke-yellow/30 py-5">
              <div className="text-3xl mb-2">{r.icon}</div>
              <p className="text-white/50 text-xs mb-1">{r.label}</p>
              <p className="font-pixel text-poke-yellow text-xl animate-bounce-in"
                 style={{ fontFamily: '"Press Start 2P", monospace' }}>
                {r.value}
              </p>
            </div>
          ))}
        </div>

        {/* XP Bar */}
        <div className="w-full game-card">
          <p className="font-pixel text-[8px] text-white/40 mb-2"
             style={{ fontFamily: '"Press Start 2P", monospace' }}>
            Total Progress
          </p>
          <XPBar xp={trainer.xp} level={trainer.level} />
        </div>

        {/* Score breakdown */}
        <div className="w-full text-left">
          <p className="font-pixel text-[9px] text-poke-yellow mb-3"
             style={{ fontFamily: '"Press Start 2P", monospace' }}>
            📊 Score Breakdown
          </p>
          {[
            { label: '📖 Chunk Explorer', xp: '+20 XP' },
            { label: '⚔️ Battle Quiz (3 rounds)', xp: '+30 XP' },
            { label: '🔎 Story Quest', xp: '+50 XP' },
          ].map((row) => (
            <div key={row.label}
                 className="flex justify-between px-4 py-2.5 bg-white/5 rounded-xl mb-2 text-sm font-bold">
              <span className="text-white">{row.label}</span>
              <span className="text-poke-green">{row.xp}</span>
            </div>
          ))}
        </div>

        {/* Unlock notice */}
        <div className="w-full bg-poke-blue/20 border-2 border-poke-blue/50 rounded-xl p-4 text-center">
          <p className="font-pixel text-[9px] text-poke-blue-light mb-1"
             style={{ fontFamily: '"Press Start 2P", monospace' }}>Unlocked!</p>
          <p className="font-bold text-white">🔓 Chapter 2 is now available!</p>
        </div>

        <div className="w-full flex flex-col gap-3">
          <PokeButton variant="yellow" fullWidth onClick={() => router.push('/home')}>
            🏠 Back to Home
          </PokeButton>
          <PokeButton variant="blue" fullWidth onClick={() => router.push('/chapters')}>
            📖 Chapter Map
          </PokeButton>
        </div>
      </div>
    </div>
  )
}
```

---

## Task 16: Trainer Profile & Pokemon Collection

**Files:**
- Create: `src/app/profile/page.tsx`
- Create: `src/app/collection/page.tsx`

- [ ] **Step 1: Write profile page**

```tsx
// src/app/profile/page.tsx
'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import StarsBg from '@/components/StarsBg'
import GameNav from '@/components/GameNav'
import XPBar from '@/components/XPBar'
import PokemonSprite from '@/components/PokemonSprite'
import PokeButton from '@/components/PokeButton'
import { getGameState, resetGame } from '@/lib/storage'
import { STARTERS_INFO, CHAPTER_1 } from '@/data/chapter1'
import type { GameState } from '@/types'

export default function ProfilePage() {
  const router = useRouter()
  const [state, setState] = useState<GameState | null>(null)
  const [confirmReset, setConfirmReset] = useState(false)

  useEffect(() => {
    const s = getGameState()
    if (!s?.setupComplete) { router.replace('/setup'); return }
    setState(s)
  }, [router])

  function handleReset() {
    if (confirmReset) {
      resetGame()
      router.replace('/setup')
    } else {
      setConfirmReset(true)
      setTimeout(() => setConfirmReset(false), 3000)
    }
  }

  if (!state) return null

  const { trainer } = state
  const info = STARTERS_INFO[trainer.starter]

  return (
    <div className="min-h-screen flex flex-col pb-24">
      <StarsBg />
      <div className="max-w-md mx-auto w-full px-4 pt-8 flex flex-col gap-5">
        <h1 className="font-pixel text-white text-sm"
            style={{ fontFamily: '"Press Start 2P", monospace' }}>
          Trainer Profile
        </h1>

        {/* Trainer info */}
        <div className="pixel-border bg-gradient-to-br from-poke-dark to-poke-darker p-5">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-full bg-poke-dark border-3 border-poke-yellow
                            flex items-center justify-center text-3xl">🧢</div>
            <div>
              <p className="font-pixel text-[8px] text-white/40"
                 style={{ fontFamily: '"Press Start 2P", monospace' }}>Trainer</p>
              <h2 className="text-xl font-black text-white">{trainer.name}</h2>
              <p className="text-white/40 text-sm">Level {trainer.level}</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 mb-4">
            {[
              { icon: '⭐', label: 'Total XP', v: trainer.xp },
              { icon: '🪙', label: 'Coins', v: trainer.coins },
              { icon: '🏅', label: 'Badges', v: trainer.badges.length },
            ].map((s) => (
              <div key={s.label} className="bg-black/30 rounded-xl p-3 text-center">
                <div className="text-xl mb-1">{s.icon}</div>
                <div className="font-pixel text-poke-yellow text-xs"
                     style={{ fontFamily: '"Press Start 2P", monospace' }}>{s.v}</div>
                <div className="text-white/40 text-[10px] mt-1">{s.label}</div>
              </div>
            ))}
          </div>
          <XPBar xp={trainer.xp} level={trainer.level} />
        </div>

        {/* Partner */}
        <div className="game-card flex items-center gap-4">
          <PokemonSprite starter={trainer.starter} size="lg" />
          <div>
            <p className="font-pixel text-[8px] text-white/40"
               style={{ fontFamily: '"Press Start 2P", monospace' }}>Partner Pokémon</p>
            <h3 className="text-xl font-black text-white mt-0.5">{info.name}</h3>
            <p className="font-pixel text-[9px] mt-1"
               style={{ color: info.typeColor, fontFamily: '"Press Start 2P", monospace' }}>
              {info.type} Type
            </p>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {info.moves.map((m) => (
                <span key={m}
                      className="bg-poke-blue/30 border border-poke-blue/50 text-white/70
                                 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Badges */}
        <div className="game-card">
          <p className="font-pixel text-[9px] text-poke-yellow mb-3"
             style={{ fontFamily: '"Press Start 2P", monospace' }}>🏅 Badges</p>
          {trainer.badges.length === 0 ? (
            <p className="text-white/30 text-sm text-center py-4">No badges yet. Complete chapters to earn them!</p>
          ) : (
            <div className="flex flex-wrap gap-3">
              {trainer.badges.includes('new-journey') && (
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center text-3xl
                                  border-2 border-poke-yellow bg-poke-yellow/10">
                    {CHAPTER_1.rewards.badge.emoji}
                  </div>
                  <p className="text-white/60 text-[10px] mt-1 font-bold">{CHAPTER_1.rewards.badge.name}</p>
                </div>
              )}
            </div>
          )}
        </div>

        <PokeButton
          variant={confirmReset ? 'red' : 'ghost'}
          fullWidth
          onClick={handleReset}
        >
          {confirmReset ? '⚠️ Tap again to confirm reset' : '🔄 Reset Game'}
        </PokeButton>
      </div>
      <GameNav />
    </div>
  )
}
```

- [ ] **Step 2: Write collection page**

```tsx
// src/app/collection/page.tsx
'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import StarsBg from '@/components/StarsBg'
import GameNav from '@/components/GameNav'
import { getGameState } from '@/lib/storage'
import { STARTERS_INFO } from '@/data/chapter1'
import type { StarterType } from '@/types'

const ORDER: StarterType[] = ['pikachu', 'charmander', 'squirtle', 'bulbasaur']

export default function CollectionPage() {
  const router = useRouter()
  const [myStarter, setMyStarter] = useState<StarterType | null>(null)

  useEffect(() => {
    const s = getGameState()
    if (!s?.setupComplete) { router.replace('/setup'); return }
    setMyStarter(s.trainer.starter)
  }, [router])

  if (!myStarter) return null

  return (
    <div className="min-h-screen flex flex-col pb-24">
      <StarsBg />
      <div className="max-w-md mx-auto w-full px-4 pt-8 flex flex-col gap-5">
        <div>
          <h1 className="font-pixel text-white text-sm"
              style={{ fontFamily: '"Press Start 2P", monospace' }}>
            Pokémon Collection
          </h1>
          <p className="text-white/40 text-sm mt-2">Your Pokémon partners</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {ORDER.map((id) => {
            const info = STARTERS_INFO[id]
            const owned = id === myStarter
            return (
              <div
                key={id}
                className={`
                  game-card text-center py-6 transition-all
                  ${owned ? 'border-2 !border-poke-yellow bg-poke-yellow/5' : 'opacity-50'}
                `}
              >
                <div
                  className={`text-5xl mb-3 ${owned ? 'animate-float' : 'grayscale brightness-50'}`}
                  style={owned ? { filter: `drop-shadow(0 0 14px ${info.typeColor}88)` } : {}}
                >
                  {owned ? info.emoji : '❓'}
                </div>
                <p className={`font-bold text-sm ${owned ? 'text-white' : 'text-white/30'}`}>
                  {owned ? info.name : '???'}
                </p>
                <p className="font-pixel text-[8px] mt-1"
                   style={{
                     color: owned ? info.typeColor : 'rgba(255,255,255,0.2)',
                     fontFamily: '"Press Start 2P", monospace'
                   }}>
                  {owned ? info.type : '???'}
                </p>
                {owned && (
                  <span className="mt-2 inline-block bg-poke-yellow text-black text-[9px]
                                   font-black px-2 py-0.5 rounded-full">
                    Your Partner!
                  </span>
                )}
                {!owned && (
                  <span className="mt-2 inline-block text-white/20 text-[9px] font-bold">
                    🔒 Not obtained
                  </span>
                )}
              </div>
            )
          })}
        </div>

        <div className="game-card text-center py-4">
          <p className="text-white/40 text-sm font-bold">
            More Pokémon will be available in future chapters! 🌟
          </p>
        </div>
      </div>
      <GameNav />
    </div>
  )
}
```

---

## Task 17: Install & Verify

- [ ] **Step 1: Run install**

```bash
cd pokemon-english-adventure
npm install
```

Expected: installs without errors.

- [ ] **Step 2: Start dev server**

```bash
npm run dev
```

Expected: server starts on http://localhost:3000

- [ ] **Step 3: Smoke test all routes**

Navigate to and verify each:
1. `http://localhost:3000` → redirects to `/setup`
2. `/setup` → shows name input, then starter selection
3. After setup → redirects to `/home`
4. `/home` → trainer card, XP bar, partner Pokemon, Start button
5. `/chapters` → Chapter 1 unlocked, Chapters 2-4 locked
6. `/chapter/1/story` → story text, mission list
7. `/chapter/1/chunks` → 5 collapsible sentences
8. `/chapter/1/battle` → battle arena, 3 questions with animations
9. `/chapter/1/quest` → 3 reading questions
10. `/chapter/1/reward` → confetti, badge, XP/coins, chapter 2 unlocked
11. `/profile` → trainer stats, badges
12. `/collection` → 4 Pokemon (owned highlighted)

- [ ] **Step 4: Verify LocalStorage persistence**

Complete setup, reload page → stays on `/home` (not redirected to `/setup`).
Complete Chapter 1, reload → reward reflected on home screen.

---

## Self-Review

### Spec Coverage Check

| Requirement | Task |
|---|---|
| Next.js 15, TypeScript, Tailwind | Task 1-2 |
| LocalStorage persistence, no backend | Task 5 |
| Starter Pokemon selection (4 options) | Task 8 |
| Home screen with XP, coins, trainer name | Task 9 |
| Chapter Map with locked chapters | Task 10 |
| Story Snapshot screen | Task 11 |
| Chunk Explorer (5 sentences, breakdowns) | Task 12 |
| Pokemon Battle Quiz (3 questions, HP bars, animations) | Task 13 |
| Story Quest (3 comprehension questions) | Task 14 |
| Reward Screen (XP, coins, badge, confetti) | Task 15 |
| Trainer Profile | Task 16 |
| Pokemon Collection | Task 16 |
| Mobile-first responsive design | All pages use `max-w-md mx-auto` |
| Pokemon visual style (yellow, blue, pixel font) | Task 2 |
| Battle animations (attack, shake) | Task 2 (keyframes), Task 13 |
| XP bar | Task 6 (XPBar), used in Tasks 9, 15, 16 |
| All Chapter 1 content (exact text from spec) | Task 4 |
| Badge reward | Task 15 |
| Chapter 2 unlock on completion | Task 15 |

### Type Consistency Check

- `StarterType` defined in `types/index.ts`, used consistently across `storage.ts`, `chapter1.ts`, all pages ✓
- `GameState`, `TrainerData`, `ChapterProgressItem` defined once, imported everywhere ✓
- `STARTERS_INFO` keyed by `StarterType`, accessed with `STARTERS_INFO[starter]` throughout ✓
- `addXPAndCoins` returns `TrainerData` — used in reward page ✓
- `updateChapterProgress` takes `Partial<ChapterProgressItem>` — all callers pass valid subsets ✓

### No Placeholders

Scanned all tasks — no TBDs, no TODOs, all code blocks complete. ✓
