export default function Features() {
  const features = [
    {
      title: "Rápido e eficiente",
      description: "Nosso produto foi otimizado para oferecer a melhor performance, reduzindo tempo de espera e aumentando produtividade.",
      icon: (
        <svg
          className="w-6 h-6 text-indigo-600"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m4-4h.01M12 2a10 10 0 11-4.546 18.746" />
        </svg>
      ),
    },
    {
      title: "Fácil integração",
      description: "Compatível com as principais ferramentas e plataformas, facilitando a adoção no seu fluxo de trabalho.",
      icon: (
        <svg
          className="w-6 h-6 text-indigo-600"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 17l4 4 4-4m0-6l-4-4-4 4" />
        </svg>
      ),
    },
    {
      title: "Suporte dedicado",
      description: "Equipe pronta para ajudar, garantindo que você tenha sempre a melhor experiência possível com nosso produto.",
      icon: (
        <svg
          className="w-6 h-6 text-indigo-600"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636l-1.414 1.414M6.343 17.657l-1.414 1.414M12 8v4l3 3m6 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  ]

  return (
    <section id="features" className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="sm:text-center">
          <h2 className="text-lg font-semibold text-indigo-600">Por que escolher nosso produto</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Recursos que fazem a diferença
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Criamos soluções pensando em performance, simplicidade e suporte para que você alcance resultados rapidamente.
          </p>
        </div>

        <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, idx) => (
            <div key={idx} className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-indigo-50">
                  {feature.icon}
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{feature.title}</h3>
                <p className="mt-2 text-base text-gray-600">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
