import { useRef, useState, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useScroll, useReducedMotion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'

export function Section({ id, kicker, title, intro, children }) {
  return (
    <section id={id} className="relative z-10 mx-auto max-w-6xl px-5 py-20 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.65 }}
      >
        <p className="kicker">// {kicker}</p>
        <h2 className="mt-2 text-3xl font-bold md:text-5xl">{title}</h2>
        {intro && <p className="mt-3 max-w-2xl text-muted">{intro}</p>}
        <div className="mt-10">{children}</div>
      </motion.div>
    </section>
  )
}

// Perspective tilt card (CSS 3D). Mouse only, off with reduced motion.
export function Tilt({ children, className = '', max = 9 }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const rx = useSpring(useMotionValue(0), { stiffness: 220, damping: 20 })
  const ry = useSpring(useMotionValue(0), { stiffness: 220, damping: 20 })
  const move = (e) => {
    if (reduce || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    ry.set(((e.clientX - r.left) / r.width - 0.5) * max * 2)
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * max * 2)
  }
  const leave = () => {
    rx.set(0)
    ry.set(0)
  }
  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <motion.div
        ref={ref}
        onMouseMove={move}
        onMouseLeave={leave}
        style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        className={`glass glow hud h-full rounded-2xl ${className}`}
      >
        {children}
      </motion.div>
    </div>
  )
}

// Button/link that leans toward the mouse.
export function Magnetic({ as = 'a', className = '', children, ...rest }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const x = useSpring(useMotionValue(0), { stiffness: 260, damping: 16 })
  const y = useSpring(useMotionValue(0), { stiffness: 260, damping: 16 })
  const Comp = motion[as]
  return (
    <Comp
      ref={ref}
      style={{ x, y }}
      className={className}
      onMouseMove={(e) => {
        if (reduce || !ref.current) return
        const r = ref.current.getBoundingClientRect()
        x.set((e.clientX - r.left - r.width / 2) * 0.22)
        y.set((e.clientY - r.top - r.height / 2) * 0.22)
      }}
      onMouseLeave={() => {
        x.set(0)
        y.set(0)
      }}
      {...rest}
    >
      {children}
    </Comp>
  )
}

// Desktop-only glowing cursor (needs a fine pointer and no reduced-motion preference).
export function Cursor() {
  const reduce = useReducedMotion()
  const x = useSpring(useMotionValue(-100), { stiffness: 520, damping: 42 })
  const y = useSpring(useMotionValue(-100), { stiffness: 520, damping: 42 })
  const [on, setOn] = useState(false)
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    if (!fine || reduce) return undefined
    setOn(true)
    document.documentElement.classList.add('has-cursor')
    const m = (e) => {
      x.set(e.clientX - 10)
      y.set(e.clientY - 10)
    }
    window.addEventListener('mousemove', m)
    return () => {
      window.removeEventListener('mousemove', m)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [reduce, x, y])
  if (!on) return null
  return (
    <motion.div
      aria-hidden
      style={{ x, y }}
      className="cursor-dot pointer-events-none fixed left-0 top-0 z-[100] h-5 w-5 rounded-full border border-cyan bg-cyan/20 shadow-[0_0_20px_#00E5FF]"
    />
  )
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  return (
    <motion.div
      aria-hidden
      style={{ scaleX: scrollYProgress }}
      className="fixed left-0 top-0 z-[90] h-1 w-full origin-left bg-gradient-to-r from-blue via-violet to-cyan"
    />
  )
}

export function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const f = () => setShow(window.scrollY > 700)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  if (!show) return null
  return (
    <button
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="glass glow fixed bottom-5 right-5 z-50 grid h-12 w-12 place-items-center rounded-full text-cyan"
    >
      <ArrowUp size={20} />
    </button>
  )
}
