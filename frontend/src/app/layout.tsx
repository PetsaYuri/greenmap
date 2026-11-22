import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GreenMap',
  description: 'Моніторинг впливу зелених насаджень на екологічний стан міста',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="uk" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  )
}
