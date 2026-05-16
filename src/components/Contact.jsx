function ArrowIcon() {
  return (
    <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M7 17L17 7M7 7h10v10"/>
    </svg>
  )
}

const LINKS = [
  {
    label: 'Email',
    value: 'Muhammadhussian.royesh1@gmail.com',
    href: 'mailto:Muhammadhussian.royesh1@gmail.com',
    icon: (
      <svg width="19" height="19" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
  },
  {
    label: 'GitHub',
    value: 'github.com/Hussain-Royesh',
    href: 'https://github.com/Hussain-Royesh',
    icon: (
      <svg width="19" height="19" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/muhammad-hussain-royesh',
    href: 'https://linkedin.com/in/muhammad-hussain-royesh-0a44801b8',
    icon: (
      <svg width="19" height="19" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
]

const INPUT_BASE = `w-full px-4 py-3 rounded-lg text-sm
  bg-gray-50 dark:bg-navy-800 border border-gray-200 dark:border-navy-600
  text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-slate-500
  focus:outline-none focus:border-blue-500 dark:focus:border-blue-400
  focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-blue-400/20
  transition-all duration-150 font-sans`

export default function Contact() {
  return (
    <section id="contact" className="py-28 bg-gray-50 dark:bg-navy-800 border-t border-gray-200 dark:border-navy-700">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left */}
          <div>
            <span className="inline-block text-xs font-bold tracking-widest uppercase
                             text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-navy-700
                             px-3 py-1.5 rounded-full mb-4">
              Contact
            </span>
            <h2 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white mb-4">
              Let's Work Together
            </h2>
            <p className="text-base text-gray-500 dark:text-slate-400 max-w-md leading-relaxed mb-10">
              I'm actively looking for a junior developer role in Germany — particularly .NET / C#,
              Python backend, or full-stack. Feel free to reach out directly or drop me a message.
            </p>

            <div className="flex flex-col gap-3">
              {LINKS.map(({ label, value, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                  className="group flex items-center gap-4 p-4 rounded-xl border
                             bg-white dark:bg-navy-700
                             border-gray-200 dark:border-navy-600
                             hover:border-blue-400 dark:hover:border-blue-500
                             hover:shadow-lg hover:shadow-blue-600/10
                             hover:translate-x-1
                             transition-all duration-200"
                >
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0
                                  bg-blue-50 dark:bg-navy-800 border border-blue-100 dark:border-navy-600
                                  text-blue-600 dark:text-blue-400">
                    {icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-bold tracking-widest uppercase text-gray-400 dark:text-slate-500 mb-0.5">
                      {label}
                    </p>
                    <p className="text-sm font-medium text-gray-800 dark:text-slate-200 truncate">{value}</p>
                  </div>
                  <span className="text-gray-300 dark:text-slate-600 group-hover:text-blue-500 dark:group-hover:text-blue-400
                                   group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150">
                    <ArrowIcon />
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div className="lg:sticky lg:top-24">
            <div className="p-8 rounded-2xl border border-gray-200 dark:border-navy-600
                            bg-white dark:bg-navy-700 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Send a message</h3>
              <form
                onSubmit={e => { e.preventDefault(); alert('Message sent! Wire up your backend here.') }}
                className="space-y-4"
              >
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                    Name
                  </label>
                  <input id="name" name="name" type="text" placeholder="Max Mustermann" required className={INPUT_BASE} />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                    Email
                  </label>
                  <input id="email" name="email" type="email" placeholder="max@firma.de" required className={INPUT_BASE} />
                </div>
                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="message" name="message" rows={5}
                    placeholder="Tell me about your project or opportunity..."
                    required
                    className={`${INPUT_BASE} resize-none`}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 px-6 rounded-lg font-semibold text-sm text-white
                             bg-blue-600 hover:bg-blue-700
                             shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40
                             hover:-translate-y-0.5
                             transition-all duration-200"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
