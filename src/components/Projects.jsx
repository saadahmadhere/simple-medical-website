import { useState } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const projects = [
  {
    id: 1,
    title: 'FinTrack Dashboard',
    description: 'A real-time financial analytics dashboard with interactive charts, transaction management, and AI-powered spending insights.',
    tags: ['React', 'TypeScript', 'Recharts', 'Tailwind'],
    category: 'Web App',
    gradient: 'from-blue-50 to-indigo-50',
    accent: '#4F6EF7',
    year: '2024',
    href: '#',
  },
  {
    id: 2,
    title: 'Bloom — Design System',
    description: 'An open-source React component library with 40+ accessible components, dark/light mode, and a Figma plugin.',
    tags: ['React', 'Storybook', 'Radix UI', 'CSS'],
    category: 'Open Source',
    gradient: 'from-pink-50 to-rose-50',
    accent: '#E8572A',
    year: '2024',
    href: '#',
  },
  {
    id: 3,
    title: 'Nomad — Travel App',
    description: 'A travel planning app with AI itinerary generation, offline maps, and collaborative trip sharing features.',
    tags: ['Next.js', 'OpenAI API', 'Mapbox', 'Postgres'],
    category: 'Full Stack',
    gradient: 'from-emerald-50 to-teal-50',
    accent: '#0D9488',
    year: '2023',
    href: '#',
  },
  {
    id: 4,
    title: 'Slate — Note Taking',
    description: 'A minimal, keyboard-first note-taking app with Markdown support, backlinks, and real-time collaboration.',
    tags: ['React', 'TipTap', 'Supabase', 'Tailwind'],
    category: 'Web App',
    gradient: 'from-amber-50 to-yellow-50',
    accent: '#D4A853',
    year: '2023',
    href: '#',
  },
  {
    id: 5,
    title: 'Pulse — SaaS Landing',
    description: 'A high-converting SaaS landing page with scroll animations, pricing toggle, and seamless Stripe integration.',
    tags: ['Next.js', 'Framer Motion', 'Stripe', 'Tailwind'],
    category: 'Landing Page',
    gradient: 'from-violet-50 to-purple-50',
    accent: '#7C3AED',
    year: '2023',
    href: '#',
  },
  {
    id: 6,
    title: 'Studio Portfolio',
    description: 'A creative portfolio for a design studio with custom cursor, GSAP animations, and WebGL background effects.',
    tags: ['React', 'GSAP', 'Three.js', 'Styled Components'],
    category: 'Portfolio',
    gradient: 'from-slate-50 to-gray-50',
    accent: '#1A1A2E',
    year: '2022',
    href: '#',
  },
]

const categories = ['All', 'Web App', 'Full Stack', 'Landing Page', 'Open Source', 'Portfolio']

export default function Projects() {
  const [active, setActive] = useState('All')
  const ref = useScrollAnimation(0.05)

  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active)

  return (
    <section id="projects" className="py-28 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      <div ref={ref} className="max-w-6xl mx-auto px-6">
        <div className="opacity-0-init flex items-center gap-3 mb-4">
          <span className="font-mono text-xs font-medium text-accent tracking-widest uppercase">03 — Projects</span>
          <div className="flex-1 h-px bg-[#EAE4DB]" />
        </div>

        <div className="opacity-0-init flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-ink leading-tight">
            Selected <em className="not-italic text-accent">work</em>
          </h2>

          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  active === cat
                    ? 'bg-ink text-cream'
                    : 'bg-soft text-slate hover:bg-[#E8E2D9] border border-[#DDD7CE]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((project) => (
            <div
              key={project.id}
              className="scale-init group bg-white rounded-2xl border border-[#EAE4DB] overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Card visual */}
              <div className={`relative h-44 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}>
                <div
                  className="absolute inset-0 opacity-5"
                  style={{ backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)', backgroundSize: '24px 24px', color: project.accent }}
                />
                <span
                  className="font-display text-5xl font-black opacity-10 group-hover:opacity-20 transition-opacity duration-300 select-none"
                  style={{ color: project.accent }}
                >
                  {project.id.toString().padStart(2, '0')}
                </span>
                <div className="absolute top-3 right-3 flex gap-2">
                  <span className="px-2.5 py-1 bg-white/80 backdrop-blur-sm rounded-full font-mono text-xs text-slate border border-white/50">
                    {project.year}
                  </span>
                  <span
                    className="px-2.5 py-1 rounded-full font-mono text-xs text-white"
                    style={{ backgroundColor: project.accent }}
                  >
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-display text-xl font-bold text-ink mb-2 group-hover:text-accent transition-colors duration-200">
                  {project.title}
                </h3>
                <p className="font-body text-sm text-slate leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 bg-soft rounded-full font-mono text-xs text-slate border border-[#E0D9CE]">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-3 pt-3 border-t border-[#EAE4DB]">
                  <a
                    href={project.href}
                    className="flex items-center gap-1.5 text-xs font-medium text-ink hover:text-accent transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                    Live Demo
                  </a>
                  <a
                    href={project.href}
                    className="flex items-center gap-1.5 text-xs font-medium text-slate hover:text-accent transition-colors ml-auto"
                  >
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
