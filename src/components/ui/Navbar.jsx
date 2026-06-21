import { motion } from 'framer-motion'
import { identity } from '../../data/portfolio.js'
import { navStore } from '../../state/navStore.js'

const links = [
  { id: 'hero', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const go = (id) => navStore.navigateTo(id)

  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.4, duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-40 pointer-events-none"
    >
      <div className="mx-auto max-w-6xl px-5 py-4 flex items-center justify-between pointer-events-auto">
        <button
          onClick={() => go('hero')}
          className="font-bold tracking-tight text-white hover:text-primary transition-colors"
        >
          <span className="text-primary">Y.</span>
          {identity.name.split(' ')[1]}
        </button>

        <ul className="hidden md:flex items-center gap-7 text-sm text-white/70">
          {links.map((l) => (
            <li key={l.id}>
              <button
                onClick={() => go(l.id)}
                className="hover:text-primary transition-colors"
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <button
          onClick={() => go('contact')}
          className="hidden md:inline-flex text-xs px-4 py-2 rounded-full bg-primary/90 hover:bg-primary
                     text-white font-medium shadow-[0_0_20px_rgba(127,119,221,0.4)] transition"
        >
          Hire Me
        </button>
      </div>
    </motion.nav>
  )
}
