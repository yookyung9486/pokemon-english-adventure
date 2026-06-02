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
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at 20% 50%, #16213e 0%, #0f0f1a 70%)' }}
    />
  )
}
