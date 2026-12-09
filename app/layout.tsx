import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Manrope } from 'next/font/google'
import './globals.css'

const serif = Cormorant_Garamond({ subsets: ['latin'], variable: '--font-heading', weight: ['400', '500', '600'], style: ['normal', 'italic'] })
const sans = Manrope({ subsets: ['latin'], variable: '--font-body' })

export const metadata: Metadata = {
  title: 'Kube₹Path Investments | Path to Prosperity',
  description: 'Kube₹Path Investments offers a personalised, goal-oriented approach to your financial journey.',
}

export const viewport: Viewport = { themeColor: '#164D40', colorScheme: 'light' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`bg-background ${serif.variable} ${sans.variable}`}><body className="font-sans antialiased">{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
