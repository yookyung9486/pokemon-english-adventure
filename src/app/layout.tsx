import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '포켓몬 영어 어드벤처',
  description: '포켓몬과 함께 영어를 배워요!',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="bg-poke-darker text-white font-game antialiased">
        {children}
      </body>
    </html>
  )
}
