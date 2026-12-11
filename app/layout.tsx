import type { Metadata } from 'next'
import { Archivo } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SiteHeader } from '@/components/site/SiteHeader'
import './globals.css'

const sans = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-sans' })

const THEME = `var t;try{t=localStorage.getItem('readout-theme')}catch(e){}if(t!=='light')document.documentElement.classList.add('readout-dark')`

const DESCRIPTION = 'Proven founders + brilliant students = great companies. BUILD Ventures is a venture studio for the Kingdom economy.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.build-ventures.com'),
  title: { default: 'BUILD Ventures', template: '%s — BUILD' },
  description: DESCRIPTION,
  openGraph: {
    title: 'BUILD Ventures',
    description: DESCRIPTION,
    images: [{ url: '/images/build-ventures/spotlight/connor-6.jpg', width: 1280, height: 853, alt: 'BUILD Ventures' }],
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable} suppressHydrationWarning>
      <head>
        {/* Light or dark, as this browser last chose, before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: THEME }} />
        {/* Zuume Edge, the BUILD display face and wordmark (Adobe Fonts kit axv1uuz). */}
        <link rel="stylesheet" href="https://use.typekit.net/axv1uuz.css" />
      </head>
      <body>
        <SiteHeader />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
