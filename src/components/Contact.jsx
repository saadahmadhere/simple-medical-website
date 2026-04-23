import { useState } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const contactLinks = [
  {
    label: 'Email',
    value: 'alex@example.com',
    href: 'mailto:alex@example.com',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    value: '/in/alexmorgan',
    href: '#',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    value: '/alexmorgan-dev',
    href: '#',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
]

export default function Contact() {
  const ref = useScrollAnimation(0.1)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Placeholder: replace with actual form submission
    setSent(true)
    setTimeout(() => setSent(false), 4000)
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <section id="contact" className="py-28 bg-cream relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-gold/8 blur-3xl pointer-events-none" />

      <div ref={ref} className="max-w-6xl mx-auto px-6">
        <div className="opacity-0-init flex items-center gap-3 mb-4">
          <span className="font-mono text-xs font-medium text-accent tracking-widest uppercase">05 — Contact</span>
          <div className="flex-1 h-px bg-[#DDD7CE]" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left */}
          <div>
            <h2 className="opacity-0-init font-display text-4xl md:text-5xl font-bold text-ink leading-tight mb-6">
              Let's build something
              <br />
              <em className="not-italic text-accent">great together</em>
            </h2>
            <p className="opacity-0-init font-body text-slate leading-relaxed mb-10 max-w-sm">
              Have a project in mind? Looking for a developer to join your team? Or just want to say hi? My inbox is always open.
            </p>

            {/* Contact links */}
            <div className="space-y-4">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="opacity-0-init flex items-center gap-4 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-soft border border-[#E0D9CE] flex items-center justify-center text-slate group-hover:bg-ink group-hover:text-cream group-hover:border-ink transition-all duration-300">
                    {link.icon}
                  </div>
                  <div>
                    <p className="font-mono text-xs text-accent mb-0.5">{link.label}</p>
                    <p className="font-body font-medium text-ink group-hover:text-accent transition-colors">{link.value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Availability badge */}
            <div className="opacity-0-init mt-10 inline-flex items-center gap-3 px-5 py-3 bg-white rounded-2xl border border-[#EAE4DB] shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
              <span className="font-body text-sm text-ink">Available for new projects — <span className="font-semibold">from June 2025</span></span>
            </div>
          </div>

          {/* Right: Form */}
          <div className="scale-init">
            <div className="bg-white rounded-3xl border border-[#EAE4DB] p-8 shadow-sm">
              {sent ? (
                <div className="h-full flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-50 border-2 border-green-200 flex items-center justify-center mb-4 text-2xl">
                    ✓
                  </div>
                  <h3 className="font-display text-2xl font-bold text-ink mb-2">Message sent!</h3>
                  <p className="font-body text-slate">Thanks for reaching out. I'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-xs text-slate mb-1.5">Your Name</label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Alex Johnson"
                        className="w-full px-4 py-3 bg-cream border border-[#DDD7CE] rounded-xl font-body text-sm text-ink placeholder-slate/40 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-xs text-slate mb-1.5">Email</label>
                      <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="hello@company.com"
                        className="w-full px-4 py-3 bg-cream border border-[#DDD7CE] rounded-xl font-body text-sm text-ink placeholder-slate/40 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-xs text-slate mb-1.5">Subject</label>
                    <input
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      required
                      placeholder="Project inquiry, collaboration..."
                      className="w-full px-4 py-3 bg-cream border border-[#DDD7CE] rounded-xl font-body text-sm text-ink placeholder-slate/40 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-xs text-slate mb-1.5">Message</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell me about your project..."
                      className="w-full px-4 py-3 bg-cream border border-[#DDD7CE] rounded-xl font-body text-sm text-ink placeholder-slate/40 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-ink text-cream font-medium rounded-xl hover:bg-accent transition-colors duration-300 text-sm flex items-center justify-center gap-2 group"
                  >
                    Send Message
                    <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
