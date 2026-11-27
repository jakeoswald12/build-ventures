import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { SiteHeader } from '@/components/site/SiteHeader'
import './globals.css'

const DESCRIPTION = 'Proven founders + brilliant students = great companies. BUILD Ventures is a venture studio for the Kingdom economy.'

export const metadata: Metadata = {
  metadataBase: new URL('https://build-ventures.com'),
  title: { default: 'BUILD Ventures', template: '%s · BUILD Ventures' },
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
    <html lang="en">
      <head>
        {/* Zuume Edge, the brand's display face (Adobe Fonts kit axv1uuz). */}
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
