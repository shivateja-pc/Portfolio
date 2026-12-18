import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type FormEvent,
  type PointerEvent as RPointerEvent,
  type ReactNode,
} from 'react'
import {
  siCss,
  siCursor,
  siDocker,
  siFigma,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siLeetcode,
  siMysql,
  siOpencv,
  siPhp,
  siPython,
  siReact,
  siReplit,
  siNextdotjs,
  siTailwindcss,
  siTypescript,
  siVercel,
} from 'simple-icons'

const EMAIL = 'shivateja.pc@gmail.com'
const PROFILE = {
  github: 'https://github.com/shivateja-pc',
  linkedin: 'https://www.linkedin.com/in/shivaatejaa/',
  leetcode: 'https://leetcode.com/u/shivateja-pc/',
  // Resolved against the deploy base so the PDF still loads if the site is hosted under a sub-path.
  resume: `${import.meta.env.BASE_URL}Shiva-Teja-Rasakatla-Resume.pdf`,
}

/* ---------- Routing: home, #/contact, and a not-found view for anything else ---------- */

const BASE_PATH = new URL(import.meta.env.BASE_URL, window.location.href).pathname
type View = 'home' | 'contact' | 'notfound'
function getView(): View {
  const path = window.location.pathname.replace(/\/index\.html$/, '/')
  if (path !== BASE_PATH && `${path}/` !== BASE_PATH) return 'notfound'
  const { hash } = window.location
  if (hash === '#/contact') return 'contact'
  return hash.startsWith('#/') ? 'notfound' : 'home'
}
const SITE_NAME = 'Shiva Teja Rasakatla'
const TITLES: Record<View, string> = {
  home: `${SITE_NAME} — Developer & AI/ML Enthusiast`,
  contact: `Contact — ${SITE_NAME}`,
  notfound: `Page not found — ${SITE_NAME}`,
}

function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const mq = matchMedia(query)
      mq.addEventListener('change', onChange)
      return () => mq.removeEventListener('change', onChange)
    },
    () => matchMedia(query).matches,
  )
}

const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contact' },
]

const ROLES = ['Frontend Developer', 'Full-Stack Engineer', 'AI/ML Enthusiast', 'Software Developer']

type Cat = 'frontend' | 'backend' | 'tools'
type Icon = { path: string; hex: string }
const RAG_ICON: Icon = {
  path: 'M10 2a8 8 0 0 1 6.32 12.9l5.39 5.4-1.41 1.4-5.4-5.39A8 8 0 1 1 10 2zm0 2a6 6 0 1 0 0 12 6 6 0 0 0 0-12z',
  hex: 'A78BFA',
}
// Java and LinkedIn are no longer shipped by simple-icons, so their marks are inlined here.
const JAVA_ICON: Icon = {
  path: 'M8.851 18.56s-.917.534.653.714c1.902.218 2.874.187 4.969-.211 0 0 .552.346 1.321.646-4.699 2.013-10.633-.118-6.943-1.149M8.276 15.933s-1.028.761.542.924c2.032.209 3.636.227 6.413-.308 0 0 .384.389.987.602-5.679 1.661-12.007.13-7.942-1.218M13.116 11.475c1.158 1.333-.304 2.533-.304 2.533s2.939-1.518 1.589-3.418c-1.261-1.772-2.228-2.652 3.007-5.688 0-.001-8.216 2.051-4.292 6.573M19.33 20.504s.679.559-.747.991c-2.712.822-11.288 1.069-13.669.033-.856-.373.75-.89 1.254-.998.527-.114.828-.093.828-.093-.953-.671-6.156 1.317-2.643 1.887 9.58 1.553 17.462-.7 14.977-1.82M9.292 13.21s-4.362 1.036-1.544 1.412c1.189.159 3.561.123 5.77-.062 1.806-.152 3.618-.477 3.618-.477s-.637.272-1.098.587c-4.429 1.165-12.986.623-10.522-.568 2.082-1.006 3.776-.892 3.776-.892M17.116 17.584c4.503-2.34 2.421-4.589.968-4.285-.355.074-.515.138-.515.138s.132-.207.385-.297c2.875-1.011 5.086 2.981-.928 4.562 0-.001.07-.062.09-.118M14.401 0s2.494 2.494-2.365 6.33c-3.896 3.077-.888 4.832-.001 6.836-2.274-2.053-3.943-3.858-2.824-5.539 1.644-2.469 6.197-3.665 5.19-7.627M9.734 23.924c4.322.277 10.959-.153 11.116-2.198 0 0-.302.775-3.572 1.391-3.688.694-8.239.613-10.937.168 0-.001.553.457 3.393.639',
  hex: 'E76F00',
}
const LINKEDIN_ICON: Icon = {
  path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  hex: '0A66C2',
}
const RESUME_ICON: Icon = {
  path: 'M8 16h8v2H8zm0-4h8v2H8zm6-10H6c-1.1 0-2 .9-2 2v16c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm4 18H6V4h7v5h5v11z',
  hex: '',
}
const MAIL_ICON: Icon = {
  path: 'M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V8l8 5 8-5v10zm-8-7L4 6h16l-8 5z',
  hex: '',
}
// Dark brand marks are lifted to white so they stay visible on the dark background.
const light = (i: Icon): Icon => ({ ...i, hex: '' })
const SKILLS: { name: string; cat: Cat; icon: Icon }[] = [
  { name: 'HTML', cat: 'frontend', icon: siHtml5 },
  { name: 'CSS', cat: 'frontend', icon: siCss },
  { name: 'JavaScript', cat: 'frontend', icon: siJavascript },
  { name: 'TypeScript', cat: 'frontend', icon: siTypescript },
  { name: 'React', cat: 'frontend', icon: siReact },
  { name: 'Next.js', cat: 'frontend', icon: light(siNextdotjs) },
  { name: 'Tailwind CSS', cat: 'frontend', icon: siTailwindcss },
  { name: 'Python', cat: 'backend', icon: siPython },
  { name: 'Java', cat: 'backend', icon: JAVA_ICON },
  { name: 'PHP', cat: 'backend', icon: siPhp },
  { name: 'MySQL', cat: 'backend', icon: siMysql },
  { name: 'RAG', cat: 'backend', icon: RAG_ICON },
  { name: 'OpenCV', cat: 'backend', icon: siOpencv },
  { name: 'Git', cat: 'tools', icon: siGit },
  { name: 'GitHub', cat: 'tools', icon: light(siGithub) },
  { name: 'Docker', cat: 'tools', icon: siDocker },
  { name: 'Figma', cat: 'tools', icon: siFigma },
  { name: 'Vercel', cat: 'tools', icon: light(siVercel) },
  { name: 'Replit', cat: 'tools', icon: siReplit },
  { name: 'Cursor', cat: 'tools', icon: light(siCursor) },
]
const FILTERS: { id: 'all' | Cat; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'tools', label: 'Tools' },
]

type ProjectVisualKind = 'rag' | 'ecg' | 'market'
type Project = {
  title: string
  sub: string
  desc: string
  tags: string[]
  demo: string
  repo: string
  visual: ProjectVisualKind
}

const PROJECTS: Project[] = [
  {
    title: 'CollegeGPT',
    sub: 'RAG-based AI assistant',
    desc: 'Answers college enquiries using Llama 3.2, LangChain and Gradio over institutional documents.',
    tags: ['RAG', 'LLM', 'LangChain', 'Gradio'],
    demo: 'https://kits-gpt--kitsw.replit.app',
    repo: 'https://github.com/shivateja-pc/CollegeGPT',
    visual: 'rag',
  },
  {
    title: 'Heart Disease Detection',
    sub: 'Classification from ECG images',
    desc: 'Deep learning model that detects heart disease from ECG images with high accuracy.',
    tags: ['Python', 'OpenCV', 'Machine Learning'],
    demo: '',
    repo: 'https://github.com/shivateja-pc/HeartDiseaseDetection',
    visual: 'ecg',
  },
  {
    title: 'Campus Marketplace',
    sub: 'Student buy, sell & rent platform',
    desc: 'Secure campus marketplace with authentication, image listings, live search, personal listing management, and admin controls.',
    tags: ['PHP', 'MySQL', 'JavaScript', 'CRUD'],
    demo: '',
    repo: 'https://github.com/shivateja-pc/CampusMarketPlace',
    visual: 'market',
  },
]

const CAPTIONS = [
  'Need to lock in fr.',
  'Green squares, grey weekends.',
  'Commit early, commit often, commit eventually.',
  'Touching grass between pushes.',
  'Works on my machine. Pushed anyway.',
  'The streak is a lifestyle choice.',
]

/* ---------- Piano-like sound for skill tiles ---------- */

const NOTES = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0, 1046.5]
let audio: AudioContext | null = null
function playNote(freq: number) {
  try {
    audio ??= new AudioContext()
    if (audio.state === 'suspended') void audio.resume()
    const c = audio
    const t = c.currentTime
    const out = c.createGain()
    out.gain.setValueAtTime(0, t)
    out.gain.linearRampToValueAtTime(0.1, t + 0.006)
    out.gain.exponentialRampToValueAtTime(0.0001, t + 1.4)
    const lp = c.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 2600
    out.connect(lp)
    lp.connect(c.destination)
    for (const [mult, type, vol] of [
      [1, 'triangle', 1],
      [2, 'sine', 0.3],
      [3, 'sine', 0.1],
    ] as const) {
      const o = c.createOscillator()
      const g = c.createGain()
      o.type = type
      o.frequency.value = freq * mult
      g.gain.value = vol
      o.connect(g)
      g.connect(out)
      o.start(t)
      o.stop(t + 1.5)
    }
  } catch {
    /* audio unavailable */
  }
}

