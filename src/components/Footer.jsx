export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-navy-700 bg-white dark:bg-navy-900">
      <div className="max-w-6xl mx-auto px-6 py-7 flex flex-col sm:flex-row items-center justify-between gap-4">

        <a href="#hero" className="font-mono text-base font-semibold text-gray-900 dark:text-white">
          <span className="text-blue-600 dark:text-blue-400">&lt;</span>
          HR
          <span className="text-blue-600 dark:text-blue-400">/&gt;</span>
        </a>

        <p className="text-sm text-gray-400 dark:text-slate-500 text-center">
          &copy; {new Date().getFullYear()} Muhammad Hussain Royesh &mdash; Witten, Germany
        </p>

        <div className="flex gap-5">
          {[
            ['GitHub',   'https://github.com/Hussain-Royesh'],
            ['LinkedIn', 'https://linkedin.com/in/muhammad-hussain-royesh-0a44801b8'],
            ['Email',    'mailto:Muhammadhussian.royesh1@gmail.com'],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto') ? undefined : '_blank'}
              rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
              className="text-sm text-gray-400 dark:text-slate-500
                         hover:text-blue-600 dark:hover:text-blue-400
                         transition-colors duration-150"
            >
              {label}
            </a>
          ))}
        </div>

      </div>
    </footer>
  )
}
