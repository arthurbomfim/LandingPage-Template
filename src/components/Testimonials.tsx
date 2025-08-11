/* eslint-disable @next/next/no-img-element */
export default function Testimonials() {
  const testimonials = [
    {
      name: "Ana Souza",
      role: "CEO - Startup X",
      content:
        "A plataforma revolucionou nossa produtividade. Em poucas semanas já víamos resultados concretos!",
      image: "/images/testimonials/ana.jpg",
    },
    {
      name: "Carlos Pereira",
      role: "CTO - Empresa Y",
      content:
        "Integração simples e suporte excepcional. Conseguimos implementar tudo muito mais rápido que o previsto.",
      image: "/images/testimonials/carlos.jpg",
    },
    {
      name: "Mariana Lima",
      role: "Gerente de Projetos - Agência Z",
      content:
        "O produto é intuitivo, poderoso e o atendimento é impecável. Recomendo para qualquer negócio que queira crescer.",
      image: "/images/testimonials/mariana.jpg",
    },
  ]

  return (
    <section id="testimonials" className="bg-gray-50 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="sm:text-center">
          <h2 className="text-lg font-semibold text-indigo-600">Depoimentos</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            O que nossos clientes dizem
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            A opinião de quem já usa é a nossa melhor propaganda.
          </p>
        </div>

        <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="flex flex-col bg-white rounded-lg shadow-lg p-6"
            >
              <div className="flex items-center gap-4">
                <img
                  src={t.image}
                  alt={t.name}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{t.name}</h3>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              </div>
              <p className="mt-4 text-gray-600 italic">{t.content}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
