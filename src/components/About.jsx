const SKILLS = {
  Languages:         ['C#', 'Python', 'JavaScript', 'SQL'],
  Frontend:          ['React', 'HTML', 'CSS', 'TailwindCSS'],
  Backend:           ['ASP.NET Core', 'Django', 'Flask', 'REST APIs'],
  Databases:         ['MySQL', 'PostgreSQL', 'SQLite'],
  'Cloud & Tools':   ['Azure AZ-900', 'Codex CLI', 'Claude AI', 'Git', 'GitHub'],
}

const TIMELINE = [
  {
    period: 'Jan 2025 – Present',
    role: 'Internship — Software Development (C# / AI Tools)',
    org: 'KHP Informatik, Witten',
    desc: 'Building applications with C# and .NET. AI-assisted coding with Codex CLI & Claude AI. Applying Enterprise Clean Architecture in a professional workflow.',
  },
  {
    period: 'Oct 2022 – Sep 2024',
    role: 'M.Sc. Software Engineering',
    org: 'Nankai University, Tianjin, China',
    desc: 'Graduate studies in software architecture, distributed systems, and AI applications. Certificate: AI in Industrial Apps — RWTH Aachen (2023).',
  },
  {
    period: 'Feb 2020 – Jul 2021',
    role: 'Software Engineer',
    org: 'National Statistics and Information Authority, Kabul',
    desc: 'Developed web applications with Django MVT, REST APIs with Flask, and managed databases in MySQL, PostgreSQL, and SQLite.',
  },
  {
    period: 'Oct 2018 – Dec 2019',
    role: 'Junior Web Developer',
    org: 'Hosh-Zareen ICT, Kabul',
    desc: 'Built responsive web apps with HTML, CSS, JavaScript, and React. Implemented MySQL solutions for client-facing features.',
  },
]

const CERTS = [
  'AI in Industrial Apps – RWTH Aachen',
  'Microsoft Azure AZ-900 – FutureLearn',
  'Generative AI for Full-Stack Dev – LinkedIn',
  'React Basic & Advanced – Coursera',
  'Full-Stack JS (MongoDB, Node, React) – LinkedIn',
  'Cloud Computing – Univ. of Leeds',
  'TailwindCSS & CSS Essentials – Coursera',
  'Software Dev. with Python – FutureLearn',
]

export default function About() {
  return (
    <section id="about" className="py-28 bg-gray-50 dark:bg-navy-800 border-y border-gray-200 dark:border-navy-700">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="mb-16">
          <span className="inline-block text-xs font-bold tracking-widest uppercase
                           text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-navy-700
                           px-3 py-1.5 rounded-full mb-4">
            About Me
          </span>
          <h2 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white mb-4">
            Background & Skills
          </h2>
          <p className="text-base text-gray-500 dark:text-slate-400 max-w-xl leading-relaxed">
            Software engineer with international experience — from Kabul to Tianjin to Witten —
            combining an MSc in Software Engineering with real-world professional development.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-16">

          {/* Left — bio + timeline */}
          <div>
            <div className="space-y-4 text-gray-600 dark:text-slate-400 text-[15px] leading-relaxed mb-12">
              <p>
                I'm <span className="font-semibold text-gray-900 dark:text-white">Muhammad Hussain Royesh</span>, a software
                engineer living in <span className="font-semibold text-gray-900 dark:text-white">Witten, Germany</span>.
                I currently intern at <span className="font-semibold text-gray-900 dark:text-white">KHP Informatik</span>,
                building C# / .NET applications and integrating modern AI tools into professional development workflows.
              </p>
              <p>
                I hold an <span className="font-semibold text-gray-900 dark:text-white">MSc in Software Engineering from Nankai
                University</span> (China) and previously worked as a Software Engineer at the National Statistics and Information
                Authority in Kabul, building REST APIs with Python, Django, and Flask.
              </p>
              <p>
                I enjoy the full development spectrum — clean backend architecture in <span className="font-semibold text-gray-900 dark:text-white">ASP.NET Core</span>,
                data modelling in <span className="font-semibold text-gray-900 dark:text-white">PostgreSQL</span>, and interactive
                UIs with <span className="font-semibold text-gray-900 dark:text-white">React & TailwindCSS</span>. Actively
                seeking a junior developer role in German tech.
              </p>
            </div>

            {/* Timeline */}
            <p className="text-xs font-bold tracking-widest uppercase text-gray-400 dark:text-slate-500 mb-6">
              Experience & Education
            </p>
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-[5px] top-3 bottom-3 w-px bg-gray-200 dark:bg-navy-600" />

              <div className="space-y-8">
                {TIMELINE.map((item, i) => (
                  <div key={i} className="relative pl-8">
                    {/* Dot */}
                    <div className="absolute left-0 top-1.5 w-[11px] h-[11px] rounded-full
                                    bg-blue-600 dark:bg-blue-500 ring-4 ring-gray-50 dark:ring-navy-800" />
                    <span className="font-mono text-xs font-medium text-blue-600 dark:text-blue-400 tracking-wide">
                      {item.period}
                    </span>
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white mt-1">{item.role}</h4>
                    <span className="text-xs text-gray-400 dark:text-slate-500">{item.org}</span>
                    <p className="text-sm text-gray-500 dark:text-slate-400 leading-relaxed mt-2">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — skills + certs */}
          <div className="space-y-8">
            <div>
              <p className="text-xs font-bold tracking-widest uppercase text-gray-400 dark:text-slate-500 mb-5">
                Technical Skills
              </p>
              <div className="space-y-5">
                {Object.entries(SKILLS).map(([cat, items]) => (
                  <div key={cat}>
                    <p className="text-xs font-semibold text-gray-400 dark:text-slate-500 uppercase tracking-wider mb-2">{cat}</p>
                    <div className="flex flex-wrap gap-2">
                      {items.map(skill => (
                        <span
                          key={skill}
                          className="text-xs font-medium px-3 py-1.5 rounded-full
                                     bg-white dark:bg-navy-700 border border-gray-200 dark:border-navy-600
                                     text-gray-600 dark:text-slate-300
                                     hover:border-blue-400 dark:hover:border-blue-500
                                     hover:text-blue-600 dark:hover:text-blue-400
                                     transition-colors duration-150 cursor-default"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div className="rounded-xl border border-gray-200 dark:border-navy-600 bg-white dark:bg-navy-700 p-5">
              <p className="text-xs font-bold tracking-widest uppercase text-gray-400 dark:text-slate-500 mb-4">
                Languages
              </p>
              {[
                ['German',           'B2'],
                ['English',          'C1 — Proficient'],
                ['Persian (Dari)',   'Native'],
              ].map(([lang, level]) => (
                <div key={lang} className="flex justify-between items-center py-2.5 border-b border-gray-100 dark:border-navy-600 last:border-none last:pb-0">
                  <span className="text-sm font-medium text-gray-700 dark:text-slate-300">{lang}</span>
                  <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-navy-800 px-2.5 py-1 rounded-full">
                    {level}
                  </span>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div className="rounded-xl border border-gray-200 dark:border-navy-600 bg-white dark:bg-navy-700 p-5">
              <p className="text-xs font-bold tracking-widest uppercase text-gray-400 dark:text-slate-500 mb-4">
                Certifications
              </p>
              <ul className="space-y-2.5">
                {CERTS.map(cert => (
                  <li key={cert} className="flex items-start gap-2.5">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                    <span className="text-sm text-gray-600 dark:text-slate-400 leading-snug">{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
