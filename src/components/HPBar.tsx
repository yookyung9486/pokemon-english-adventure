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
