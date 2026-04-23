import { useScrollAnimation } from '../hooks/useScrollAnimation'

const skills = [
  { name: 'React / Next.js', level: 95, category: 'Framework' },
  { name: 'TypeScript', level: 88, category: 'Language' },
  { name: 'Tailwind CSS', level: 92, category: 'Styling' },
  { name: 'Node.js / Express', level: 75, category: 'Backend' },
  { name: 'Figma / Design Systems', level: 82, category: 'Design' },
  { name: 'Testing (Vitest, RTL)', level: 78, category: 'QA' },
]

const tools = [
  { name: 'React', icon: '⚛️' },
  { name: 'TypeScript', icon: '🔷' },
  { name: 'Vite', icon: '⚡' },
  { name: 'Tailwind', icon: '🌊' },
  { name: 'Next.js', icon: '▲' },
  { name: 'Node.js', icon: '🟢' },
  { name: 'Figma', icon: '🎨' },
  { name: 'Git', icon: '🔀' },
  { name: 'GraphQL', icon: '◈' },
  { name: 'Framer', icon: '🖼️' },
  { name: 'Vercel', icon: '▵' },
  { name: 'Postgres', icon: '🐘' },
]

export default function Skills() {
  const ref = useScrollAnimation(0.1)

  return (
    <section id="skills" className="py-28 bg-cream relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div ref={ref} className="max-w-6xl mx-auto px-6">
        <div className="opacity-0-init flex items-center gap-3 mb-4">
          <span className="font-mono text-xs font-medium text-accent tracking-widest uppercase">02 — Skills</span>
          <div className="flex-1 h-px bg-[#DDD7CE]" />
        </div>

        <div className="opacity-0-init mb-14">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-ink leading-tight">
            Tools of the <em className="not-italic text-accent">trade</em>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Skill bars */}
          <div className="space-y-7">
            {skills.map((skill) => (
              <div key={skill.name} className="opacity-0-init">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="font-body font-semibold text-ink text-sm">{skill.name}</span>
                    <span className="ml-2 font-mono text-xs text-accent">{skill.category}</span>
                  </div>
                  <span className="font-mono text-xs text-slate">{skill.level}%</span>
                </div>
                <div className="h-2 bg-soft rounded-full overflow-hidden border border-[#E0D9CE]">
                  <div
                    className="h-full bg-gradient-to-r from-accent to-gold rounded-full relative"
                    style={{ width: `${skill.level}%`, transition: 'width 1.2s ease' }}
                  >
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-gold rounded-full shadow-sm -mr-1" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Tech grid */}
          <div>
            <p className="opacity-0-init font-mono text-xs text-slate uppercase tracking-widest mb-6">Tech Stack &amp; Tools</p>
            <div className="grid grid-cols-3 gap-3">
              {tools.map((tool) => (
                <div
                  key={tool.name}
                  className="scale-init bg-white rounded-xl p-4 border border-[#EAE4DB] flex flex-col items-center gap-2 hover:border-accent/40 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-default"
                >
                  <span className="text-2xl">{tool.icon}</span>
                  <span className="font-body text-xs font-medium text-ink">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
