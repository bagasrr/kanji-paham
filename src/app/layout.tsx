import type { Metadata } from 'next'
import { BIZ_UDPGothic, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import NextTopLoader from 'nextjs-toploader'
import { ThemeProvider } from '@/components/ThemeProvider'
import { LanguageProvider } from '@/components/LanguageProvider'
import { ToastProvider } from '@/components/Toast'
import { AppShell } from '@/components/AppShell'
import { GuestAttemptClaim } from '@/components/GuestAttemptClaim'

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

const bizUdpGothic = BIZ_UDPGothic({
  subsets: ['latin'],
  weight: ['400', '700'],
  preload: false,
  variable: '--font-biz-udp',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'KanjiPaham',
  description: 'Belajar Kanji dan Kana Jepang secara mobile-first, terstruktur, dan efektif.',
  icons: {
    icon: [
      { url: '/assets/KanjiPahamLogo.png', type: 'image/png' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    shortcut: '/assets/KanjiPahamLogo.png',
    apple: '/assets/KanjiPahamLogo.png',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${plusJakartaSans.variable} ${bizUdpGothic.variable}`} suppressHydrationWarning>
      <body className="bg-background min-h-screen antialiased relative">
        <NextTopLoader
          color="#800020"
          initialPosition={0.08}
          crawlSpeed={200}
          height={3}
          crawl={true}
          showSpinner={false}
          easing="ease"
          speed={200}
          shadow="0 0 10px rgba(128, 0, 32, 0.5), 0 0 5px rgba(128, 0, 32, 0.3)"
        />
        <LanguageProvider>
          <ThemeProvider>
            <ToastProvider>
              <GuestAttemptClaim />
              <AppShell>{children}</AppShell>
            </ToastProvider>
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  )
}
