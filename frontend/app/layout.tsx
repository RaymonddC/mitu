import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Navigation } from '@/components/Navigation'
import { Toaster } from '@/components/ui/toaster'
import { Providers } from './providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'MNEE Autonomous Payroll Agent',
  description: 'Automated payroll system powered by MNEE Network and Ethereum',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <div className="min-h-screen pb-16">
            <Navigation />
            <main>
              {children}
            </main>
          </div>
          <div role="note" className="fixed bottom-0 inset-x-0 z-50 bg-amber-300 px-4 py-2 text-center text-sm font-medium text-black">
            Hackathon demo, not a real payroll service. Do not connect a wallet that holds real money, and do not send real funds.
          </div>
          <Toaster />
        </Providers>
      </body>
    </html>
  )
}
