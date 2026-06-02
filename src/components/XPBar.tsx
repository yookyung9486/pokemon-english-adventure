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
          <span>레벨 {level}</span>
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
