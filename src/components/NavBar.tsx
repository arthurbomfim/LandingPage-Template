'use client'
import Link from 'next/link'
import { useState } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav className="bg-white text-black shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold text-lg">ProdutoX</Link>
        <div className="hidden md:flex gap-6 items-center">
          <a href="#features" className="hover:text-indigo-600">Features</a>
          <a href="#pricing" className="hover:text-indigo-600">Preços</a>
          <a href="#faq" className="hover:text-indigo-600">FAQ</a>
          <a href="#contact" className="bg-indigo-600 text-white px-4 py-2 rounded-md">Teste grátis</a>
        </div>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Abrir menu">Menu</button>
      </div>

      {open && (
        <div className="md:hidden px-6 pb-4 flex flex-col gap-2">
          <a href="#features">Features</a>
          <a href="#pricing">Preços</a>
          <a href="#faq">FAQ</a>
          <a href="#contact" className="mt-2 bg-indigo-600 text-white px-4 py-2 rounded-md">Teste grátis</a>
        </div>
      )}
    </nav>
  )
}
