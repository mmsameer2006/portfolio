import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Github, Linkedin, Mail, ExternalLink, Download, Code2, Database, BarChart3, Brain, Wrench, Briefcase,
  GraduationCap, BookOpen, Award, Wallet, Users, Truck, UserMinus, LayoutDashboard, ShieldAlert, Film,
  Send, CheckCircle2, AlertCircle, FileText, Check,
} from 'lucide-react'
import { Section, Tilt, Magnetic } from './ui.jsx'
import ExpenseDemo from './ExpenseDemo.jsx'
import { useGithubRepos } from '../hooks/useGithubRepos.js'
import {
  profile, aboutPoints, aboutText, skillGroups, builtProjects, experience, education, certificates,
} from '../data/profile.js'

const icons = {
  code: Code2, db: Database, chart: BarChart3, brain: Brain, tools: Wrench, wallet: Wallet, users: Users,
  truck: Truck, churn: UserMinus, dash: LayoutDashboard, shield: ShieldAlert, film: Film, cap: GraduationCap, book: BookOpen,
}
const Icon = ({ name, ...p }) => {
  const C = icons[name] || Code2
  return <C {...p} />
}

/* ---------------- About ---------------- */
export function About() {
  return (
    <Section id="about" kicker="About me" title="Data-driven, curious, always learning">
      <div className="grid items-start gap-8 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="text-lg leading-relaxed text-white/80">{aboutText}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Magnetic href={profile.resume} download="Mohamed_sameer_M_AI&Ds_resume.pdf" className="btn btn-primary">
              <Download size={18} /> Download Resume
            </Magnetic>
            <Magnetic href="#contact" className="btn btn-ghost">
              <Mail size={18} /> Get in touch
            </Magnetic>
          </div>
        </div>
        <Tilt className="p-6">
          <ul className="space-y-3.5">
            {aboutPoints.map((p) => (
              <li key={p} className="flex gap-3 text-white/85">
                <Check size={18} className="mt-0.5 shrink-0 text-cyan" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </Tilt>
      </div>
    </Section>
  )
}

/* ---------------- Skills ---------------- */
export function Skills() {
  return (
    <Section
      id="skills"
      kicker="Technical skills"
      title="The toolkit I work with"
      intro="These are the tools and techniques I use in my projects. The animated line on each card is decoration only; it is not a proficiency score."
    >
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => (
          <motion.li
            key={g.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07 }}
          >
            <Tilt className="p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-violet/15 text-cyan">
                  <Icon name={g.icon} size={22} />
                </span>
                <h3 className="text-xl font-bold">{g.name}</h3>
              </div>
              <motion.span
                aria-hidden
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 + i * 0.07 }}
                className="mt-4 block h-px origin-left bg-gradient-to-r from-blue via-violet to-cyan"
              />
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s} className="chip">{s}</li>
                ))}
              </ul>
            </Tilt>
          </motion.li>
        ))}
      </ul>
    </Section>
  )
}

