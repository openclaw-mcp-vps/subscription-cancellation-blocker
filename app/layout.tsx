import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Subscription Cancellation Blocker — Stop Churn Before It Happens',
  description: 'Monitor cancellation patterns, identify at-risk customers, and trigger retention campaigns automatically. Built for SaaS founders and subscription businesses.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d4490ce8-4922-4449-b06b-7758946928f4"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