/* ---------- GitHub contributions (public API, falls back to an empty year) ---------- */

const GH_USER = 'shivateja-pc'
type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }
const LEVEL = ['bg-[var(--cell-empty)]', 'bg-emerald-900/70', 'bg-emerald-700/80', 'bg-emerald-500/90', 'bg-emerald-400']

/** Builds Sunday-first week columns; an empty year is generated while loading or on failure. */
function toWeeks(days: Day[]): (Day | null)[][] {
  if (!days.length) {
    const end = new Date()
    days = Array.from({ length: 365 }, (_, i) => {
      const d = new Date(end.getFullYear(), end.getMonth(), end.getDate() - 364 + i)
      return { date: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, count: 0, level: 0 }
    })
  }
  const cells: (Day | null)[] = [...Array(new Date(`${days[0].date}T00:00:00`).getDay()).fill(null), ...days]
  const weeks: (Day | null)[][] = []
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7))
  return weeks
}

/* ---------- Shared helpers ---------- */

function usePointerEffects() {
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let x = -1e4
    let y = -1e4
    const tick = () => {
      raf = 0
      document.querySelectorAll<HTMLElement>('.gloss').forEach((el) => {
        const r = el.getBoundingClientRect()
        const d = Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom))
        el.style.setProperty('--mx', `${x - r.left}px`)
        el.style.setProperty('--my', `${y - r.top}px`)
        el.style.setProperty('--go', String(Math.max(0, 1 - d / 120)))
      })
      if (reduce) return
      // Magnetic pull is capped to a few pixels so buttons never leave their slot.
      const MAX = 3
      const clamp = (v: number) => Math.max(-MAX, Math.min(MAX, v))
      document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
        const tx = Number(el.dataset.tx ?? 0)
        const ty = Number(el.dataset.ty ?? 0)
        const r = el.getBoundingClientRect()
        const dx = x - (r.left - tx + r.width / 2)
        const dy = y - (r.top - ty + r.height / 2)
        const inside = Math.abs(dx) < r.width / 2 + 16 && Math.abs(dy) < r.height / 2 + 16
        const mx = inside ? clamp(dx * 0.08) : 0
        const my = inside ? clamp(dy * 0.15) : 0
        el.dataset.tx = String(mx)
        el.dataset.ty = String(my)
        el.style.transform = `translate(${mx}px, ${my}px)`
      })
    }
    const move = (e: PointerEvent) => {
      // Touch and pen have no hover, so the sheen and magnetic pull only follow a mouse.
      if (e.pointerType !== 'mouse') return
      x = e.clientX
      y = e.clientY
      if (!raf) raf = requestAnimationFrame(tick)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      window.removeEventListener('pointermove', move)
      cancelAnimationFrame(raf)
    }
  }, [])
}

function Arrow({ up = false, className = '' }: { up?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className={`size-3.5 ${className}`} aria-hidden>
      {up ? <path d="M5 11L11 5M6 5h5v5" /> : <path d="M3 8h10M9 4l4 4-4 4" />}
    </svg>
  )
}

// Phone-only sizing. Every class is max-sm, so the desktop buttons stay exactly as they are.
const MOBILE_BUTTON = {
  auto: 'max-sm:h-11',
  full: 'max-sm:h-12 max-sm:w-full max-sm:justify-center max-sm:px-4',
  icon: 'max-sm:size-12 max-sm:justify-center max-sm:px-0',
}

function Button({
  children,
  href,
  onClick,
  primary = false,
  newTab = false,
  mobile = 'auto',
  className = '',
}: {
  children: ReactNode
  href?: string
  onClick?: () => void
  primary?: boolean
  newTab?: boolean
  mobile?: keyof typeof MOBILE_BUTTON
  className?: string
}) {
  const cls = `gloss group inline-flex h-10 items-center gap-2 rounded-full px-5 text-sm transition-colors max-sm:transition-[color,background-color,border-color,scale] max-sm:active:scale-[0.97] ${MOBILE_BUTTON[mobile]} ${
    primary
      ? 'bg-white text-black hover:bg-neutral-200 max-sm:active:bg-neutral-200'
      : 'border border-white/10 text-neutral-200 hover:border-white/25 max-sm:active:border-white/25 max-sm:active:bg-white/[0.04]'
  }`
  return (
    <span data-magnetic className={`inline-block ${mobile === 'full' ? 'max-sm:block max-sm:flex-1' : ''} ${className}`}>
      {href ? (
        <a href={href} className={cls} {...(newTab ? { target: '_blank', rel: 'noreferrer' } : {})}>
          {children}
        </a>
      ) : (
        <button type="button" onClick={onClick} className={cls}>
          {children}
        </button>
      )}
    </span>
  )
}

function Section({ id, title, note, children }: { id: string; title: ReactNode; note?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-16 border-t border-white/[0.06]">
      <div className="mx-auto max-w-5xl px-6 py-14 md:py-16 max-sm:px-5 max-sm:py-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 max-sm:mb-5 max-sm:gap-3">
          <div>
            <h2 className="text-2xl font-medium tracking-tight text-white md:text-3xl max-sm:text-[clamp(1.5rem,6.5vw,1.75rem)]">{title}</h2>
          </div>
          {note}
        </div>
        {children}
      </div>
    </section>
  )
}

/* ---------- Theme toggle (class on <html>, persisted) ---------- */

