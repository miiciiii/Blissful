import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Blissful API',
  description: 'Modular backend for demographic and facility data',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
