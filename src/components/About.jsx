import { useScrollAnimation } from '../hooks/useScrollAnimation'

const facts = [
  { emoji: '🎓', label: 'Education', value: 'B.Tech Computer Science' },
  { emoji: '📍', label: 'Location', value: 'San Francisco, CA' },
  { emoji: '💼', label: 'Experience', value: '4+ Years Frontend' },
  { emoji: '🌐', label: 'Languages', value: 'JS, TS, Python' },
]

export default function About() {
  const ref = useScrollAnimation(0.1)

  return (
    <section id="about" className="py-28 bg-white relative overflow-hidden">
      {/* Accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div ref={ref} className="max-w-6xl mx-auto px-6">
        {/* Section label */}
        <div className="opacity-0-init flex items-center gap-3 mb-4">
          <span className="font-mono text-xs font-medium text-accent tracking-widest uppercase">01 — About</span>
          <div className="flex-1 h-px bg-[#EAE4DB]" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left text */}
          <div>
            <h2 className="opacity-0-init font-display text-4xl md:text-5xl font-bold text-ink leading-tight mb-6">
              Turning ideas into<br />
              <em className="not-italic text-accent">pixel-perfect</em> reality
            </h2>
            <p className="opacity-0-init font-body text-slate leading-relaxed mb-5">
              Hey, I'm Alex — a frontend developer with a passion for building clean, fast, and accessible web experiences. I started coding at 16 and never looked back.
            </p>
            <p className="opacity-0-init font-body text-slate leading-relaxed mb-8">
              I bridge the gap between design and engineering — working closely with designers and product teams to ship interfaces that are both beautiful and technically solid. I care deeply about performance, accessibility, and delightful micro-interactions.
            </p>
            <a
              href="/resume.pdf"
              className="opacity-0-init inline-flex items-center gap-2 px-6 py-3 border border-ink/20 rounded-full text-sm font-medium text-ink hover:bg-ink hover:text-cream transition-all duration-300 group"
            >
              Download Resume
              <svg className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m0 0l-4-4m4 4l4-4" />
              </svg>
            </a>
          </div>

          {/* Right: Facts grid */}
          <div className="grid grid-cols-2 gap-4">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="scale-init bg-cream rounded-2xl p-6 border border-[#EAE4DB] hover:border-accent/30 hover:shadow-md transition-all duration-300 group"
              >
                <span className="text-2xl mb-3 block">{fact.emoji}</span>
                <p className="font-mono text-xs text-accent mb-1">{fact.label}</p>
                <p className="font-body font-semibold text-ink">{fact.value}</p>
              </div>
            ))}

            {/* Wide card */}
            <div className="scale-init col-span-2 bg-gradient-to-r from-ink to-slate rounded-2xl p-6 text-cream">
              <p className="font-mono text-xs text-gold mb-2">Currently</p>
              <p className="font-display text-lg font-semibold leading-snug">
                Building design systems at <span className="text-gold">TechCorp Inc.</span> &amp; taking on freelance projects.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