function ThemeToggle() {
  const [isLight, setIsLight] = useState(() => document.documentElement.classList.contains('light'))
  const toggle = () => {
    const next = !isLight
    setIsLight(next)
    document.documentElement.classList.toggle('light', next)
    try {
      localStorage.setItem('theme', next ? 'light' : 'dark')
    } catch {
      /* storage unavailable */
    }
  }
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${isLight ? 'dark' : 'light'} mode`}
      title={`Switch to ${isLight ? 'dark' : 'light'} mode`}
      className="gloss grid size-10 place-items-center rounded-full border border-white/10 text-neutral-300 transition-colors hover:border-white/25 hover:text-white max-sm:size-11 max-sm:active:bg-white/[0.06]"
    >
      <svg key={isLight ? 'moon' : 'sun'} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden className="theme-icon size-4">
        {isLight ? (
          <path d="M20 13.5A8 8 0 1 1 10.5 4a6.5 6.5 0 0 0 9.5 9.5z" />
        ) : (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
          </>
        )}
      </svg>
    </button>
  )
}

/* ---------- Navbar: underline -> travelling dot -> underline ---------- */

function Navbar({ active, onNav, onTalk }: { active: string; onNav: (id: string) => void; onTalk: () => void }) {
  const refs = useRef<Record<string, HTMLButtonElement | null>>({})
  const [ind, setInd] = useState({ x: 0, w: 0, ready: false })
  const first = useRef(true)
  const [open, setOpen] = useState(false)

  useLayoutEffect(() => {
    const el = refs.current[active]
    if (!el) return
    const x = el.offsetLeft
    const w = el.offsetWidth
    if (first.current) {
      first.current = false
      setInd({ x, w, ready: true })
      return
    }
    setInd((p) => ({ ...p, x: p.x + p.w / 2 - 2, w: 4 }))
    const t1 = setTimeout(() => setInd((p) => ({ ...p, x: x + w / 2 - 2, w: 4 })), 180)
    const t2 = setTimeout(() => setInd((p) => ({ ...p, x, w })), 560)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [active])

  // Mobile menu: lock page scroll while open; close on Escape or when the viewport grows to desktop.
  useEffect(() => {
    if (!open) return
    const root = document.documentElement
    root.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const wide = matchMedia('(min-width: 640px)')
    const onWide = () => wide.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      root.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])
  // Unlock scrolling before navigating so the smooth scroll isn't blocked by the menu lock.
  const close = (then: () => void) => {
    document.documentElement.style.overflow = ''
    setOpen(false)
    then()
  }

  const dot = ind.w <= 4
  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-bg/60 backdrop-blur-md backdrop-saturate-150 max-sm:transition-colors ${
        open ? 'max-sm:bg-bg' : ''
      }`}
    >
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6 max-sm:px-5">
        <a
          href={BASE_PATH}
          aria-label={`${SITE_NAME}, home`}
          onClick={(e) => {
            // Let modified clicks (new tab / window) behave like a normal link.
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
            e.preventDefault()
            close(() => onNav('home'))
          }}
          className="text-sm font-semibold tracking-tight text-white max-sm:-ml-2 max-sm:inline-flex max-sm:h-11 max-sm:items-center max-sm:px-2"
        >
          ST.
        </a>
        <nav className="relative hidden items-center gap-1 sm:flex">
          {NAV.map((n) => (
            <button
              key={n.id}
              ref={(el) => {
                refs.current[n.id] = el
              }}
              onClick={() => onNav(n.id)}
              className={`px-3 py-2 text-[13px] transition-colors ${active === n.id ? 'text-white' : 'text-neutral-500 hover:text-neutral-200'}`}
            >
              {n.label}
            </button>
          ))}
          {ind.ready && (
            <span
              aria-hidden
              className="absolute bottom-0.5 rounded-full bg-white"
              style={{
                left: ind.x + (dot ? 0 : 12),
                width: dot ? 4 : Math.max(ind.w - 24, 4),
                height: dot ? 4 : 1.5,
                transition: 'left .38s cubic-bezier(.65,0,.35,1), width .18s ease, height .18s ease',
              }}
            />
          )}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="relative grid size-11 place-items-center rounded-full border border-white/10 text-neutral-200 transition-colors active:bg-white/[0.06] sm:hidden"
          >
            <span
              aria-hidden
              className={`absolute h-[1.5px] w-4 rounded-full bg-current transition-transform duration-300 ease-out ${open ? 'rotate-45' : '-translate-y-[3.5px]'}`}
            />
            <span
              aria-hidden
              className={`absolute h-[1.5px] w-4 rounded-full bg-current transition-transform duration-300 ease-out ${open ? '-rotate-45' : 'translate-y-[3.5px]'}`}
            />
          </button>
        </div>
      </div>
    </header>
    {/* Mobile menu sheet: phones only, slides down from the header. */}
    <div id="mobile-menu" inert={!open} className={`fixed inset-x-0 top-14 bottom-0 z-40 sm:hidden ${open ? '' : 'pointer-events-none'}`}>
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close menu"
        onClick={() => setOpen(false)}
        className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
      />
      <nav
        aria-label="Mobile"
        className={`relative border-b border-white/[0.06] bg-bg px-5 pt-1 pb-6 shadow-[0_24px_48px_-24px_rgb(0_0_0/0.7)] transition-[opacity,translate] duration-300 ease-out ${
          open ? '' : '-translate-y-2 opacity-0'
        }`}
      >
        <ul>
          {NAV.map((n, i) => (
            <li
              key={n.id}
              className={`transition-[opacity,translate] duration-300 ease-out ${open ? '' : '-translate-y-1 opacity-0'}`}
              style={{ transitionDelay: open ? `${40 + i * 30}ms` : '0ms' }}
            >
              <button
                type="button"
                onClick={() => close(() => onNav(n.id))}
                aria-current={active === n.id ? 'location' : undefined}
                className="flex h-14 w-full items-center gap-4 border-b border-white/[0.06] text-left transition-opacity active:opacity-60"
              >
                <span className="w-5 font-mono text-[10px] text-neutral-600">0{i + 1}</span>
                <span className={`flex-1 font-display text-[22px] tracking-[-0.03em] ${active === n.id ? 'text-white' : 'text-neutral-400'}`}>
                  {n.label}
                </span>
                {active === n.id ? <span aria-hidden className="size-1.5 rounded-full bg-white" /> : <Arrow className="text-neutral-600" />}
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <Button primary mobile="full" onClick={() => close(onTalk)}>
            Get In Touch <Arrow />
          </Button>
        </div>
      </nav>
    </div>
    </>
  )
}

/* ---------- Hero backdrop: slow, silky domain-warped gradient (WebGL) ---------- */

const HERO_VERT = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }'
const HERO_FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uBase;
uniform vec3 uFold;
uniform vec3 uHi;
uniform vec2 uMouse;
uniform float uMouseAmt;
uniform float uLight;
uniform float uVel;
uniform vec3 uClick;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + 17.0; a *= 0.5; }
  return v;
}
// Light mode: diagonal blue/white ocean swells that ripple under the cursor.
vec3 ocean(vec2 uv, float aspect) {
  float T = uTime;
  float ax = max(aspect, 1.2);
  // Mirrored so the deep water sits top-right, away from the text on the left.
  vec2 p = vec2((1.0 - uv.x) * ax, uv.y);
  vec2 mp = vec2((1.0 - uMouse.x) * ax, uMouse.y);
  float dist = length(p - mp);
  // Ripples trail the moving cursor; a click sends out a single expanding ring.
  float rip = sin(dist * 38.0 - T * 5.0) * exp(-dist * 6.0) * uMouseAmt * uVel;
  vec2 cp = vec2((1.0 - uClick.x) * ax, uClick.y);
  float cr = length(p - cp) - uClick.z * 0.5;
  float ring = sin(cr * 42.0) * exp(-cr * cr * 60.0) * exp(-uClick.z * 1.1);
  float bulge = exp(-dist * dist * 9.0) * uMouseAmt * 0.05;

  float across = p.x - p.y;
  float along = p.x + p.y;
  float warp = 0.14 * sin(along * 1.7 + T * 0.35) + 0.08 * sin(along * 3.3 - T * 0.5)
             + 0.22 * (fbm(vec2(along * 0.9, across * 0.7) + T * 0.04) - 0.5);
  float s = across + warp + bulge + (rip + ring) * 0.018;
  float depth = 1.0 - smoothstep(-0.6, 1.15, s);
  float ph1 = s * 8.0 - T * 0.55;
  float ph2 = s * 15.0 + along * 0.8 - T * 0.8;
  float swell = 0.5 + 0.5 * sin(ph1);
  float crest = pow(max(0.0, sin(ph1 + 0.6)), 26.0) + 0.5 * pow(max(0.0, sin(ph2)), 40.0) * depth;

  vec3 white = vec3(0.985, 0.985, 0.975);
  vec3 foam = vec3(0.86, 0.93, 0.985);
  vec3 sky = vec3(0.68, 0.83, 0.95);
  vec3 deep = vec3(0.45, 0.65, 0.87);
  vec3 col = mix(white, sky, depth);
  col = mix(col, deep, depth * (1.0 - swell) * 0.6);
  col = mix(col, white, clamp(crest, 0.0, 1.0) * (0.25 + 0.75 * depth));
  float wash = smoothstep(0.55, 1.0, uv.x) * (1.0 - smoothstep(0.0, 0.5, uv.y)) * (1.0 - depth);
  col = mix(col, foam, wash * 0.6);
  // Light catching the ripples, plus a soft sunlit spot under the cursor.
  col += (rip + ring) * 0.05;
  col = mix(col, white, exp(-dist * dist * 12.0) * uMouseAmt * 0.15);
  return col;
}
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  vec3 col;
  if (uLight > 0.5) {
    col = ocean(uv, aspect);
  } else {
  vec2 p = vec2(uv.x * aspect, uv.y) * 1.1;
  // Cursor: gently push and swirl the folds around the pointer.
  vec2 off = p - vec2(uMouse.x * aspect, uMouse.y) * 1.1;
  float infl = exp(-dot(off, off) * 4.0) * uMouseAmt;
  // Kept tiny: the domain warp below amplifies any shift in p.
  p += off * infl * 0.03 + vec2(-off.y, off.x) * infl * 0.04;
  float t = uTime * 0.035;
  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, 1.3) - t));
  vec2 r = vec2(fbm(p + 3.0 * q + vec2(1.7, 9.2) + 1.3 * t), fbm(p + 3.0 * q + vec2(8.3, 2.8) - 0.9 * t));
  float f = fbm(p + 2.5 * r);
  float phase = f * 10.0 + q.x * 6.0;
  float band = sin(phase);
  // Calmer on the left where the text sits, richer on the right.
  float side = max(0.35 + 0.65 * smoothstep(0.1, 0.95, uv.x), infl * 0.5);
  float fold = smoothstep(-0.3, 1.0, band) * smoothstep(0.3, 0.7, f + r.x * 0.3) * side;
  float ridge = exp(-pow(band * 6.0, 2.0)) * step(0.0, cos(phase)) * smoothstep(0.35, 0.75, f) * side;
  col = mix(uBase, uFold, fold);
  col = mix(col, uHi, ridge * (0.5 + infl * 0.15) + infl * 0.025);
  }
  col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 255.0; // dither against banding
  gl_FragColor = vec4(col, 1.0);
}`
const HERO_THEMES = {
  dark: { base: [0.039, 0.039, 0.039], fold: [0.17, 0.18, 0.2], hi: [0.62, 0.63, 0.65] },
  light: { base: [0.965, 0.957, 0.929], fold: [0.72, 0.85, 0.95], hi: [1, 0.995, 0.98] },
}

function HeroBackdrop() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const gl = canvas?.getContext('webgl', { antialias: false })
    if (!canvas || !gl) return
    const shader = (type: number, src: string) => {
      const sh = gl.createShader(type)!
      gl.shaderSource(sh, src)
      gl.compileShader(sh)
      return sh
    }
    const prog = gl.createProgram()!
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, HERO_VERT))
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, HERO_FRAG))
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
    gl.useProgram(prog)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'p')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    const u = (n: string) => gl.getUniformLocation(prog, n)
    const [uRes, uTime, uBase, uFold, uHi, uMouse, uMouseAmt, uLight, uVel, uClick] = ['uRes', 'uTime', 'uBase', 'uFold', 'uHi', 'uMouse', 'uMouseAmt', 'uLight', 'uVel', 'uClick'].map(u)
    // Pointer target (canvas uv, y up) and eased values that follow it.
    const target = { x: 0.7, y: 0.5, amt: 0 }
    const eased = { x: 0.7, y: 0.5, amt: 0, vel: 0 }
    let moved = 0 // cursor travel since the last frame, drives ripple strength
    const click = { x: 0, y: 0, at: -1e9 }

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    // Phones get a lighter render: lower resolution and roughly half the frame rate.
    const small = matchMedia('(max-width: 639px)')
    let frame = 0
    let tapTimer: ReturnType<typeof setTimeout> | undefined
    const start = performance.now()
    let raf = 0
    let visible = true
    const draw = () => {
      eased.x += (target.x - eased.x) * 0.03
      eased.y += (target.y - eased.y) * 0.03
      eased.amt += (target.amt - eased.amt) * 0.03
      gl.uniform2f(uMouse, eased.x, eased.y)
      gl.uniform1f(uMouseAmt, eased.amt)
      eased.vel += (Math.min(1, moved * 30) - eased.vel) * 0.08
      moved = 0
      gl.uniform1f(uVel, eased.vel)
      gl.uniform3f(uClick, click.x, click.y, Math.min((performance.now() - click.at) / 1000, 60))
      gl.uniform1f(uTime, reduce ? 20 : (performance.now() - start) / 1000 + 20)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    const loop = () => {
      if (!small.matches || frame++ % 2 === 0) draw()
      raf = visible && !reduce ? requestAnimationFrame(loop) : 0
    }
    const setTheme = () => {
      const isLight = document.documentElement.classList.contains('light')
      const th = isLight ? HERO_THEMES.light : HERO_THEMES.dark
      gl.uniform1f(uLight, isLight ? 1 : 0)
      gl.uniform3fv(uBase, th.base)
      gl.uniform3fv(uFold, th.fold)
      gl.uniform3fv(uHi, th.hi)
    }
    // Rendered at reduced resolution: the image is soft, so this is invisible and much cheaper.
    const resize = () => {
      const scale = Math.min(devicePixelRatio, 1.5) * (small.matches ? 0.4 : 0.5)
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale))
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale))
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uRes, canvas.width, canvas.height)
    }
    setTheme()
    resize()
    loop()
    const ro = new ResizeObserver(() => {
      resize()
      if (!raf) draw()
    })
    const mo = new MutationObserver(() => {
      setTheme()
      if (!raf) draw()
    })
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !raf && !reduce) loop()
    })
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = canvas.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width
      const y = 1 - (e.clientY - r.top) / r.height
      const inside = x >= 0 && x <= 1 && y >= 0 && y <= 1
      if (inside) {
        moved += Math.hypot(x - target.x, y - target.y)
        target.x = x
        target.y = y
      }
      target.amt = inside ? 1 : 0
    }
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') target.amt = 0
    }
    const onDown = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width
      const y = 1 - (e.clientY - r.top) / r.height
      if (x < 0 || x > 1 || y < 0 || y > 1) return
      Object.assign(click, { x, y, at: performance.now() })
      if (e.pointerType !== 'mouse') {
        // Touch has no hover, so a tap briefly stands in for the cursor.
        target.x = eased.x = x
        target.y = eased.y = y
        target.amt = 1
        moved += 0.04
        clearTimeout(tapTimer)
        tapTimer = setTimeout(() => (target.amt = 0), 1400)
      }
    }
    if (!reduce) {
      window.addEventListener('pointermove', onMove, { passive: true })
      window.addEventListener('pointerdown', onDown, { passive: true })
      document.documentElement.addEventListener('pointerleave', onLeave)
    }
    ro.observe(canvas)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    io.observe(canvas)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(tapTimer)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      ro.disconnect()
      mo.disconnect()
      io.disconnect()
    }
  }, [])
  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 size-full [mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
    />
  )
}

/* ---------- Sections ---------- */

function Intro({ onTalk, onWork }: { onTalk: () => void; onWork: () => void }) {
  const [i, setI] = useState(0)
  const role = ROLES[i]
  const typeDuration = role.length * 52
  const dissolveStart = typeDuration + 950
  const dissolveStep = 48
  const dissolveSweep = (role.length - 1) * dissolveStep
  useEffect(() => {
    const t = setTimeout(() => setI((v) => (v + 1) % ROLES.length), dissolveStart + dissolveSweep + 1100)
    return () => clearTimeout(t)
  }, [role, dissolveStart, dissolveSweep])
  return (
    <section id="home" className="relative isolate overflow-hidden">
      <HeroBackdrop />
      <div className="mx-auto flex min-h-[88vh] max-w-5xl flex-col justify-center px-6 pt-28 pb-20 max-sm:min-h-0 max-sm:px-5 max-sm:pt-24 max-sm:pb-12">
      <p className="flex items-center gap-2 font-mono text-xs text-neutral-500">
        <span aria-hidden className="relative grid size-2 place-items-center">
          <span className="status-glow absolute -inset-0.5 rounded-full bg-emerald-400/30 blur-[3px]" />
          <span className="status-core relative size-1.5 rounded-full bg-emerald-400 shadow-[0_0_3px_rgb(52_211_153/0.5)]" />
        </span>
        Available for work
      </p>
      <h1 className="mt-6 text-5xl font-medium leading-[1.02] tracking-tight text-white md:text-[88px] max-sm:mt-5 max-sm:text-[clamp(2.75rem,13.5vw,3.5rem)] max-sm:leading-[0.98]">
        Shiva Teja
        <br />
        <span className="text-neutral-500">Rasakatla</span>
      </h1>
      <div className="mt-5 h-6 overflow-hidden text-base text-neutral-400" aria-live="polite">
        <span className="sr-only">{role}</span>
        <span key={i} aria-hidden className="role-word inline-flex whitespace-pre">
          {role.split('').map((character, index) => (
            <span
              key={`${character}-${index}`}
              data-character={character}
              className="role-char"
              style={
                {
                  '--type-delay': `${index * 52}ms`,
                  '--snap-delay': `${dissolveStart + (role.length - 1 - index) * dissolveStep}ms`,
                } as CSSProperties
              }
            >
              {character}
            </span>
          ))}
          <span
            className="role-cursor"
            style={{ '--snap-delay': `${dissolveStart}ms` } as CSSProperties}
          />
        </span>
      </div>
      <p className="mt-4 max-w-md leading-relaxed max-sm:max-w-[34ch] max-sm:text-[15px]">
        I build interactive web experiences where design and engineering meet.
      </p>
      <div className="mt-10 flex flex-wrap gap-3 max-sm:mt-8 max-sm:flex-nowrap max-sm:gap-2.5">
        <Button primary mobile="full" onClick={onTalk}>
          Get In Touch <Arrow />
        </Button>
        <Button mobile="full" className="sm:hidden" onClick={onWork}>
          View work
        </Button>
      </div>
      </div>
    </section>
  )
}

function Skills() {
  const [filter, setFilter] = useState<'all' | Cat>('all')
  const [sound, setSound] = useState(true)
  // Touch has no hover, so a tap plays the note and pops the logo instead.
  const onTap = (e: RPointerEvent<HTMLLIElement>, note: number) => {
    if (e.pointerType === 'mouse') return
    if (sound) playNote(note)
    const el = e.currentTarget
    el.classList.remove('tapped')
    void el.offsetWidth // restart the pop when tapped repeatedly
    el.classList.add('tapped')
    setTimeout(() => el.classList.remove('tapped'), 650)
  }
  return (
    <Section
      id="skills"
      title={
        <>
          Skills
          <button
            onClick={() => setSound((s) => !s)}
            aria-pressed={sound}
            className="ml-3 align-middle font-mono text-[11px] font-normal tracking-normal text-neutral-600 transition-colors hover:text-neutral-300 max-sm:ml-2"
          >
            <span className="max-sm:hidden">( hover to play )</span>
            <span className="sm:hidden">( tap to play )</span>
          </button>
        </>
      }
      note={
        <div className="flex flex-wrap items-center gap-1 max-sm:w-full max-sm:flex-nowrap max-sm:gap-2">
          <button
            type="button"
            onClick={() => setSound((v) => !v)}
            aria-pressed={sound}
            aria-label={sound ? 'Mute tile sounds' : 'Unmute tile sounds'}
            title={sound ? 'Sound on' : 'Sound off'}
            className={`mr-1 grid size-8 place-items-center rounded-md border border-white/10 transition-colors hover:border-white/25 max-sm:mr-0 max-sm:size-[42px] max-sm:shrink-0 max-sm:rounded-lg max-sm:active:bg-white/[0.06] ${
              sound ? 'text-neutral-200' : 'text-neutral-600'
            }`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="size-4">
              <path d="M4 9h3l5-4v14l-5-4H4z" />
              {sound ? <path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" /> : <path d="M16 9l5 6M21 9l-5 6" />}
            </svg>
          </button>
          <div
            className="flex flex-wrap gap-1 max-sm:flex-1 max-sm:flex-nowrap max-sm:gap-0.5 max-sm:rounded-lg max-sm:border max-sm:border-white/[0.06] max-sm:p-0.5"
            role="tablist"
          >
          {FILTERS.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`h-8 rounded-md px-3 text-xs transition-colors max-sm:h-9 max-sm:flex-1 max-sm:px-0 max-sm:text-[13px] ${
                filter === f.id ? 'bg-white/10 text-white' : 'text-neutral-500 hover:text-neutral-200'
              }`}
            >
              {f.label}
            </button>
          ))}
          </div>
        </div>
      }
    >
      <ul className="flex flex-wrap gap-2">
        {SKILLS.map((s, idx) => {
          const dim = filter !== 'all' && filter !== s.cat
          return (
            <li
              key={s.name}
              onPointerEnter={(e) => e.pointerType === 'mouse' && sound && playNote(NOTES[idx % NOTES.length])}
              onPointerUp={(e) => onTap(e, NOTES[idx % NOTES.length])}
              style={{ '--brand': s.icon.hex ? `#${s.icon.hex}` : 'var(--color-white)' } as CSSProperties}
              className={`skill gloss flex h-10 cursor-default items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.04] px-3.5 text-sm text-neutral-200 transition-all duration-300 hover:-translate-y-px hover:border-white/15 hover:bg-white/[0.07] hover:text-white max-sm:touch-manipulation max-sm:select-none max-sm:px-3 max-sm:active:border-white/15 max-sm:active:bg-white/[0.08] ${
                dim ? 'opacity-20 blur-[1.5px]' : ''
              }`}
            >
              <svg viewBox="0 0 24 24" aria-hidden className="skill-icon size-[17px] fill-[var(--brand)]">
                <path d={s.icon.path} />
              </svg>
              {s.name}
            </li>
          )
        })}
      </ul>
    </Section>
  )
}

