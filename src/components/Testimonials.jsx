import { useState } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const testimonials = [
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'Product Manager',
    company: 'Stripe',
    avatar: 'SC',
    color: '#4F6EF7',
    quote: 'Alex delivered the dashboard redesign in record time and the quality was exceptional. The animations and micro-interactions elevated our product significantly. Our user retention improved by 23% after launch.',
  },
  {
    id: 2,
    name: 'Marcus Williams',
    role: 'CTO',
    company: 'LaunchPad',
    avatar: 'MW',
    color: '#0D9488',
    quote: 'Working with Alex was a game-changer. He didn\'t just write code — he challenged our design decisions, flagged accessibility issues, and delivered a component library that our whole team now depends on.',
  },
  {
    id: 3,
    name: 'Priya Nair',
    role: 'Founder',
    company: 'Nomad Studio',
    avatar: 'PN',
    color: '#E8572A',
    quote: 'Alex has a rare ability to understand both the technical and visual sides of a project. Our landing page went from converting 2% to 8% after his redesign. Absolutely worth every penny.',
  },
  {
    id: 4,
    name: 'James Foster',
    role: 'Lead Designer',
    company: 'Figma',
    avatar: 'JF',
    color: '#D4A853',
    quote: 'The attention to detail is unreal. Every hover state, every transition — nothing is accidental. Alex is the kind of developer designers dream of working with. He speaks both languages fluently.',
  },
]

const StarRating = () => (
  <div className="flex gap-1 mb-5">
    {[...Array(5)].map((_, i) => (
      <svg key={i} className="w-4 h-4 text-gold fill-current" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
)

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const ref = useScrollAnimation(0.1)

  return (
    <section id="testimonials" className="py-28 bg-ink relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-accent/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-gold/5 blur-3xl pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.02]"
        style={{ backgroundImage: 'linear-gradient(#FAF8F3 1px, transparent 1px), linear-gradient(90deg, #FAF8F3 1px, transparent 1px)', backgroundSize: '40px 40px' }}
      />

      <div ref={ref} className="max-w-6xl mx-auto px-6">
        <div className="opacity-0-init flex items-center gap-3 mb-4">
          <span className="font-mono text-xs font-medium text-gold tracking-widest uppercase">04 — Testimonials</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        <div className="opacity-0-init mb-14">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-cream leading-tight">
            What clients <em className="not-italic text-gold">say</em>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Featured testimonial */}
          <div className="scale-init">
            <div className="relative bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
              {/* Large quote mark */}
              <div className="absolute top-6 right-8 font-display text-8xl text-white/5 leading-none select-none">"</div>

              <StarRating />
              <blockquote className="font-body text-cream/85 leading-relaxed text-lg mb-8 relative">
                "{testimonials[active].quote}"
              </blockquote>

              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center font-display font-bold text-white text-sm"
                  style={{ backgroundColor: testimonials[active].color }}
                >
                  {testimonials[active].avatar}
                </div>
                <div>
                  <p className="font-body font-semibold text-cream">{testimonials[active].name}</p>
                  <p className="font-mono text-xs text-white/40">
                    {testimonials[active].role} · {testimonials[active].company}
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation dots */}
            <div className="flex gap-2 mt-5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === active ? 'w-8 h-2 bg-accent' : 'w-2 h-2 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Side list */}
          <div className="space-y-3">
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                onClick={() => setActive(i)}
                className={`opacity-0-init w-full text-left rounded-2xl p-5 border transition-all duration-300 ${
                  i === active
                    ? 'bg-white/8 border-accent/40'
                    : 'bg-white/3 border-white/8 hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center font-display font-bold text-white text-xs"
                    style={{ backgroundColor: t.color + '33', border: `1px solid ${t.color}55` }}
                  >
                    <span style={{ color: t.color }}>{t.avatar}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-body font-semibold text-cream text-sm">{t.name}</p>
                    <p className="font-mono text-xs text-white/40 truncate">{t.role} · {t.company}</p>
                  </div>
                  {i === active && (
                    <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                  )}
                </div>
                {i === active && (
                  <p className="font-body text-xs text-white/50 mt-3 leading-relaxed line-clamp-2">
                    "{t.quote}"
                  </p>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
