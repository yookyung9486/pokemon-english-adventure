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