function ProjectVisual({ kind }: { kind: ProjectVisualKind }) {
  if (kind === 'ecg') {
    return (
      <div className="relative h-40 overflow-hidden rounded-xl border border-white/[0.08] bg-black/20 text-white">
        <div className="absolute inset-x-4 top-3 z-10 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-neutral-500">
          <span>ECG analysis</span>
          <span>13 leads</span>
        </div>
        <svg viewBox="0 0 420 160" preserveAspectRatio="none" aria-hidden className="absolute inset-0 size-full">
          <defs>
            <pattern id="ecg-small-grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M10 0H0V10" fill="none" stroke="currentColor" strokeOpacity=".055" strokeWidth=".7" />
            </pattern>
            <pattern id="ecg-grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <rect width="50" height="50" fill="url(#ecg-small-grid)" />
              <path d="M50 0H0V50" fill="none" stroke="currentColor" strokeOpacity=".09" strokeWidth="1" />
            </pattern>
            <linearGradient id="ecg-line-fade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="currentColor" stopOpacity=".12" />
              <stop offset=".18" stopColor="currentColor" stopOpacity=".75" />
              <stop offset=".82" stopColor="currentColor" stopOpacity=".75" />
              <stop offset="1" stopColor="currentColor" stopOpacity=".12" />
            </linearGradient>
          </defs>
          <rect width="420" height="160" fill="url(#ecg-grid)" />
          <path
            d="M0 93h40l9-2 8 2h31l9-6 9 6h20l7-17 7 56 11-104 12 65h22l9-13 12 13h24l8-3 9 3h42l8-8 8 8h18l7-16 8 54 11-98 11 60h32l10-7 10 7h24"
            fill="none"
            stroke="url(#ecg-line-fade)"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
          <circle cx="150" cy="28" r="3.5" fill="currentColor" fillOpacity=".7" />
          <circle cx="342" cy="33" r="3.5" fill="currentColor" fillOpacity=".7" />
        </svg>
        <div className="absolute right-4 bottom-3 rounded-full border border-white/10 bg-bg/70 px-2.5 py-1 font-mono text-[9px] text-neutral-400 backdrop-blur">
          Signal ready
        </div>
      </div>
    )
  }

  if (kind === 'market') {
    return (
      <div className="relative h-40 overflow-hidden rounded-xl border border-white/[0.08] bg-black/20 p-3 text-white">
        <div className="flex h-full flex-col rounded-lg border border-white/[0.08] bg-bg/60 p-2.5 shadow-sm backdrop-blur">
          <div className="flex items-center gap-2">
            <div className="flex h-6 flex-1 items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-2 font-mono text-[8px] text-neutral-500">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden className="size-2.5">
                <circle cx="7" cy="7" r="4" />
                <path d="m10 10 3 3" />
              </svg>
              Search campus listings
            </div>
            <span className="rounded-md bg-white px-2 py-1 font-mono text-[8px] font-medium text-black">Post item</span>
          </div>
          <div className="mt-2 flex gap-1 font-mono text-[7px] text-neutral-500">
            <span className="rounded-full bg-white/10 px-2 py-0.5 text-neutral-200">All</span>
            <span className="rounded-full border border-white/10 px-2 py-0.5">Buy</span>
            <span className="rounded-full border border-white/10 px-2 py-0.5">Rent</span>
          </div>
          <div className="mt-2 grid flex-1 grid-cols-3 gap-1.5">
            {[
              { item: 'Books', type: 'SELL', shape: 'M5 4h10v13H5zM8 4v13' },
              { item: 'Cycle', type: 'RENT', shape: 'M6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm12 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM9 6h4l3 6H9l3-8' },
              { item: 'Laptop', type: 'SELL', shape: 'M5 5h14v9H5zM3 17h18' },
            ].map((listing) => (
              <div key={listing.item} className="relative overflow-hidden rounded-md border border-white/[0.08] bg-white/[0.035] p-1.5">
                <span className="absolute top-1 right-1 rounded-sm border border-white/10 bg-bg/70 px-1 font-mono text-[5px] text-neutral-400">
                  {listing.type}
                </span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="mx-auto mt-2 size-8 text-neutral-500">
                  <path d={listing.shape} />
                </svg>
                <p className="mt-1 truncate text-[8px] font-medium text-neutral-300">{listing.item}</p>
                <div className="mt-1 h-1 w-2/3 rounded-full bg-white/10" />
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-40 overflow-hidden rounded-xl border border-white/[0.08] bg-black/20 p-3 text-white">
      <svg viewBox="0 0 360 160" preserveAspectRatio="none" aria-hidden className="pointer-events-none absolute inset-0 size-full text-neutral-400">
        <path d="M46 126C80 126 79 45 128 45M232 42c42 0 39 83 82 83M128 45h104" fill="none" stroke="currentColor" strokeOpacity=".16" strokeDasharray="3 5" />
        <circle cx="46" cy="126" r="3" fill="currentColor" fillOpacity=".35" />
        <circle cx="128" cy="45" r="3" fill="currentColor" fillOpacity=".35" />
        <circle cx="232" cy="42" r="3" fill="currentColor" fillOpacity=".35" />
        <circle cx="314" cy="125" r="3" fill="currentColor" fillOpacity=".35" />
      </svg>
      <div className="relative mx-auto flex h-full max-w-[260px] flex-col rounded-lg border border-white/[0.08] bg-bg/65 p-2.5 shadow-sm backdrop-blur">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
          <div className="flex items-center gap-1.5">
            <span className="grid size-4 place-items-center rounded bg-white text-[7px] font-bold text-black">C</span>
            <span className="text-[9px] font-medium text-neutral-300">CollegeGPT</span>
          </div>
          <span className="font-mono text-[7px] text-neutral-600">RAG · ONLINE</span>
        </div>
        <div className="mt-2 flex flex-1 flex-col gap-1.5">
          <div className="ml-auto max-w-[78%] rounded-lg rounded-br-sm bg-white/10 px-2 py-1.5 text-[7px] leading-relaxed text-neutral-300">
            What are the admission requirements?
          </div>
          <div className="max-w-[88%] rounded-lg rounded-bl-sm border border-white/[0.08] bg-white/[0.025] px-2 py-1.5 text-[7px] leading-relaxed text-neutral-400">
            Based on the college documents, eligibility includes…
            <div className="mt-1.5 flex gap-1">
              <span className="rounded border border-white/10 px-1 py-0.5 font-mono text-[6px]">handbook.pdf</span>
              <span className="rounded border border-white/10 px-1 py-0.5 font-mono text-[6px]">03 sources</span>
            </div>
          </div>
        </div>
        <div className="mt-1.5 flex h-5 items-center justify-between rounded-md border border-white/[0.08] bg-white/[0.025] px-2 font-mono text-[7px] text-neutral-600">
          Ask about KITSW…
          <Arrow up className="size-2.5 text-neutral-300" />
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ p }: { p: Project }) {
  const ref = useRef<HTMLElement>(null)
  const onMove = (e: RPointerEvent) => {
    const el = ref.current
    // The tilt follows a mouse only; on touch it would fight with scrolling.
    if (!el || e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(900px) rotateX(${-py * 3}deg) rotateY(${px * 4}deg) translateY(-2px)`
  }
  return (
    <article
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={() => ref.current && (ref.current.style.transform = '')}
      className="gloss group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[linear-gradient(to_bottom,var(--grad-from),var(--grad-to))] p-6 shadow-[inset_0_1px_0_rgb(255_255_255/0.06),0_20px_40px_-24px_var(--card-shadow)] transition-[transform,border-color] duration-300 ease-out hover:border-white/15 max-sm:p-5"
    >
      {/* soft reflection band */}
      <span aria-hidden className="pointer-events-none absolute -top-1/2 left-0 h-full w-full -skew-y-12 bg-gradient-to-b from-white/[0.05] to-transparent opacity-60 transition-transform duration-700 group-hover:translate-y-6" />
      <div>
        <ProjectVisual kind={p.visual} />
      </div>
      <h3 className="mt-6 text-xl font-medium tracking-tight text-white max-sm:mt-5">{p.title}</h3>
      <p className="mt-1 text-sm text-neutral-500">{p.sub}</p>
      <p className="mt-4 text-sm leading-relaxed max-sm:mt-3 max-sm:text-[15px] max-sm:leading-[1.6]">{p.desc}</p>
      <ul className="mt-6 flex flex-wrap gap-1.5 max-sm:mt-4">
        {p.tags.map((t) => (
          <li key={t} className="rounded-md border border-white/[0.08] px-2 py-1 font-mono text-[11px] text-neutral-400">
            {t}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-8 text-sm max-sm:pt-5">
        <a
          href={p.repo}
          target="_blank"
          rel="noreferrer"
          className="group/gh inline-flex h-9 items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 text-neutral-200 transition-colors hover:border-white/30 hover:bg-white/[0.07] hover:text-white max-sm:h-11 max-sm:flex-1 max-sm:justify-center max-sm:active:bg-white/[0.08]"
        >
          <svg viewBox="0 0 24 24" aria-hidden className="size-4 fill-current transition-transform duration-300 group-hover/gh:-rotate-12 group-hover/gh:scale-110">
            <path d={siGithub.path} />
          </svg>
          GitHub
        </a>
        {p.demo && (
          <a
            href={p.demo}
            target="_blank"
            rel="noreferrer"
            className="group/demo inline-flex h-9 items-center gap-2 rounded-full bg-white px-4 font-medium text-black transition-colors hover:bg-neutral-200 max-sm:h-11 max-sm:flex-1 max-sm:justify-center max-sm:active:bg-neutral-200"
          >
            Live demo <Arrow className="transition-transform group-hover/demo:translate-x-0.5" />
          </a>
        )}
      </div>
    </article>
  )
}

const PROJECTS_SHOWN = 3

function Projects() {
  const [all, setAll] = useState(false)
  const list = all ? PROJECTS : PROJECTS.slice(0, PROJECTS_SHOWN)
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 max-sm:gap-3">
        {list.map((p) => (
          <ProjectCard key={p.title} p={p} />
        ))}
      </div>
      {/* Only appears once there are more projects than fit in the first row */}
      {PROJECTS.length > PROJECTS_SHOWN && (
        <div className="mt-10 flex justify-center">
          <Button onClick={() => setAll((v) => !v)}>
            {all ? 'Show fewer projects' : 'View All Projects'} <Arrow className={all ? '-rotate-90' : 'rotate-90'} />
          </Button>
        </div>
      )}
    </Section>
  )
}

function GitHubGraph() {
  const [caption] = useState(() => {
    try {
      if (!localStorage.getItem('gh-caption-seen')) {
        localStorage.setItem('gh-caption-seen', '1')
        return CAPTIONS[0]
      }
      return CAPTIONS[Math.floor(Math.random() * CAPTIONS.length)]
    } catch {
      return CAPTIONS[0]
    }
  })
  const [days, setDays] = useState<Day[]>([])
  const [total, setTotal] = useState<number | null>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  // Phones: tapping a square replaces the hover tooltip.
  const [picked, setPicked] = useState<Day | null>(null)
  const phone = useMediaQuery('(max-width: 639px)')
  useEffect(() => {
    const ctrl = new AbortController()
    fetch(`https://github-contributions-api.jogruber.de/v4/${GH_USER}?y=last`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: { total: { lastYear: number }; contributions: Day[] }) => {
        setDays(d.contributions)
        setTotal(d.total.lastYear)
        setStatus('ready')
      })
      .catch((err: unknown) => {
        if (!(err instanceof DOMException && err.name === 'AbortError')) setStatus('error')
      })
    return () => ctrl.abort()
  }, [])

  // Phones show the last six months so the graph fits the screen without sideways scrolling.
  const weeks = phone ? toWeeks(days).slice(-26) : toWeeks(days)
  const months = weeks.flatMap((w, i) => {
    const first = w.find(Boolean)
    if (!first) return []
    const d = new Date(`${first.date}T00:00:00`)
    return d.getDate() <= 7 && i < weeks.length - 2 ? [{ col: i, label: d.toLocaleString('en', { month: 'short' }) }] : []
  })
  const cols = { gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }

  return (
    <Section
      id="github"
      title="GitHub activity"
      note={
        <a href={PROFILE.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-mono text-xs text-neutral-500 transition-colors hover:text-white">
          @{GH_USER} <Arrow up className="size-3" />
        </a>
      }
    >
      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[var(--card)] p-5 max-sm:p-4">
        <div>
          <div className="mb-2 grid font-mono text-[10px] text-neutral-500" style={cols}>
            {months.map((m) => (
              <span key={m.col} style={{ gridColumn: `${m.col + 1} / span 4` }}>
                {m.label}
              </span>
            ))}
          </div>
          <div className="grid grid-flow-col grid-rows-7 gap-[3px]" style={cols}>
            {weeks.flatMap((week, w) =>
              Array.from({ length: 7 }, (_, d) => {
                const day = week[d]
                return (
                  <span
                    key={`${w}-${d}`}
                    title={day ? `${day.count} contribution${day.count === 1 ? '' : 's'} on ${day.date}` : undefined}
                    onClick={() => day && setPicked(day)}
                    className={`aspect-square rounded-[2px] ${day ? LEVEL[day.level] : ''} ${
                      day && picked?.date === day.date ? 'max-sm:ring-1 max-sm:ring-white/70' : ''
                    }`}
                  />
                )
              }),
            )}
          </div>
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 text-xs max-sm:mt-4 max-sm:gap-3">
          <p className="text-neutral-200">
            “{caption}”
            <span className="ml-2 text-neutral-500 max-sm:mt-1 max-sm:ml-0 max-sm:block" role={status === 'error' ? 'alert' : undefined}>
              {status === 'error' ? (
                <>
                  Couldn't load live activity right now.{' '}
                  <a href={PROFILE.github} target="_blank" rel="noreferrer" className="text-neutral-300 underline decoration-white/25 underline-offset-2 hover:text-white">
                    View it on GitHub
                  </a>
                </>
              ) : status === 'loading' ? (
                'Loading activity…'
              ) : (
                `${total} contributions in the last year`
              )}
            </span>
          </p>
          <div className="flex items-center gap-1.5 text-neutral-500">
            Less {LEVEL.map((c) => <span key={c} className={`size-2.5 rounded-[2px] ${c}`} />)} More
          </div>
          <p className="w-full font-mono text-[10px] text-neutral-500 sm:hidden" aria-live="polite">
            {picked
              ? `${picked.count} contribution${picked.count === 1 ? '' : 's'} · ${new Date(`${picked.date}T00:00:00`).toLocaleDateString('en', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}`
              : 'Last 6 months · tap a day for details'}
          </p>
        </div>
      </div>
    </Section>
  )
}

const SOCIAL_LINKS: { label: string; href: string; icon: Icon }[] = [
  { label: 'GitHub', href: PROFILE.github, icon: light(siGithub) },
  { label: 'LinkedIn', href: PROFILE.linkedin, icon: LINKEDIN_ICON },
  { label: 'LeetCode', href: PROFILE.leetcode, icon: siLeetcode },
  { label: 'Resume', href: PROFILE.resume, icon: RESUME_ICON },
  { label: 'Mail', href: `mailto:${EMAIL}`, icon: MAIL_ICON },
]

function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-2 max-sm:gap-3 ${className}`}>
      {SOCIAL_LINKS.map((l) => (
        <Button key={l.label} mobile="icon" href={l.href} newTab={!l.href.startsWith('mailto:')}>
          {/* Logos sit in the text colour and pick up their brand colour on hover (or press on phones). */}
          <svg
            viewBox="0 0 24 24"
            aria-hidden
            style={{ '--brand': l.icon.hex ? `#${l.icon.hex}` : 'currentColor' } as CSSProperties}
            className="size-4 shrink-0 fill-current transition-colors duration-300 group-hover:fill-[var(--brand)] max-sm:size-5 max-sm:group-active:fill-[var(--brand)]"
          >
            <path d={l.icon.path} />
          </svg>
          {/* Phones show the logo only; the name stays available to screen readers. */}
          <span className="max-sm:sr-only">{l.label}</span>
        </Button>
      ))}
    </div>
  )
}

