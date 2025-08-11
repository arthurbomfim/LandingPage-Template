export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-indigo-600 to-blue-500 text-white">
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold">Resolva X em minutos</h1>
        <p className="mt-4 text-lg opacity-90">Subtítulo que comunica benefício principal.</p>
        <div className="mt-8 flex justify-center gap-4">
          <a href="#pricing" className="bg-white text-indigo-600 px-6 py-3 rounded-md font-semibold">Experimentar grátis</a>
          <a href="#features" className="border border-white px-6 py-3 rounded-md">Saiba mais</a>
        </div>
      </div>
    </section>
  )
}
