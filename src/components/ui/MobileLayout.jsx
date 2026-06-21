import { identity, projects, skills, timeline, skillGroupColor } from '../../data/portfolio.js'

/**
 * Simplified 2D fallback rendered on small screens / low-perf devices.
 * Keeps the brand & content but skips the heavy 3D canvas.
 */
export default function MobileLayout() {
  return (
    <div className="min-h-screen text-white bg-bg">
      {/* Hero */}
      <section className="px-6 pt-28 pb-16 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-primary drop-shadow-[0_0_20px_rgba(127,119,221,0.6)]">
          {identity.name}
        </h1>
        <p className="mt-3 text-teal font-semibold tracking-wider uppercase text-sm">
          {identity.title}
        </p>
        <p className="mt-2 text-white/60 text-sm">
          {identity.stack.join(' · ')}
        </p>
        <p className="mt-2 text-white/40 text-xs">{identity.location}</p>

        <div className="mt-7 flex items-center justify-center gap-3">
          <a
            href="#projects"
            className="px-5 py-2.5 rounded-full bg-primary text-white text-sm font-semibold
                       shadow-[0_0_25px_rgba(127,119,221,0.5)]"
          >
            View Projects
          </a>
          <a
            href={`mailto:${identity.email}`}
            className="px-5 py-2.5 rounded-full border border-teal/70 bg-teal/10 text-white text-sm font-semibold"
          >
            Hire Me
          </a>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="px-6 py-10">
        <h2 className="text-xs uppercase tracking-[0.3em] text-primary/80 mb-5">Projects</h2>
        <div className="grid gap-4">
          {projects.map((p) => (
            <div
              key={p.name}
              className="glass rounded-2xl p-5 border-l-4"
              style={{ borderLeftColor: p.accent }}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-lg">{p.name}</h3>
                <span className="text-xs text-white/50">{p.tagline}</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-white/70"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-sm text-white/70 leading-relaxed">{p.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="px-6 py-10">
        <h2 className="text-xs uppercase tracking-[0.3em] text-teal/80 mb-5">Skills</h2>
        <div className="grid grid-cols-2 gap-3">
          {skills.map((s) => (
            <div key={s.name} className="glass rounded-xl p-4">
              <div className="flex items-center justify-between">
                <span className="font-semibold">{s.name}</span>
                <span className="text-xs text-white/50">{s.level}%</span>
              </div>
              <div className="mt-2 h-1 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full"
                  style={{
                    width: `${s.level}%`,
                    background: skillGroupColor[s.group] ?? '#7F77DD',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="px-6 py-10">
        <h2 className="text-xs uppercase tracking-[0.3em] text-coral/80 mb-5">Timeline</h2>
        <ol className="relative border-l border-white/10 ml-2">
          {timeline.map((t, i) => (
            <li key={i} className="ml-4 pb-6">
              <div className="absolute -left-[5px] w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_15px_rgba(127,119,221,0.7)]" />
              <p className="text-xs text-primary font-mono">{t.year}</p>
              <p className="text-sm font-semibold mt-1">{t.title}</p>
              <p className="text-xs text-white/60 mt-0.5">{t.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Contact */}
      <section className="px-6 py-10 pb-20">
        <h2 className="text-xs uppercase tracking-[0.3em] text-pink/80 mb-5">Contact</h2>
        <form
          className="glass rounded-2xl p-5 grid gap-3"
          action={`mailto:${identity.email}`}
          method="post"
          encType="text/plain"
        >
          <input
            name="name"
            placeholder="Your name"
            className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
          />
          <textarea
            name="message"
            rows="4"
            placeholder="Message"
            className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
          />
          <button
            type="submit"
            className="bg-primary text-white py-2.5 rounded-lg font-semibold shadow-[0_0_25px_rgba(127,119,221,0.5)]"
          >
            Send
          </button>
        </form>
        <div className="mt-5 flex items-center justify-center gap-5 text-sm text-white/70">
          <a href={identity.github} className="hover:text-primary">GitHub</a>
          <a href={`mailto:${identity.email}`} className="hover:text-primary">Email</a>
        </div>
      </section>
    </div>
  )
}
