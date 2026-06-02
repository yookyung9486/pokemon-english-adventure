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
      <div className="text-center">
        <p className="text-poke-yellow text-2xl mb-2">⚡</p>
        <p className="text-white/50 text-sm font-bold animate-pulse">로딩 중...</p>
      </div>
    </div>
  )
}