function About() {
  return (
    <Section id="about" title="About me">
      <ul className="space-y-5 text-justify text-lg leading-relaxed text-neutral-400 max-sm:space-y-4 max-sm:text-left max-sm:text-base max-sm:leading-[1.7]">
        <li className="flex gap-4 max-sm:gap-3">
          <span aria-hidden className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-neutral-500" />
          <span>
            Hi, I'm a <strong className="font-medium text-white">B.Tech student specializing in CSE(AI &amp; ML)</strong>,
            interested in building useful software that combines thoughtful design, solid engineering, and intelligent
            technology.
          </span>
        </li>
        <li className="flex gap-4 max-sm:gap-3">
          <span aria-hidden className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-neutral-500" />
          <span>
            I work across{' '}
            <strong className="font-medium text-white">
              software development, web technologies, Machine Learning, and Generative AI
            </strong>
            , exploring ways to turn ideas into practical applications through clean interfaces, reliable functionality, and
            data-driven solutions.
          </span>
        </li>
        <li className="flex gap-4 max-sm:gap-3">
          <span aria-hidden className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-neutral-500" />
          <span>
            I'm continuously improving my skills in{' '}
            <strong className="font-medium text-white">programming, full-stack development, and AI engineering</strong> through
            hands-on projects, experimenting with new technologies, and solving real-world problems.
          </span>
        </li>
      </ul>
    </Section>
  )
}