/* ---------------- Projects ---------------- */
function ProjectCard({ p, repos }) {
  // Only link a repo if GitHub confirms it exists; otherwise fall back to the profile so there is never a dead link.
  let sourceUrl
  let sourceLabel = 'GitHub'
  const hit = repos && p.repo && repos.find((r) => r.name.toLowerCase() === p.repo.toLowerCase())
  if (hit) sourceUrl = hit.url
  else if (!repos) sourceUrl = `${profile.github}/${p.repo}`
  else {
    sourceUrl = profile.github
    sourceLabel = 'GitHub profile'
  }
  const demo = p.demo || (repos && p.repo && repos.find((r) => r.name.toLowerCase() === p.repo.toLowerCase())?.homepage) || null
  return (
    <Tilt className="flex flex-col overflow-hidden">
      <div className="relative flex h-28 items-center justify-between overflow-hidden bg-gradient-to-br from-blue/30 via-violet/25 to-cyan/20 px-6">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-bg/50 text-cyan" style={{ transform: 'translateZ(40px)' }}>
          <Icon name={p.icon} size={28} />
        </span>
        <span className="chip chip-cyan">Built</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold">{p.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-white/75">{p.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tools and technologies">
          {p.tech.map((t) => (
            <li key={t} className="chip">{t}</li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          <a href={sourceUrl} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
            <Github size={16} /> {sourceLabel}
          </a>
          {demo ? (
            <a
              href={demo}
              {...(demo.startsWith('#') ? {} : { target: '_blank', rel: 'noreferrer' })}
              className="btn btn-primary btn-sm"
            >
              <ExternalLink size={16} /> Live Demo
            </a>
          ) : (
            <span role="link" aria-disabled="true" className="btn btn-ghost btn-sm" title="No live demo yet">
              <ExternalLink size={16} /> Live Demo · soon
            </span>
          )}
        </div>
      </div>
    </Tilt>
  )
}

export function Projects() {
  const repos = useGithubRepos(profile.githubUser)
  return (
    <Section id="projects" kicker="Projects" title="What I have built">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {builtProjects.map((p) => (
          <ProjectCard key={p.title} p={p} repos={repos} />
        ))}
      </div>
      <ExpenseDemo />
    </Section>
  )
}

/* ---------------- Experience ---------------- */
export function Experience() {
  return (
    <Section id="experience" kicker="Internship experience" title="Hands-on experience">
      <ol className="relative space-y-6 border-l border-violet/50 pl-7 md:pl-10">
        {experience.map((n, i) => {
          const live = false
          return (
            <motion.li
              key={n.role + n.org}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative"
            >
              <span
                className={`absolute -left-[37px] top-6 h-4 w-4 rounded-full md:-left-[53px] ${
                  live ? 'pulse-dot bg-cyan' : 'bg-violet'
                } shadow-[0_0_16px_currentColor]`}
              />
              <Tilt className="p-6">
                <div className="flex flex-wrap items-center gap-3">
                  <Briefcase size={20} className="text-cyan" />
                  <span className={`chip ${live ? 'chip-cyan' : ''}`}>{live ? '● ' : '✓ '}{n.statusNote}</span>
                  <span className="text-sm text-muted">{n.period}</span>
                </div>
                <h3 className="mt-3 text-2xl font-bold">{n.role}</h3>
                <p className="text-white/70">{n.org}</p>
                <ul className="mt-4 grid gap-2 text-sm text-white/80 sm:grid-cols-2">
                  {n.points.map((f) => (
                    <li key={f} className="flex gap-2">
                      <Check size={16} className="mt-0.5 shrink-0 text-cyan" /> {f}
                    </li>
                  ))}
                </ul>
              </Tilt>
            </motion.li>
          )
        })}
      </ol>
    </Section>
  )
}

/* ---------------- Education & certifications ---------------- */
export function Education() {
  return (
    <Section id="education" kicker="Education" title="Learning path">
      <div className="grid gap-6 md:grid-cols-2">
        {education.map((e, i) => (
          <motion.div
            key={e.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <Tilt className="p-6">
              <Icon name={e.icon} size={30} className="text-cyan" />
              <h3 className="mt-4 text-xl font-bold">{e.title}</h3>
              <p className="mt-1 text-white/70">{e.place}</p>
              {e.note && <span className="chip chip-cyan mt-4">{e.note}</span>}
            </Tilt>
          </motion.div>
        ))}
        {certificates.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (education.length + i) * 0.1 }}
          >
            <Tilt className="p-6">
              {c.image ? (
                <img src={c.image} alt={`${c.title} certificate`} loading="lazy" className="mb-4 w-full rounded-lg" />
              ) : (
                <Award size={30} className="text-cyan" />
              )}
              <p className="kicker mt-4 text-[0.68rem]">Certification</p>
              <h3 className="mt-1 text-xl font-bold">{c.title}</h3>
              <p className="mt-1 text-white/70">{c.issuer}</p>
              {c.note && <span className="chip mt-4">{c.note}</span>}
              {c.link && (
                <a href={c.link} target="_blank" rel="noreferrer" className="mt-4 block text-sm text-cyan hover:underline">
                  Verify ↗
                </a>
              )}
            </Tilt>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}

/* ---------------- GitHub + LinkedIn profile cards ---------------- */
export function Profiles() {
  const repos = useGithubRepos(profile.githubUser)
  return (
    <Section id="profiles" kicker="Find me online" title="GitHub & LinkedIn">
      <div className="grid gap-6 md:grid-cols-2">
        <Tilt className="p-6">
          <div className="flex items-center gap-4">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/10"><Github size={28} /></span>
            <div>
              <h3 className="text-xl font-bold">GitHub</h3>
              <p className="text-sm text-muted">@{profile.githubUser}</p>
            </div>
          </div>
          {repos && repos.length > 0 && (
            <div className="mt-5">
              <p className="kicker text-[0.68rem]">{repos.length} public repositories</p>
              <ul className="mt-2 divide-y divide-white/10 text-sm">
                {repos.slice(0, 5).map((r) => (
                  <li key={r.name}>
                    <a href={r.url} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-3 py-2 hover:text-cyan">
                      <span className="truncate">{r.name}</span>
                      {r.language && <span className="chip shrink-0">{r.language}</span>}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm mt-6">
            <ExternalLink size={16} /> View GitHub profile
          </a>
        </Tilt>
        <Tilt className="p-6">
          <div className="flex items-center gap-4">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-blue/20 text-blue"><Linkedin size={28} /></span>
            <div>
              <h3 className="text-xl font-bold">LinkedIn</h3>
              <p className="text-sm text-muted">Mohamed Sameer M</p>
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-white/75">
            Connect with me on LinkedIn to see my profile, experience and updates, or to send a message about opportunities.
          </p>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm mt-6">
            <ExternalLink size={16} /> View LinkedIn profile
          </a>
        </Tilt>
      </div>
    </Section>
  )
}

/* ---------------- Resume ---------------- */
export function Resume() {
  return (
    <Section id="resume" kicker="Resume" title="My resume" intro="Download the PDF or preview it here.">
      <div className="grid gap-6 md:grid-cols-[1fr_1.6fr]">
        <Tilt className="flex flex-col justify-center p-7">
          <FileText size={34} className="text-cyan" />
          <h3 className="mt-4 text-xl font-bold">Mohamed_sameer_M_AI&amp;Ds_resume.pdf</h3>
          <p className="mt-2 text-sm text-white/70">Skills, projects, internships and education in one page.</p>
          <div className="mt-6 flex flex-col gap-3">
            <Magnetic href={profile.resume} download="Mohamed_sameer_M_AI&Ds_resume.pdf" className="btn btn-primary">
              <Download size={18} /> Download Resume
            </Magnetic>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn btn-ghost">
              <ExternalLink size={18} /> Open in new tab
            </a>
          </div>
        </Tilt>
        {/* Phones cannot preview PDFs inside iframes, so the preview shows from tablet width up. */}
        <iframe
          title="Resume preview"
          src={`${profile.resume}#toolbar=0&view=FitH`}
          loading="lazy"
          className="glass hidden h-[560px] w-full rounded-2xl md:block"
        />
      </div>
    </Section>
  )
}

/* ---------------- Contact ---------------- */
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function Contact() {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT
  const [errors, setErrors] = useState({})
  const [state, setState] = useState('idle') // idle | sending | sent | mailto | error

  const submit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    const err = {}
    if (!data.name.trim()) err.name = 'Please enter your name.'
    if (!emailRe.test(data.email.trim())) err.email = 'Please enter a valid email address.'
    if (data.message.trim().length < 10) err.message = 'Please write at least 10 characters.'
    setErrors(err)
    if (Object.keys(err).length) return

    if (!endpoint || endpoint.includes('your_form_id')) {
      // No real form service configured: be honest and open the visitor's mail app.
      const subject = encodeURIComponent(`Portfolio message from ${data.name}`)
      const body = encodeURIComponent(`${data.message}\n\nFrom: ${data.name} (${data.email})`)
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      setState('mailto')
      return
    }
    setState('sending')
    try {
      const r = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      })
      if (r.ok) {
        form.reset()
        setState('sent')
      } else setState('error')
    } catch {
      setState('error')
    }
  }

  const field = (name, label, props = {}) => (
    <div>
      <label htmlFor={`f-${name}`} className="mb-1.5 block text-sm text-white/80">{label}</label>
      {props.as === 'textarea' ? (
        <textarea
          id={`f-${name}`} name={name} rows="5" className="field"
          aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `e-${name}` : undefined}
        />
      ) : (
        <input
          id={`f-${name}`} name={name} type={props.type || 'text'} autoComplete={props.auto} className="field"
          aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `e-${name}` : undefined}
        />
      )}
      {errors[name] && <p id={`e-${name}`} className="mt-1.5 text-sm text-red-400">{errors[name]}</p>}
    </div>
  )

  return (
    <Section id="contact" kicker="Contact" title="Let’s connect" intro={`I am looking for ${profile.seeking}. Send me a message or reach out directly.`}>
      <div className="grid gap-6 md:grid-cols-[1fr_1.3fr]">
        <div className="space-y-4">
          {[
            [Mail, 'Email', profile.email, `mailto:${profile.email}`],
            [Linkedin, 'LinkedIn', 'Mohamed Sameer M', profile.linkedin],
            [Github, 'GitHub', `@${profile.githubUser}`, profile.github],
          ].map(([I, label, value, href]) => (
            <a
              key={label} href={href} target={href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer"
              className="glass glow hud flex items-center gap-4 rounded-2xl p-4"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-violet/15 text-cyan"><I size={22} /></span>
              <span className="min-w-0">
                <span className="kicker block text-[0.68rem]">{label}</span>
                <span className="block truncate text-white/90">{value}</span>
              </span>
            </a>
          ))}
        </div>

        <form onSubmit={submit} noValidate className="glass hud space-y-4 rounded-2xl p-6">
          {field('name', 'Name', { auto: 'name' })}
          {field('email', 'Email', { type: 'email', auto: 'email' })}
          {field('message', 'Message', { as: 'textarea' })}
          <button className="btn btn-primary w-full sm:w-auto" disabled={state === 'sending'}>
            <Send size={18} /> {state === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <div aria-live="polite">
            {state === 'sent' && (
              <p className="flex items-center gap-2 text-emerald-300"><CheckCircle2 size={18} /> Thanks! Your message was sent.</p>
            )}
            {state === 'mailto' && (
              <p className="flex items-start gap-2 text-cyan">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                Your email app should open with the message ready to send. If nothing opens, write to {profile.email}.
              </p>
            )}
            {state === 'error' && (
              <p className="flex items-start gap-2 text-red-400" role="alert">
                <AlertCircle size={18} className="mt-0.5 shrink-0" />
                Something went wrong. Please email {profile.email} directly.
              </p>
            )}
          </div>
        </form>
      </div>
    </Section>
  )
}