import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Gantyada Koushik - Frontend Developer',
  description: 'Professional portfolio of Gantyada Koushik, a Frontend Developer with expertise in React, Next.js, and modern web technologies.',
  keywords: 'Frontend Developer, React, Next.js, JavaScript, Portfolio',
  authors: [{ name: 'Gantyada Koushik' }],
  creator: 'Gantyada Koushik',
  openGraph: {
    title: 'Gantyada Koushik - Frontend Developer',
    description: 'Professional portfolio of Gantyada Koushik, a Frontend Developer with expertise in React, Next.js, and modern web technologies.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} gradient-bg dark:gradient-bg-dark transition-colors duration-300`}>
        {children}
      </body>
    </html>
  )
} 