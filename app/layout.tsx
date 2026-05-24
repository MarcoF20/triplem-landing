/**
 * Root Layout - Application Shell
 * 
 * Configures global providers, fonts, and metadata for the application.
 * Includes theme support (light/dark mode) and analytics integration.
 */

import type { Metadata } from 'next'
import { Arimo } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

// Configure primary font
const geist = Arimo({ 
  subsets: ["latin"],
  weight: '400'
})

// SEO and page metadata
export const metadata: Metadata = {
  title: 'Triple M | Diseño & Desarrollo Web',
  description: 'Agencia de desarrollo de soluciones tecnologicas a negocios',

}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html 
      lang="en" 
      className={`${geist.className} bg-background scroll-smooth`} 
      suppressHydrationWarning
    >
      <body className="antialiased transition-colors duration-300">
        {/* Theme provider enables dark/light mode switching */}
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
        
        {/* Analytics only in production */}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
