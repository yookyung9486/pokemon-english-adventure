import { STARTERS_INFO } from '@/data/chapter1'
import type { StarterType } from '@/types'

interface PokemonSpriteProps {
  starter: StarterType
  size?: 'sm' | 'md' | 'lg' | 'xl'
  animate?: boolean
  className?: string
}

const SIZE_MAP = {
  sm: 'text-4xl w-14 h-14',
  md: 'text-5xl w-20 h-20',
  lg: 'text-6xl w-28 h-28',
  xl: 'text-7xl w-36 h-36',
}

export default function PokemonSprite({
  starter,
  size = 'md',
  animate = true,
  className = '',
}: PokemonSpriteProps) {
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
        background: 'radial-gradient(circle, #1a2a4a, #0f0f1a)',
        filter: `drop-shadow(0 0 16px ${info.typeColor}55)`,
      }}
    >
      <span role="img" aria-label={info.name}>{info.emoji}</span>
    </div>
  )
}
