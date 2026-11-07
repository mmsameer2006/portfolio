import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['education', 'Education'],
  ['resume', 'Resume'],
  ['contact', 'Contact'],
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const els = links.map(([id]) => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <nav aria-label="Main" className="fixed left-1/2 top-4 z-50 w-[92%] max-w-5xl -translate-x-1/2">
      <div className="glass flex items-center justify-between rounded-full px-5 py-2.5">
        <a href="#home" className="font-display text-lg font-bold grad-text" aria-label="Home">
          MS
        </a>
        <ul className="hidden items-center gap-1 text-sm lg:flex">
          {links.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? 'true' : undefined}
                className={`rounded-full px-3 py-1.5 transition-colors hover:text-cyan ${
                  active === id ? 'bg-white/10 text-cyan' : 'text-white/70'
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <button
          className="grid h-10 w-10 place-items-center lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <ul className="glass mt-2 grid gap-1 rounded-2xl p-3 lg:hidden">
          {links.map(([id, label]) => (
            <li key={id}>
              <a
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-3 hover:bg-white/5"
                href={`#${id}`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}
