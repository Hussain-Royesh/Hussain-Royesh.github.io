function GitHubIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
    </svg>
  )
}

function ExternalIcon() {
  return (
    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
      <polyline points="15 3 21 3 21 9"/>
      <line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
  )
}

function FolderIcon() {
  return (
    <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
    </svg>
  )
}

const PROJECTS = [
  {
    title: 'Enterprise .NET Application',
    desc: 'C# / .NET application built at KHP Informatik, Witten. Applies Clean Architecture, integrates AI-assisted workflows (Codex CLI, Claude AI), and follows enterprise project structure standards.',
    tags: ['C#', '.NET', 'Clean Architecture', 'Codex CLI'],
    github: 'https://github.com/Hussain-Royesh',
    live: null,
    featured: true,
  },
  {
    title: 'Government Statistics REST API',
    desc: 'Backend REST API for the National Statistics and Information Authority of Afghanistan. Built with Django & Flask using MVT architecture, backed by PostgreSQL and MySQL databases.',
    tags: ['Python', 'Django', 'Flask', 'REST API', 'PostgreSQL'],
    github: 'https://github.com/Hussain-Royesh',
    live: null,
    featured: true,
  },
  {
    title: 'Responsive React Web App',
    desc: 'Single-page application built with React and TailwindCSS. Features dynamic components, client-side routing, and MySQL-backed data management developed at Hosh-Zareen ICT.',
    tags: ['React', 'JavaScript', 'TailwindCSS', 'MySQL'],
    github: 'https://github.com/Hussain-Royesh',
    live: null,
    featured: false,
  },
  {
    title: 'Full-Stack JS Dashboard',
    desc: 'Full-stack JavaScript application using MongoDB, Node.js, and React. Features CRUD operations, REST API integration, and a responsive dashboard layout.',
    tags: ['React', 'Node.js', 'MongoDB', 'REST API'],
    github: 'https://github.com/Hussain-Royesh',
    live: null,
    featured: false,
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-28 bg-white dark:bg-navy-900">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="mb-16">
          <span className="inline-block text-xs font-bold tracking-widest uppercase
                           text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-navy-700
                           px-3 py-1.5 rounded-full mb-4">
            Work
          </span>
          <h2 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white mb-4">
            Selected Projects
          </h2>
          <p className="text-base text-gray-500 dark:text-slate-400 max-w-xl leading-relaxed">
            Projects built across professional experience and coursework — spanning .NET backends,
            Python APIs, and React frontends.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PROJECTS.map(p => (
            <article
              key={p.title}
              className="group relative flex flex-col p-6 rounded-xl border
                         bg-white dark:bg-navy-800
                         border-gray-200 dark:border-navy-700
                         hover:border-blue-400 dark:hover:border-blue-500
                         hover:shadow-xl hover:shadow-blue-600/10 dark:hover:shadow-blue-500/10
                         hover:-translate-y-1
                         transition-all duration-200"
            >
              {p.featured && (
                <span className="absolute top-4 right-4 text-[10px] font-bold tracking-widest uppercase
                                 text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-navy-700
                                 px-2 py-0.5 rounded-full">
                  Featured
                </span>
              )}

              {/* Top row */}
              <div className="flex items-center justify-between mb-5">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center
                                bg-blue-50 dark:bg-navy-700 border border-blue-100 dark:border-navy-600
                                text-blue-600 dark:text-blue-400">
                  <FolderIcon />
                </div>
                <div className="flex items-center gap-2">
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View on GitHub"
                      className="w-8 h-8 flex items-center justify-center rounded-lg border
                                 border-gray-200 dark:border-navy-600
                                 text-gray-400 dark:text-slate-500
                                 hover:text-gray-900 dark:hover:text-white
                                 hover:border-gray-400 dark:hover:border-slate-400
                                 hover:bg-gray-50 dark:hover:bg-navy-700
                                 transition-all duration-150"
                    >
                      <GitHubIcon />
                    </a>
                  )}
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View live"
                      className="w-8 h-8 flex items-center justify-center rounded-lg border
                                 border-gray-200 dark:border-navy-600
                                 text-gray-400 dark:text-slate-500
                                 hover:text-gray-900 dark:hover:text-white
                                 hover:border-gray-400 dark:hover:border-slate-400
                                 hover:bg-gray-50 dark:hover:bg-navy-700
                                 transition-all duration-150"
                    >
                      <ExternalIcon />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2 leading-snug
                             group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {p.title}
              </h3>
              <p className="text-sm text-gray-500 dark:text-slate-400 leading-relaxed flex-1 mb-5">
                {p.desc}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {p.tags.map(tag => (
                  <span
                    key={tag}
                    className="font-mono text-[11px] font-medium px-2.5 py-1 rounded
                               bg-gray-100 dark:bg-navy-700
                               text-gray-500 dark:text-slate-400
                               border border-gray-200 dark:border-navy-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Footer link */}
        <div className="mt-12 flex justify-center">
          <a
            href="https://github.com/Hussain-Royesh"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border
                       border-gray-200 dark:border-navy-600
                       text-sm font-semibold text-gray-700 dark:text-slate-300
                       hover:bg-gray-100 dark:hover:bg-navy-700
                       hover:border-gray-400 dark:hover:border-navy-500
                       hover:-translate-y-0.5
                       transition-all duration-200"
          >
            <GitHubIcon />
            View all on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