function StillHere({ onTalk }: { onTalk: () => void }) {
  return (
    <section id="contact" className="border-t border-white/[0.06]">
      <div className="mx-auto flex max-w-5xl flex-col items-center px-6 py-16 md:py-20 text-center max-sm:px-5 max-sm:py-12">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-500">Scrolled too far?</p>
        <h2 className="mt-4 max-w-2xl text-4xl font-medium tracking-tight text-white md:text-5xl max-sm:mt-3 max-sm:text-[clamp(2.125rem,9.5vw,2.625rem)]">
          Let's work together.
        </h2>
        <p className="mt-5 max-w-lg leading-relaxed text-neutral-400 max-sm:mt-4 max-sm:max-w-[36ch] max-sm:text-[15px]">
          Have a project in mind? Let's create something amazing.{' '}
          <br className="max-sm:hidden" />
          I'm open to full-time positions, internships and freelance work.
        </p>
        <span data-magnetic className="mt-10 inline-block max-sm:mt-8 max-sm:block max-sm:w-full">
          <button
            type="button"
            onClick={onTalk}
            className="gloss group inline-flex h-12 items-center gap-2 rounded-full bg-white px-9 text-[15px] font-medium text-black shadow-[0_8px_30px_-6px_rgb(0_0_0/0.6)] transition-colors hover:bg-neutral-200 max-sm:h-13 max-sm:w-full max-sm:justify-center max-sm:transition-[background-color,scale] max-sm:active:scale-[0.98] max-sm:active:bg-neutral-200"
          >
            Let's Talk <Arrow className="transition-transform group-hover:translate-x-0.5" />
          </button>
        </span>
        <div className="mt-14 flex w-full max-w-md items-center gap-4 text-xs text-neutral-600 max-sm:mt-10">
          <span className="h-px flex-1 bg-white/10" />
          or find me on
          <span className="h-px flex-1 bg-white/10" />
        </div>
        <SocialLinks className="mt-6 justify-center max-sm:mt-5" />
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-white/[0.06]">
      <p className="mx-auto max-w-5xl px-6 py-8 text-center text-xs text-neutral-600 max-sm:px-5 max-sm:pt-6 max-sm:pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        © {new Date().getFullYear()} Shiva Teja Rasakatla. All rights reserved.
      </p>
    </footer>
  )
}

