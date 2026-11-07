import { Component, lazy, Suspense, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Github, Linkedin, ChevronDown, Download, Mail, ArrowRight } from 'lucide-react'
import { Magnetic } from './ui.jsx'
import { profile, glance } from '../data/profile.js'

const Scene = lazy(() => import('./Scene.jsx'))

function webglOk() {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')))
  } catch {
    return false
  }
}

// If WebGL fails for any reason, show a CSS orb instead of a blank box.
class SceneBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? <div className="orb" /> : this.props.children
  }
}

function Avatar() {
  const [failed, setFailed] = useState(false)
  return (
    <div className="glass hud absolute bottom-3 left-3 flex items-center gap-3 rounded-2xl p-2 pr-4 md:bottom-5 md:left-5">
      {failed ? (
        <div
          className="grid h-14 w-14 place-items-center rounded-xl bg-gradient-to-br from-blue to-violet font-display text-xl font-bold md:h-16 md:w-16"
          title="Add public/profile.jpg to show your photo"
        >
          MS
        </div>
      ) : (
        <img
          src={profile.photo}
          alt="Mohamed Sameer M"
          width="64"
          height="64"
          onError={() => setFailed(true)}
          className="h-14 w-14 rounded-xl object-cover md:h-16 md:w-16"
        />
      )}
      <div className="text-left leading-tight">
        <p className="text-sm font-semibold">Mohamed Sameer M</p>
        <p className="mt-0.5 flex items-center gap-2 text-xs text-muted">
          <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-cyan" /> Open to fresher roles
        </p>
      </div>
    </div>
  )
}

export default function Hero() {
  const [gl] = useState(webglOk)
  const sceneRef = useRef(null)
  const visible = useInView(sceneRef)
  return (
    <header id="home" className="relative z-10">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-10 pt-28 md:pt-32 lg:min-h-screen lg:grid-cols-[1.1fr_1fr] lg:pb-16">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="kicker"
          >
            // Data Science · Machine Learning · Analytics
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="mt-4 text-5xl font-bold leading-[1.05] md:text-7xl"
          >
            Mohamed <span className="grad-text">Sameer M</span>
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-4 text-lg font-medium text-white/90 md:text-2xl"
          >
            {profile.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65 }}
            className="mt-5 text-xl font-semibold italic text-cyan md:text-2xl"
          >
            “{profile.headline}”
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-5 max-w-xl leading-relaxed text-muted"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
          >
            <Magnetic href="#projects" className="btn btn-primary">
              Explore My Projects <ArrowRight size={18} />
            </Magnetic>
            <Magnetic href={profile.resume} download="Mohamed_sameer_M_AI&Ds_resume.pdf" className="btn btn-ghost">
              <Download size={18} /> Download Resume
            </Magnetic>
            <Magnetic href="#contact" className="btn btn-ghost">
              <Mail size={18} /> Contact Me
            </Magnetic>
          </motion.div>

          <div className="mt-7 flex gap-3">
            <a aria-label="GitHub profile" href={profile.github} target="_blank" rel="noreferrer" className="icon-btn">
              <Github size={20} />
            </a>
            <a aria-label="LinkedIn profile" href={profile.linkedin} target="_blank" rel="noreferrer" className="icon-btn">
              <Linkedin size={20} />
            </a>
            <a aria-label="Email me" href={`mailto:${profile.email}`} className="icon-btn">
              <Mail size={20} />
            </a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          ref={sceneRef}
          className="glass hud relative mx-auto aspect-[4/3] w-full max-w-[560px] overflow-hidden rounded-3xl lg:aspect-square"
        >
          <div className="absolute inset-0" aria-hidden>
            {gl ? (
              <SceneBoundary>
                <Suspense fallback={<div className="orb" />}>
                  <Scene active={visible} />
                </Suspense>
              </SceneBoundary>
            ) : (
              <div className="orb" />
            )}
          </div>
          <span className="kicker absolute right-4 top-4 rounded-full border border-cyan/30 bg-bg/60 px-3 py-1 text-[0.65rem]">
            live 3D data viz
          </span>
          <Avatar />
        </motion.div>
      </div>

      {/* The "10-second" summary: who, skills, projects, opportunity */}
      <div className="mx-auto max-w-6xl px-5 pb-6">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {glance.map((g) => (
            <li key={g.label} className="glass rounded-2xl p-4">
              <p className="kicker text-[0.68rem]">{g.label}</p>
              <p className="mt-1.5 text-sm text-white/85">{g.value}</p>
            </li>
          ))}
        </ul>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="mx-auto mt-6 hidden w-fit animate-bounce text-cyan lg:block"
      >
        <ChevronDown />
      </a>
    </header>
  )
}