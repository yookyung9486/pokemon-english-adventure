'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { getSession } from '@/lib/auth'

export default function RootPage() {
  const router = useRouter()

  useEffect(() => {
    const session = getSession()
    if (session) {
      router.replace('/home')
    } else {
      router.replace('/login')
    }
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-poke-darker">
      <div className="text-center">
        <p className="text-poke-yellow text-2xl mb-2">⚡</p>
        <p className="text-white/50 text-sm font-bold animate-pulse">로딩 중...</p>
      </div>
    </div>
  )
}