function useCopy() {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setState('copied')
    } catch {
      setState('failed')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setState('idle'), 2500)
  }
  return [state, copy] as const
}

function Check({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={`size-3.5 ${className}`}>
      <path d="M3.5 8.5l3 3 6-7" />
    </svg>
  )
}

/** The email address as a mailto link, with a copy button and visible feedback. */
function EmailLine({ className = '' }: { className?: string }) {
  const [copyState, copy] = useCopy()
  return (
    <div className={`flex flex-wrap items-center gap-x-3 gap-y-2 ${className}`}>
      <a
        href={`mailto:${EMAIL}`}
        className="break-all font-mono text-sm text-neutral-200 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white hover:decoration-white/60 max-sm:py-2"
      >
        {EMAIL}
      </a>
      <button
        type="button"
        onClick={() => copy(EMAIL)}
        className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-3 font-mono text-[11px] transition-colors max-sm:h-10 max-sm:px-4 max-sm:active:bg-white/[0.06] ${
          copyState === 'failed' ? 'border-red-400/40 text-red-400' : 'border-white/10 text-neutral-400 hover:border-white/25 hover:text-white'
        }`}
      >
        {copyState === 'copied' ? (
          <>
            <Check className="text-emerald-400" /> Copied
          </>
        ) : copyState === 'failed' ? (
          "Couldn't copy — select it instead"
        ) : (
          'Copy email'
        )}
      </button>
      <span role="status" className="sr-only">
        {copyState === 'copied' ? 'Email address copied to clipboard' : copyState === 'failed' ? "Couldn't copy the email address" : ''}
      </span>
    </div>
  )
}

type ContactForm = { name: string; contact: string; message: string }
type ContactErrors = Partial<Record<keyof ContactForm, string>>
const FIELDS = ['name', 'contact', 'message'] as const
const EMPTY_CONTACT_FORM: ContactForm = { name: '', contact: '', message: '' }
const CONTACT_TIMEOUT_MS = 15_000

function validateContact(f: ContactForm): ContactErrors {
  const errors: ContactErrors = {}
  if (!f.name.trim()) errors.name = 'Please tell me your name.'
  const c = f.contact.trim()
  const validContact = c.includes('@')
    ? /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c)
    : /^\+?[\d\s().-]+$/.test(c) && /^\d{7,15}$/.test(c.replace(/\D/g, ''))
  if (!validContact) errors.contact = 'Enter a valid email address or phone number.'
  const m = f.message.trim()
  if (!m) errors.message = 'Please write a short message.'
  else if (m.length < 10) errors.message = 'Add a little more detail (at least 10 characters).'
  return errors
}

function Contact({ onBack }: { onBack: () => void }) {
  const [form, setForm] = useState<ContactForm>(EMPTY_CONTACT_FORM)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [tried, setTried] = useState(false)
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState('')
  const request = useRef<AbortController | null>(null)
  const successHeading = useRef<HTMLHeadingElement>(null)
  const focusName = useRef(false)
  const refs = {
    name: useRef<HTMLInputElement>(null),
    contact: useRef<HTMLInputElement>(null),
    message: useRef<HTMLTextAreaElement>(null),
  }
  const nameInput = refs.name
  useEffect(() => () => {
    request.current?.abort()
    request.current = null
  }, [])
  useEffect(() => {
    if (sent) successHeading.current?.focus()
    else if (focusName.current) {
      focusName.current = false
      nameInput.current?.focus()
    }
  }, [sent, nameInput])

  // max-sm:text-base keeps inputs at 16px so iOS doesn't zoom the page on focus.
  const field = (key: keyof ContactForm) =>
    `w-full rounded-lg border bg-white/[0.02] px-4 py-3 text-sm text-white outline-none transition-colors max-sm:py-3.5 max-sm:text-base ${
      errors[key] ? 'border-red-400/50 focus:border-red-400/80' : 'border-white/[0.08] focus:border-white/30'
    }`
  const a11y = (key: keyof ContactForm) => ({
    id: `cf-${key}`,
    required: true,
    readOnly: sending,
    'aria-invalid': Boolean(errors[key]),
    'aria-describedby': errors[key] ? `cf-${key}-error` : undefined,
  })
  const update = (key: keyof ContactForm, value: string) => {
    const next = { ...form, [key]: value }
    setForm(next)
    // After the first attempt, re-check while typing so errors clear as soon as they're fixed.
    if (tried) setErrors(validateContact(next))
  }
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (request.current) return
    setSendError('')
    const found = validateContact(form)
    setTried(true)
    setErrors(found)
    const first = FIELDS.find((k) => found[k])
    if (first) {
      refs[first].current?.focus()
      return
    }
    const fallback = 'Couldn’t send your message. Please try again or email me directly.'
    if (new FormData(e.currentTarget).has('botcheck')) {
      setSendError(fallback)
      return
    }
    const controller = new AbortController()
    request.current = controller
    setSending(true)
    const timeout = window.setTimeout(() => controller.abort(), CONTACT_TIMEOUT_MS)
    const contact = form.contact.trim()
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: '63867dc8-0d1b-4bf5-ad21-864fd1f43b83',
          subject: 'New Message from Shiva Teja Portfolio',
          name: form.name.trim(),
          ...(contact.includes('@') ? { email: contact } : { phone: contact }),
          message: form.message.trim(),
        }),
        signal: controller.signal,
      })
      const data = response.ok ? await response.json() : null
      if (request.current !== controller) return
      if (controller.signal.aborted || data?.success !== true) throw new Error('Submission not confirmed')
      setForm(EMPTY_CONTACT_FORM)
      setErrors({})
      setTried(false)
      setSent(true)
    } catch {
      if (request.current !== controller) return
      setSendError(controller.signal.aborted
        ? 'The request timed out. Delivery wasn’t confirmed. You can try again or email me directly.'
        : fallback)
    } finally {
      window.clearTimeout(timeout)
      if (request.current === controller) {
        request.current = null
        setSending(false)
      }
    }
  }
  const errorText = (key: keyof ContactForm) =>
    errors[key] && (
      <p id={`cf-${key}-error`} className="mt-1.5 text-xs text-red-400">
        {errors[key]}
      </p>
    )
  const label = 'mb-2 block text-xs font-medium text-neutral-300'
  const errorCount = FIELDS.filter((k) => errors[k]).length

  return (
    <main className="mx-auto max-w-2xl px-6 pt-32 pb-24 max-sm:px-5 max-sm:pt-20 max-sm:pb-16">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-500 transition-colors hover:text-white max-sm:-ml-2 max-sm:h-11 max-sm:px-2 max-sm:active:text-white"
      >
        <Arrow className="rotate-180" /> Back
      </button>
      <h1 className="mt-8 text-4xl font-medium tracking-tight text-white md:text-5xl max-sm:mt-4 max-sm:text-[clamp(2.25rem,10vw,2.75rem)]">Let's talk</h1>
      <p className="mt-3 max-sm:text-[15px] max-sm:leading-relaxed">Tell me about your project, idea or role. I usually reply within a day or two.</p>
      {sent ? (
        <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-6 max-sm:mt-8 max-sm:p-5">
          <div className="flex items-center gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-emerald-400/15 text-emerald-400 motion-safe:transition-[scale,opacity] motion-safe:duration-300 motion-safe:ease-out motion-safe:starting:scale-75 motion-safe:starting:opacity-0">
              <Check className="size-4" />
            </span>
            <h2 ref={successHeading} tabIndex={-1} aria-describedby="cf-success-description" className="scroll-mt-20 rounded-sm text-xl font-medium tracking-tight text-white focus-visible:outline-2 focus-visible:outline-offset-4">
              Message sent successfully.
            </h2>
          </div>
          <p id="cf-success-description" className="mt-4 text-sm leading-relaxed">
            Thanks for reaching out. I'll get back to you soon.
          </p>
          <div className="mt-7 flex flex-wrap gap-2 max-sm:flex-col max-sm:gap-2.5 [&_button]:min-h-11 [&_button]:focus-visible:outline-2 [&_button]:focus-visible:outline-offset-4">
            <Button mobile="full" onClick={() => {
              focusName.current = true
              setSent(false)
            }}>
              Send another message
            </Button>
            <Button primary mobile="full" onClick={onBack}>
              Back to portfolio
            </Button>
          </div>
        </div>
      ) : (
      <form onSubmit={submit} noValidate className="mt-10 grid gap-4 sm:grid-cols-2 max-sm:mt-8">
        <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />
        <div>
          <label htmlFor="cf-name" className={label}>
            Name
          </label>
          <input
            ref={refs.name}
            {...a11y('name')}
            autoComplete="name"
            className={field('name')}
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
          />
          {errorText('name')}
        </div>
        <div>
          <label htmlFor="cf-contact" className={label}>
            Email or phone
          </label>
          <input
            ref={refs.contact}
            {...a11y('contact')}
            autoComplete="email"
            className={field('contact')}
            value={form.contact}
            onChange={(e) => update('contact', e.target.value)}
          />
          {errorText('contact')}
        </div>
        <div className="sm:col-span-2">
          <div role="alert">
            {sendError && (
              <div className="mb-4 rounded-lg border border-red-400/25 bg-red-400/[0.06] px-3.5 py-2.5 text-sm text-red-400">
                <p>{sendError}</p>
                <a href={`mailto:${EMAIL}`} className="inline-flex min-h-11 items-center break-all rounded-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2">
                  {EMAIL}
                </a>
              </div>
            )}
          </div>
          <label htmlFor="cf-message" className={label}>
            Message
          </label>
          <textarea
            ref={refs.message}
            {...a11y('message')}
            rows={6}
            className={`${field('message')} resize-none`}
            value={form.message}
            onChange={(e) => update('message', e.target.value)}
          />
          {errorText('message')}
        </div>
        <div className="sm:col-span-2">
          {errorCount > 0 && (
            <p role="alert" className="mb-4 flex items-center gap-2 rounded-lg border border-red-400/25 bg-red-400/[0.06] px-3.5 py-2.5 text-xs text-red-400">
              <span aria-hidden className="grid size-4 shrink-0 place-items-center rounded-full border border-current text-[10px] leading-none">
                !
              </span>
              {errorCount === 1 ? 'Please fix the highlighted field and try again.' : 'Please fix the highlighted fields and try again.'}
            </p>
          )}
          <span data-magnetic className="inline-block max-sm:block">
            <button
              type="submit"
              disabled={sending}
              className="gloss inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-sm text-black transition-colors enabled:hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:cursor-wait max-sm:h-12 max-sm:w-full max-sm:justify-center max-sm:enabled:active:bg-neutral-200"
            >
              {sending ? (
                <>
                  Sending...
                  <span aria-hidden className="size-3.5 rounded-full border-2 border-current/25 border-t-current motion-safe:animate-spin" />
                </>
              ) : <>Send message <Arrow /></>}
            </button>
          </span>
          <span role="status" className="sr-only">{sending ? 'Sending message.' : ''}</span>
        </div>
      </form>
      )}
      <div className="mt-16 border-t border-white/[0.06] pt-8 max-sm:mt-12 max-sm:pt-6">
        <p className="text-xs text-neutral-600">Prefer email?</p>
        <EmailLine className="mt-3" />
        <p className="mt-8 text-xs text-neutral-600">Or find me on</p>
        <SocialLinks className="mt-4" />
      </div>
    </main>
  )
}

function NotFound({ onTalk }: { onTalk: () => void }) {
  const raw = window.location.pathname + window.location.hash
  let requested = raw
  try {
    requested = decodeURI(raw)
  } catch {
    // Malformed escape sequences: show the path as-is.
  }
  return (
    <main className="mx-auto flex min-h-[80vh] max-w-5xl flex-col justify-center px-6 pt-28 pb-20 max-sm:min-h-[75svh] max-sm:px-5 max-sm:pt-24 max-sm:pb-14">
      <p className="flex min-w-0 items-center gap-2 font-mono text-xs text-neutral-500">
        <span className="uppercase tracking-[0.2em]">Error 404</span>
        <span aria-hidden className="h-px w-6 bg-white/15" />
        <span className="truncate text-neutral-400">{requested}</span>
      </p>
      <h1 className="mt-6 max-w-3xl text-5xl font-medium leading-[1.02] tracking-tight text-white md:text-7xl max-sm:mt-5 max-sm:text-[clamp(2.5rem,12vw,3.25rem)]">
        This page
        <br />
        <span className="text-neutral-500">wandered off.</span>
      </h1>
      <p className="mt-5 max-w-md leading-relaxed max-sm:text-[15px]">
        The link may be broken or the page may have moved. Everything else is right where you left it.
      </p>
      <div className="mt-10 flex flex-wrap gap-3 max-sm:mt-8 max-sm:flex-nowrap max-sm:gap-2.5">
        <Button primary mobile="full" href={BASE_PATH}>
          Back to home <Arrow />
        </Button>
        <Button mobile="full" onClick={onTalk}>
          Get In Touch
        </Button>
      </div>
    </main>
  )
}

/* ---------- App ---------- */

// A refresh should always start at the hero, not wherever the browser last left off.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

export default function App() {
  usePointerEffects()
  const [view, setView] = useState<View>(getView)
  const [active, setActive] = useState('home')
  // While a nav click is smooth-scrolling, freeze the indicator on the clicked item.
  const navLock = useRef(false)
  const idle = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    if (getView() !== 'home') return
    // Links like /#projects (used from the 404 page) land on that section; otherwise start at the top.
    const target = window.location.hash.length > 1 ? document.getElementById(window.location.hash.slice(1)) : null
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [])

  // Per-view document title; the not-found view is also kept out of search results.
  useEffect(() => {
    document.title = TITLES[view]
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"][data-view]')
    if (view !== 'notfound') return robots?.remove()
    if (!robots) {
      robots = Object.assign(document.createElement('meta'), { name: 'robots', content: 'noindex' })
      robots.dataset.view = 'notfound'
      document.head.append(robots)
    }
  }, [view])

  useEffect(() => {
    const onHash = () => {
      setView(getView())
      window.scrollTo({ top: 0 })
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    if (view !== 'home') return
    let raf = 0
    // Active = the last nav section whose top has passed 35% of the viewport; the page bottom always means Contact.
    const compute = () => {
      raf = 0
      if (navLock.current) return
      const line = window.innerHeight * 0.35
      let id = NAV[0].id
      for (const n of NAV) {
        const el = document.getElementById(n.id)
        if (el && el.getBoundingClientRect().top <= line) id = n.id
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) id = NAV[NAV.length - 1].id
      setActive(id)
    }
    const onScroll = () => {
      if (navLock.current) {
        clearTimeout(idle.current)
        idle.current = setTimeout(() => {
          navLock.current = false
          compute()
        }, 150)
        return
      }
      if (!raf) raf = requestAnimationFrame(compute)
    }
    compute()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [view])

  const onNav = (id: string) => {
    // From the 404 page, sections live on the home page: load it and jump to the section.
    if (view === 'notfound') {
      window.location.assign(id === 'home' ? BASE_PATH : `${BASE_PATH}#${id}`)
      return
    }
    navLock.current = true
    // Released once scrolling settles; this fallback covers clicks that don't scroll at all.
    clearTimeout(idle.current)
    idle.current = setTimeout(() => (navLock.current = false), 300)
    setActive(id)
    if (view === 'contact') {
      window.location.hash = ''
      setTimeout(() => document.getElementById(id)?.scrollIntoView(), 50)
    } else document.getElementById(id)?.scrollIntoView()
  }
  const onTalk = () => {
    if (view === 'notfound') window.location.assign(`${BASE_PATH}#/contact`)
    else window.location.hash = '/contact'
  }

  return (
    <>
      <Navbar active={view === 'home' ? active : ''} onNav={onNav} onTalk={onTalk} />
      {view === 'contact' ? (
        <Contact onBack={() => (window.location.hash = '')} />
      ) : view === 'notfound' ? (
        <NotFound onTalk={onTalk} />
      ) : (
        <main>
          <Intro onTalk={onTalk} onWork={() => onNav('projects')} />
          <Skills />
          <Projects />
          <GitHubGraph />
          <About />
          <StillHere onTalk={onTalk} />
        </main>
      )}
      <Footer />
    </>
  )
}
