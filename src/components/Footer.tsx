export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-0">
          <div className="text-white font-bold text-xl">
            ProdutoX
          </div>

          <nav className="flex space-x-6">
            <a href="#features" className="hover:text-white">Features</a>
            <a href="#pricing" className="hover:text-white">Preços</a>
            <a href="#testimonials" className="hover:text-white">Depoimentos</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
            <a href="#contact" className="hover:text-white">Contato</a>
          </nav>

          <div className="flex space-x-6">
            <a
              href="https://twitter.com/yourprofile"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
              className="hover:text-white"
            >
              <svg
                className="w-6 h-6 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M23 3a10.9 10.9 0 01-3.14 0.86A4.48 4.48 0 0022.4.36a9.15 9.15 0 01-2.88 1.1 4.52 4.52 0 00-7.69 4.12A12.84 12.84 0 013 2.1a4.48 4.48 0 001.4 6.02 4.48 4.48 0 01-2.05-.57v.06a4.52 4.52 0 003.62 4.44 4.52 4.52 0 01-2.03.08 4.52 4.52 0 004.21 3.13 9.07 9.07 0 01-5.62 1.94A9.16 9.16 0 012 19.54a12.82 12.82 0 006.94 2.04c8.33 0 12.88-6.9 12.88-12.88 0-.2 0-.42-.02-.62A9.18 9.18 0 0023 3z" />
              </svg>
            </a>

            <a
              href="https://linkedin.com/in/yourprofile"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-white"
            >
              <svg
                className="w-6 h-6 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M4.98 3.5A2.5 2.5 0 002.5 6v12a2.5 2.5 0 002.48 2.5h14a2.5 2.5 0 002.5-2.5V6a2.5 2.5 0 00-2.5-2.5h-14zm4.9 14.5h-2.6v-7h2.6v7zm-1.3-8.1a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm9.7 8.1h-2.6v-3.5c0-.9-1-1-1-1s-1 .1-1 1v3.5h-2.6v-7h2.6v1.1c.5-.9 1.8-1 2.5-1 2 0 2.5 1.3 2.5 2.8v4.1z" />
              </svg>
            </a>

            <a
              href="https://github.com/yourprofile"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-white"
            >
              <svg
                className="w-6 h-6 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12 2C6.48 2 2 6.58 2 12.18c0 4.53 2.87 8.37 6.84 9.73.5.09.66-.22.66-.5 0-.25-.01-.91-.01-1.79-2.78.62-3.37-1.37-3.37-1.37-.45-1.15-1.11-1.46-1.11-1.46-.91-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.54 2.34 1.1 2.91.84.09-.66.35-1.1.64-1.35-2.22-.26-4.56-1.14-4.56-5.05 0-1.11.39-2.02 1.03-2.73-.1-.26-.45-1.3.1-2.7 0 0 .84-.27 2.75 1.03A9.5 9.5 0 0112 7.53c.85 0 1.7.11 2.5.32 1.9-1.3 2.75-1.03 2.75-1.03.56 1.4.2 2.44.1 2.7.64.7 1.03 1.62 1.03 2.73 0 3.92-2.34 4.79-4.57 5.04.36.31.69.92.69 1.85 0 1.33-.01 2.41-.01 2.74 0 .28.16.6.67.5A10.02 10.02 0 0022 12.18C22 6.58 17.52 2 12 2z" />
              </svg>
            </a>
          </div>
        </div>

        <p className="mt-10 text-center text-sm text-gray-400">
          &copy; {new Date().getFullYear()} ProdutoX. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
