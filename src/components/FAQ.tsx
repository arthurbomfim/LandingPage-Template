'use client'
import { useState } from 'react'

const faqData = [
  {
    question: "Como funciona o período de teste gratuito?",
    answer:
      "Você pode usar todas as funcionalidades gratuitamente durante 14 dias, sem precisar de cartão de crédito.",
  },
  {
    question: "Posso cancelar minha assinatura a qualquer momento?",
    answer:
      "Sim! Você pode cancelar sua assinatura diretamente pelo painel, sem burocracia e sem taxas extras.",
  },
  {
    question: "Existe suporte para integração com outras ferramentas?",
    answer:
      "Sim, oferecemos APIs e integrações nativas com as principais plataformas do mercado.",
  },
  {
    question: "Quais métodos de pagamento são aceitos?",
    answer:
      "Aceitamos cartões de crédito, débito e boleto bancário para facilitar sua contratação.",
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  function toggle(index: number) {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="bg-white py-16 sm:py-24">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <h2 className="text-lg font-semibold text-indigo-600 text-center">Perguntas Frequentes</h2>
        <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 text-center sm:text-4xl">
          Dúvidas? Nós respondemos.
        </p>

        <div className="mt-10 space-y-4">
          {faqData.map(({ question, answer }, idx) => {
            const isOpen = openIndex === idx
            return (
              <div key={idx} className="border border-gray-200 rounded-lg">
                <button
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  id={`faq-button-${idx}`}
                  className="flex w-full justify-between items-center p-4 text-left font-medium text-gray-900 focus:outline-none focus-visible:ring focus-visible:ring-indigo-500 rounded-lg"
                >
                  <span>{question}</span>
                  <svg
                    className={`w-6 h-6 text-indigo-600 transform transition-transform duration-300 ${
                      isOpen ? 'rotate-45' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                </button>
                <div
                  id={`faq-panel-${idx}`}
                  role="region"
                  aria-labelledby={`faq-button-${idx}`}
                  className={`px-4 pb-4 text-gray-700 transition-max-height duration-300 overflow-hidden ${
                    isOpen ? 'max-h-96 pt-2' : 'max-h-0'
                  }`}
                >
                  {isOpen && <p>{answer}</p>}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
