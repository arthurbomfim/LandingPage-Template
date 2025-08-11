import './globals.css'
import { ReactNode } from 'react'

export const metadata = {
  title: 'ProdutoX — Solução que resolve Y',
  description: 'Landing template com Next.js + Tailwind',
  openGraph: {
    title: 'ProdutoX',
    description: 'Solução que resolve Y',
    images: '/images/og-image.png',
  }
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="antialiased bg-white text-black">
        {children}
      </body>
    </html>
  )
}
