import './Hero.css'

const STACK = ['C#', '.NET', 'Python', 'React', 'Django', 'Azure', 'TailwindCSS', 'SQL']

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-16 overflow-hidden
                 bg-white dark:bg-navy-900"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 hero-glow pointer-events-none" />
      <div className="absolute inset-0 dot-grid opacity-100 dark:opacity-100 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 w-full py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — text */}
          <div>
            <p className="text-sm font-semibold tracking-widest uppercase text-blue-600 dark:text-blue-400 mb-4">
              Hi, I'm
            </p>

            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]
                           text-gray-900 dark:text-white mb-4">
              Muhammad<br />
              <span className="text-blue-600 dark:text-blue-400">Hussain</span> Royesh
            </h1>

            <h2 className="text-xl font-medium text-gray-500 dark:text-slate-400 mb-6">
              Software Engineer &nbsp;·&nbsp; Junior .NET / C# Developer
            </h2>

            <p className="text-base leading-relaxed text-gray-600 dark:text-slate-400 max-w-lg mb-8">
              Based in <span className="font-semibold text-gray-900 dark:text-white">Witten, Germany</span>.
              Building backend services and web apps with C#, Python, and React.
              Currently at <span className="font-semibold text-gray-900 dark:text-white">KHP Informatik</span> — MSc from Nankai University.
              Open to junior developer roles in German tech.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 mb-10">
              <a
                href="#projects"
                className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700
                           text-white font-semibold text-sm
                           shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40
                           transition-all duration-200 hover:-translate-y-0.5"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="px-6 py-3 rounded-lg border border-gray-300 dark:border-navy-600
                           text-gray-700 dark:text-slate-300 font-semibold text-sm
                           hover:bg-gray-100 dark:hover:bg-navy-700
                           hover:border-gray-400 dark:hover:border-navy-500
                           transition-all duration-200 hover:-translate-y-0.5"
              >
                Get in Touch
              </a>
            </div>

            {/* Stack badges */}
            <div className="flex flex-wrap gap-2">
              {STACK.map(tech => (
                <span
                  key={tech}
                  className="font-mono text-xs font-medium px-3 py-1.5 rounded-full
                             bg-blue-50 dark:bg-navy-700 border border-blue-100 dark:border-navy-600
                             text-blue-700 dark:text-blue-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Right — code window */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-md rounded-xl overflow-hidden border border-gray-200 dark:border-navy-600
                            shadow-2xl shadow-black/10 dark:shadow-black/50">
              {/* Title bar */}
              <div className="flex items-center gap-2 px-4 py-3
                              bg-gray-100 dark:bg-navy-800 border-b border-gray-200 dark:border-navy-600">
                <span className="w-3 h-3 rounded-full bg-red-400" />
                <span className="w-3 h-3 rounded-full bg-yellow-400" />
                <span className="w-3 h-3 rounded-full bg-green-400" />
                <span className="ml-3 font-mono text-xs text-gray-400 dark:text-slate-500">developer.cs</span>
              </div>
              {/* Code */}
              <pre className="font-mono text-sm leading-relaxed p-6
                              bg-gray-50 dark:bg-navy-800 text-gray-700 dark:text-slate-300
                              overflow-x-auto">
<code><span className="syn-keyword">public class</span> <span className="syn-class">Developer</span>
{'{'}
  <span className="syn-keyword">public string</span> Name =
    <span className="syn-string">"M. H. Royesh"</span>;

  <span className="syn-keyword">public string</span> Location =
    <span className="syn-string">"Witten, DE 🇩🇪"</span>;

  <span className="syn-keyword">public string[]</span> Stack = {'{'}
    <span className="syn-string">"C#"</span>, <span className="syn-string">".NET"</span>,
    <span className="syn-string">"Python"</span>, <span className="syn-string">"React"</span>,
    <span className="syn-string">"Azure"</span>, <span className="syn-string">"Django"</span>
  {'}'};

  <span className="syn-keyword">public bool</span> OpenToWork =
    <span className="syn-keyword">true</span>;
{'}'}</code></pre>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-1 opacity-30">
        <div className="w-px h-12 bg-gradient-to-b from-gray-400 dark:from-slate-500 to-transparent animate-scroll-down" />
      </div>
    </section>
  )
}
