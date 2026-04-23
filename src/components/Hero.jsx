import { useEffect, useRef } from 'react'

const socialLinks = [
  { label: 'GitHub', href: '#', icon: (
    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
  )},
  { label: 'LinkedIn', href: '#', icon: (
    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
  )},
  { label: 'Twitter', href: '#', icon: (
    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
  )},
]

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    const items = el.querySelectorAll('[data-delay]')
    items.forEach((item) => {
      const delay = item.getAttribute('data-delay')
      item.style.animationDelay = `${delay}ms`
      item.classList.add('animate-fade-up')
    })
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden bg-cream noise">
      {/* Background geometric shapes */}
      <div className="absolute top-20 right-0 w-[520px] h-[520px] rounded-full bg-gradient-to-br from-gold/10 to-accent/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-accent/5 blur-3xl pointer-events-none" />

      {/* Decorative grid lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{ backgroundImage: 'linear-gradient(#1A1A2E 1px, transparent 1px), linear-gradient(90deg, #1A1A2E 1px, transparent 1px)', backgroundSize: '60px 60px' }}
      />

      {/* Corner bracket decoration */}
      <div className="absolute top-32 right-12 hidden lg:block text-accent/20">
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
          <path d="M80 0H0V80" stroke="currentColor" strokeWidth="2"/>
        </svg>
      </div>
      <div className="absolute bottom-16 left-12 hidden lg:block text-accent/20 rotate-180">
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
          <path d="M80 0H0V80" stroke="currentColor" strokeWidth="2"/>
        </svg>
      </div>

      <div ref={heroRef} className="max-w-6xl mx-auto px-6 pt-24 pb-16 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: Text */}
        <div>
          {/* Tag */}
          <div
            data-delay="0"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-soft border border-[#E0D9CE] text-slate text-xs font-mono font-medium mb-8 opacity-0"
            style={{ animation: 'fadeUp 0.7s ease forwards' }}
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Available for freelance projects
          </div>

          {/* Headline */}
          <h1
            data-delay="100"
            className="font-display text-5xl md:text-6xl xl:text-7xl font-bold text-ink leading-[1.05] mb-6 opacity-0"
            style={{ animation: 'fadeUp 0.7s ease forwards' }}
          >
            Crafting
            <br />
            <em className="not-italic text-accent">digital</em>
            <br />
            experiences
          </h1>

          {/* Sub */}
          <p
            data-delay="200"
            className="font-body text-slate text-lg leading-relaxed max-w-md mb-10 opacity-0"
            style={{ animation: 'fadeUp 0.7s ease forwards' }}
          >
            Frontend developer specialising in React, performance, and interfaces that feel as good as they look.
          </p>

          {/* CTAs */}
          <div
            data-delay="300"
            className="flex flex-wrap gap-4 mb-12 opacity-0"
            style={{ animation: 'fadeUp 0.7s ease forwards' }}
          >
            <a
              href="#projects"
              onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="px-7 py-3.5 bg-ink text-cream font-medium rounded-full hover:bg-accent transition-colors duration-300 text-sm"
            >
              View My Work
            </a>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="px-7 py-3.5 border border-ink/20 text-ink font-medium rounded-full hover:border-accent hover:text-accent transition-colors duration-300 text-sm"
            >
              Let's Talk
            </a>
          </div>

          {/* Social + Stats */}
          <div
            data-delay="400"
            className="flex items-center gap-6 opacity-0"
            style={{ animation: 'fadeUp 0.7s ease forwards' }}
          >
            <div className="flex items-center gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full border border-[#D5CEC4] flex items-center justify-center text-slate hover:text-accent hover:border-accent transition-colors duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
            <span className="w-px h-6 bg-[#D5CEC4]" />
            <div className="flex gap-5 text-sm">
              <div>
                <span className="font-display font-bold text-ink text-lg">4+</span>
                <span className="text-slate ml-1">yrs exp</span>
              </div>
              <div>
                <span className="font-display font-bold text-ink text-lg">30+</span>
                <span className="text-slate ml-1">projects</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visual card */}
        <div
          data-delay="200"
          className="hidden lg:block opacity-0"
          style={{ animation: 'fadeUp 0.7s ease forwards' }}
        >
          <div className="relative">
            {/* Main card */}
            <div className="relative bg-white rounded-3xl shadow-2xl shadow-ink/8 p-8 border border-[#EAE4DB]">
              {/* Avatar placeholder */}
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-gold/30 to-accent/20 flex items-center justify-center mb-6 text-3xl font-display font-bold text-accent">
                AM
              </div>
              <h3 className="font-display text-2xl font-bold text-ink mb-1">Alex Morgan</h3>
              <p className="font-mono text-xs text-accent mb-6">Frontend Developer</p>

              {/* Mini skill bars */}
              {[
                { name: 'React / Next.js', pct: 95 },
                { name: 'TypeScript', pct: 88 },
                { name: 'UI / Design Systems', pct: 82 },
              ].map((skill) => (
                <div key={skill.name} className="mb-4">
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="font-medium text-ink">{skill.name}</span>
                    <span className="font-mono text-slate">{skill.pct}%</span>
                  </div>
                  <div className="h-1.5 bg-soft rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-accent to-gold rounded-full"
                      style={{ width: `${skill.pct}%` }}
                    />
                  </div>
                </div>
              ))}

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-6">
                {['React', 'Tailwind', 'Vite', 'Figma', 'Node.js'].map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-soft rounded-full text-xs font-medium text-slate border border-[#E0D9CE]">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -top-4 -right-4 bg-accent text-cream px-4 py-2 rounded-2xl text-sm font-medium shadow-lg">
              Open to work 🎯
            </div>

            {/* Floating stat card */}
            <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-xl border border-[#EAE4DB] px-4 py-3">
              <p className="font-mono text-xs text-slate">Client satisfaction</p>
              <p className="font-display text-2xl font-bold text-ink">98%<span className="text-accent">.</span></p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate/50">
        <span className="font-mono text-xs tracking-widest uppercase">scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-slate/30 to-transparent animate-pulse" />
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  )
}
