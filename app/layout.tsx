import './globals.css'
import Link from 'next/link'

export const metadata = {
  title: 'Rayeva - AI Sustainability Commerce',
  description: 'AI-powered modules for sustainable commerce and impact reporting.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <nav>
          <Link href="/" className="logo">Rayeva</Link>
          <div className="nav-links">
            <Link href="/" className="nav-link">Dashboard</Link>
            <Link href="/catalog" className="nav-link">Catalog AI</Link>
            <Link href="/impact" className="nav-link">Impact AI</Link>
          </div>
          <button className="btn btn-primary">Sign In</button>
        </nav>
        <main>
          {children}
        </main>
      </body>
    </html>
  )
}
