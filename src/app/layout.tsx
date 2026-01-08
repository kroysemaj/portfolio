import type { Metadata, Viewport } from 'next'
import { ThemeProvider } from '@/components/providers/theme-provider'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'James York | Software Developer',
    template: '%s | James York',
  },
  description:
    'Full-stack developer building modern web applications with React, TypeScript, and Next.js. View my projects, read my blog, and get in touch.',
  keywords: [
    'software developer',
    'full-stack developer',
    'React',
    'TypeScript',
    'Next.js',
    'web development',
    'portfolio',
  ],
  authors: [{ name: 'James York' }],
  creator: 'James York',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://jamesyork.dev',
    siteName: 'James York',
    title: 'James York | Software Developer',
    description:
      'Full-stack developer building modern web applications with React, TypeScript, and Next.js.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'James York | Software Developer',
    description:
      'Full-stack developer building modern web applications with React, TypeScript, and Next.js.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: '#121212' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {/* Skip to content link for accessibility */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground focus:outline-none"
          >
            Skip to main content
          </a>

          <div className="relative flex min-h-screen flex-col">
            <Header />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
