import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { Github, Linkedin, Mail } from 'lucide-react'
import { profile } from './data/profile.js'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import { Cursor, ScrollProgress, BackToTop } from './components/ui.jsx'
import { About, Skills, Projects, Experience, Education, Profiles, Resume, Contact } from './components/Sections.jsx'

export default function App() {
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1100)
    return () => clearTimeout(t)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#about"
        className="fixed left-4 top-[-4rem] z-[300] rounded-lg bg-cyan px-4 py-2 font-semibold text-bg focus:top-4"
      >
        Skip to content
      </a>

      <AnimatePresence>
        {loading && (
          <motion.div
            key="load"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-bg"
            role="status"
            aria-label="Loading"
          >
            <div className="grad-text font-display text-5xl font-bold">MS</div>
            <div className="mt-5 h-1 w-44 overflow-hidden rounded bg-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                transition={{ duration: 1 }}
                className="h-full bg-gradient-to-r from-blue via-violet to-cyan"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="ambient" aria-hidden>
        <i /><i /><i />
      </div>
      <Cursor />
      <ScrollProgress />
      <Nav />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.7 }}
      >
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Profiles />
        <Resume />
        <Contact />
      </motion.main>

      <footer className="relative z-10 border-t border-white/10 py-10 text-center text-sm text-muted">
        <div className="mb-4 flex justify-center gap-3">
          <a aria-label="GitHub" href={profile.github} target="_blank" rel="noreferrer" className="icon-btn"><Github size={18} /></a>
          <a aria-label="LinkedIn" href={profile.linkedin} target="_blank" rel="noreferrer" className="icon-btn"><Linkedin size={18} /></a>
          <a aria-label="Email" href={`mailto:${profile.email}`} className="icon-btn"><Mail size={18} /></a>
        </div>
        © {new Date().getFullYear()} Mohamed Sameer M · Built with React, Three.js and Tailwind
      </footer>
      <BackToTop />
    </MotionConfig>
  )
}
