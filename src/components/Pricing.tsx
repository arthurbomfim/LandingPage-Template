export default function Pricing() {
  const plans = [
    {
      name: "Básico",
      price: "R$ 29/mês",
      description: "Ideal para quem está começando.",
      features: [
        "Acesso a funcionalidades essenciais",
        "Suporte por e-mail",
        "1 usuário",
      ],
      popular: false,
    },
    {
      name: "Profissional",
      price: "R$ 79/mês",
      description: "Perfeito para pequenas equipes.",
      features: [
        "Todas as funcionalidades do Básico",
        "Suporte por chat",
        "Até 5 usuários",
        "Relatórios avançados",
      ],
      popular: true,
    },
    {
      name: "Empresarial",
      price: "R$ 199/mês",
      description: "Para empresas que precisam de mais recursos.",
      features: [
        "Todas as funcionalidades do Profissional",
        "Gerente de conta dedicado",
        "Usuários ilimitados",
        "Integrações personalizadas",
      ],
      popular: false,
    },
  ]

  return (
    <section id="pricing" className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="sm:text-center">
          <h2 className="text-lg font-semibold text-indigo-600">Planos e preços</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Escolha o plano ideal para você
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Preços simples e transparentes, sem taxas ocultas.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`flex flex-col rounded-2xl border border-gray-200 shadow-sm p-8 ${
                plan.popular ? "border-indigo-600 shadow-lg" : ""
              }`}
            >
              {plan.popular && (
                <span className="inline-block mb-4 text-sm font-semibold text-indigo-600">
                  Mais popular
                </span>
              )}
              <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
              <p className="mt-2 text-gray-600">{plan.description}</p>
              <p className="mt-6 text-3xl font-bold text-gray-900">{plan.price}</p>

              <ul className="mt-6 space-y-3 flex-1">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-2">
                    <svg
                      className="w-5 h-5 text-green-500 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-8 block w-full rounded-md px-4 py-2 text-center font-semibold ${
                  plan.popular
                    ? "bg-indigo-600 text-white hover:bg-indigo-700"
                    : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                }`}
              >
                Escolher plano
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
