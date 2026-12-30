import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { Geist } from 'next/font/google'
import './globals.css'
import { site } from '@/content/site'
import { buildMetadata } from '@/lib/metadata'
import { THEME_COLOR_DARK, THEME_SCRIPT } from '@/lib/theme-script'
import { Controls } from '@/components/controls'
import { FooterScene } from '@/components/footer-scene'
import { Pet } from '@/components/pet'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  // Dark is the default theme; the pre-paint script recolours this meta
  // tag when a saved light/blueprint preference applies.
  themeColor: THEME_COLOR_DARK,
}

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.role}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: ['software engineer', 'backend', 'React', 'Rust', 'Python', 'frontend', 'remote', 'freelance'],
  icons: {
    icon: [
      { url: '/icons/icon-32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: { url: '/icons/icon-180.png', sizes: '180x180' },
  },
  formatDetection: { email: false, address: false, telephone: false },
  ...buildMetadata({
    title: `${site.name} | ${site.role}`,
    description: site.description,
    path: '/',
  }),
};

const geist = Geist({
  variable: '--font-geist',
  subsets: ['latin'],
})

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      {/* suppressHydrationWarning: browser extensions add attributes to <body> before React loads */}
      <body suppressHydrationWarning className={`${geist.variable} bg-page text-fg antialiased`}>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-page focus:px-4 focus:py-2 focus:text-sm focus:text-fg focus:ring-1 focus:ring-line">Skip to content</a>
        <Controls />
        <Pet />
        <div className="flex min-h-screen w-full flex-col font-[family-name:var(--font-geist)]">
          <div className="relative w-full flex-1">{children}</div>
          <FooterScene />
        </div>
      </body>
    </html>
  )
}
