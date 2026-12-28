import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { company, consultation, workHub } from './config'
import { solutions } from './data'

export function Logo({ compact = false }: { compact?: boolean }) {
  return <a className={`brand brand-logo-wrap ${compact ? 'brand--compact' : 'logo-wrapper'}`} href="/" aria-label={`${company.name} home`}>
    <img className={`brand-logo ${compact ? '' : 'site-logo'}`} src={compact ? '/images/logo/nanotechnology-logo-footer-network.png' : '/images/logo/nanotechnology-logo-header-tight.png'} alt="Nanotechnology IT Solutions logo" />
  </a>
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [solutionsOpen, setSolutionsOpen] = useState(false)
  const solutionsMenuRef = useRef<HTMLDivElement>(null)
  const [scrolled, setScrolled] = useState(() => window.scrollY > 24)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    const closeWhenClickingOutside = (event: PointerEvent) => {
      if (!solutionsMenuRef.current?.contains(event.target as Node)) {
        setSolutionsOpen(false)
      }
    }
    const closeWithEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSolutionsOpen(false)
    }

    document.addEventListener('pointerdown', closeWhenClickingOutside)
    document.addEventListener('keydown', closeWithEscape)
    return () => {
      document.removeEventListener('pointerdown', closeWhenClickingOutside)
      document.removeEventListener('keydown', closeWithEscape)
    }
  }, [])
  const contactPage = window.location.pathname === '/contact'
  return <header className={`site-header ${contactPage ? 'site-header--contact' : ''} ${scrolled ? 'site-header--scrolled' : ''}`}>
    <div className="topbar"><div className="container topbar__inner"><span>Complete technology solutions for organisations</span><div><a href={company.phoneHref}>{company.phone}</a><a href={`mailto:${company.email}`}>{company.email}</a></div></div></div>
    <div className="container nav-wrap">
      <Logo />
      <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="main-nav" onClick={() => { setOpen(!open); setSolutionsOpen(false) }}><span></span><span></span><span></span><b className="sr-only">Menu</b></button>
      <nav id="main-nav" className={open ? 'nav nav--open' : 'nav'} aria-label="Main navigation">
        <a href="/">Home</a>
        <div className="nav-drop" ref={solutionsMenuRef}>
          <a
            href="/solutions"
            aria-expanded={solutionsOpen}
            aria-controls="solutions-menu"
            onClick={(event) => {
              event.preventDefault()
              setSolutionsOpen(current => !current)
            }}
          >Solutions <span aria-hidden="true">⌄</span></a>
          <div id="solutions-menu" className="mega" style={{ display: solutionsOpen ? 'grid' : 'none' }}>
            {solutions.map(s => <a key={s.slug} href={`/solutions/${s.slug}`} onClick={() => setSolutionsOpen(false)}><i>{s.icon}</i><span>{s.title}<small>{s.short}</small></span></a>)}
          </div>
        </div>
        <a href="/industries">Industries</a><a href="/projects">Projects</a><a href="/about">About</a><a href="/support">Support</a><a href="/contact">Contact</a>
        <a className="button button--small nav-cta" href="/book">Book a Consultation</a>
      </nav>
    </div>
  </header>
}

export function Footer() {
  return <footer className="footer">
    <div className="container footer__grid">
      <div><Logo compact /><p>Reliable infrastructure, cloud, education technology, software and support for schools, universities, colleges, QCTO providers, skills-development institutions and organisations across {company.country}.</p><p className="tagline">{company.tagline}</p></div>
      <div><h3>Company</h3><a href="/about">About</a><a href="/industries">Industries</a><a href="/projects">Projects</a><a href="/contact">Contact</a><a href="/book">Book a Consultation</a><a href="/client-portal">Client Portal</a></div>
      <div><h3>Solutions</h3>{solutions.slice(0, 6).map(s => <a key={s.slug} href={`/solutions/${s.slug}`}>{s.title}</a>)}<a href="/solutions/websites-software">Point of Sale Systems</a></div>
      <div className="footer-contact"><h3>Contact</h3><address><b>Head Office:</b>{company.address}</address><span><b>Service Area:</b>{company.serviceArea}</span><a href={company.phoneHref}><b>Telephone:</b>{company.phone}</a><a href={company.whatsappUrl} target="_blank" rel="noreferrer"><b>WhatsApp:</b>{company.whatsapp}</a><a href={`mailto:${company.email}`}><b>Email:</b>{company.email}</a></div>
    </div>
    <div className="container footer__bottom"><span>© {new Date().getFullYear()} {company.name}. All rights reserved.</span><div><a href="/privacy">Privacy Policy</a><a href="/terms">Terms & Conditions</a></div></div>
  </footer>
}

export function ScrollToTop({ pathname }: { pathname: string }) {
  useEffect(() => {
    const scrollToDestination = () => {
      const hash = window.location.hash
      if (hash) {
        const target = document.getElementById(decodeURIComponent(hash.slice(1)))
        if (target) {
          target.scrollIntoView({ block: 'start', behavior: 'instant' as ScrollBehavior })
          return
        }
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
    }
    const frame = window.requestAnimationFrame(scrollToDestination)
    window.addEventListener('hashchange', scrollToDestination)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('hashchange', scrollToDestination)
    }
  }, [pathname])
  return null
}

export function Layout({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const effectsMedia = window.matchMedia('(min-width: 1151px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    const revealTargets = document.querySelectorAll('.section, .service-card, .showcase-card, .industry-grid a')
    const observer = !reduced && 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed')
          observer?.unobserve(entry.target)
        }
      })
    }, { threshold: .08, rootMargin: '0px 0px -35px' }) : null
    revealTargets.forEach(el => observer ? observer.observe(el) : el.classList.add('is-revealed'))

    const animatedSections = document.querySelectorAll('.hero-home, .education-premium, .creative-brand')
    const animationObserver = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
      entries.forEach(entry => entry.target.classList.toggle('is-in-view', entry.isIntersecting))
    }, { threshold: 0, rootMargin: '100px 0px' }) : null
    animatedSections.forEach(section => animationObserver ? animationObserver.observe(section) : section.classList.add('is-in-view'))

    let animationFrame = 0
    let latestPointerEvent: PointerEvent | null = null
    function pointerMove(event: PointerEvent) {
      if (!effectsMedia.matches) return
      latestPointerEvent = event
      if (animationFrame) return
      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = 0
        const pointerEvent = latestPointerEvent
        latestPointerEvent = null
        if (!pointerEvent || !(pointerEvent.target instanceof Element)) return

        const spotlightTarget = pointerEvent.target.closest<HTMLElement>('[data-spotlight], .service-card, .portfolio-piece')
        if (spotlightTarget) {
          const spotlightRect = spotlightTarget.getBoundingClientRect()
          spotlightTarget.style.setProperty('--mx', `${pointerEvent.clientX - spotlightRect.left}px`)
          spotlightTarget.style.setProperty('--my', `${pointerEvent.clientY - spotlightRect.top}px`)
          if (spotlightTarget.classList.contains('hero-home')) {
            spotlightTarget.style.setProperty('--px', `${(pointerEvent.clientX / window.innerWidth - .5) * 10}px`)
            spotlightTarget.style.setProperty('--py', `${(pointerEvent.clientY / window.innerHeight - .5) * 8}px`)
          }
        }

        const button = pointerEvent.target.closest<HTMLElement>('.button')
        if (button) {
          const buttonRect = button.getBoundingClientRect()
          const x = (pointerEvent.clientX - buttonRect.left - buttonRect.width / 2) * .08
          const y = (pointerEvent.clientY - buttonRect.top - buttonRect.height / 2) * .08
          button.style.setProperty('--mag-x', `${Math.max(-4, Math.min(4, x))}px`)
          button.style.setProperty('--mag-y', `${Math.max(-3, Math.min(3, y))}px`)
        }
      })
    }
    function magneticLeave(this: HTMLElement) {
      this.style.removeProperty('--mag-x')
      this.style.removeProperty('--mag-y')
    }
    const magneticButtons = document.querySelectorAll<HTMLElement>('.button')
    magneticButtons.forEach(button => button.addEventListener('pointerleave', magneticLeave))
    document.addEventListener('pointermove', pointerMove)
    return () => {
      observer?.disconnect()
      animationObserver?.disconnect()
      if (animationFrame) window.cancelAnimationFrame(animationFrame)
      latestPointerEvent = null
      document.removeEventListener('pointermove', pointerMove)
      magneticButtons.forEach(button => button.removeEventListener('pointerleave', magneticLeave))
    }
  }, [])
  return <><ScrollToTop pathname={window.location.pathname} /><a className="skip-link" href="#main">Skip to content</a><Header /><main id="main" className={window.location.pathname === '/contact' ? 'page-contact' : undefined}>{children}</main><Footer /><a className="support-fab" href="/support" aria-label="Get technical support"><span>?</span> Technical support</a></>
}

export function SectionHeading({ eyebrow, title, text, light = false }: { eyebrow: string; title: string; text?: string; light?: boolean }) {
  return <div className={`section-heading ${light ? 'section-heading--light' : ''}`}><span>{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>
}

export function PageHero({ eyebrow, title, text, actions }: { eyebrow: string; title: string; text: string; actions?: ReactNode }) {
  return <section className="page-hero"><div className="orb orb--one"></div><div className="orb orb--two"></div><div className="container page-hero__content"><nav className="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>{eyebrow}</span></nav><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{text}</p>{actions && <div className="button-row">{actions}</div>}</div></section>
}

export function CTA({ title = `Planning a technology project anywhere in ${company.country}?`, text = 'Let us assess your requirements and design a practical technology solution for your organisation.', discussionLabel = 'Discuss Your Project', discussionHref = '/contact?type=project' }: { title?: string; text?: string; discussionLabel?: string; discussionHref?: string }) {
  return <section className="cta" data-spotlight><div className="container cta__inner"><div><span>{company.serviceArea}</span><h2>{title}</h2><p>{text}</p></div><div className="button-row"><a className="button button--ghost-white" href={discussionHref}>{discussionLabel}</a><a className="button button--white" href="/book">Book a Consultation</a><a className="button button--ghost-white" href="/contact">Contact Our Team</a></div></div></section>
}

/**
 * Turn the form into what Work Hub's lead endpoint expects: name, email, phone, company, message
 * (see Work Hub worker/leads.ts). The extra answers (service, budget…) go into the message so nothing is lost.
 */
function toLead(data: FormData, kind: 'contact' | 'support') {
  const get = (k: string) => String(data.get(k) ?? '').trim()
  const extras = [
    [kind === 'support' ? 'Support type' : 'Service required', get('service')],
    ['Preferred contact', get('contactMethod')],
    ['Location', get('location')],
    ['Budget', get('budget')],
    ['Timeframe', get('timeframe')],
  ].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`)
  return {
    name: get('name'),
    email: get('email'),
    phone: get('phone'),
    company: get('organisation'),
    message: [`${kind === 'support' ? 'Support request' : 'Website enquiry'}`, ...extras, '', get('description')].join('\n'),
    website: get('website'), // spam trap: real people leave this empty
  }
}

/** Send one lead to Work Hub. Throws an error with a readable message if it didn't arrive. */
async function sendLead(lead: Record<string, string>) {
  const res = await fetch(`${workHub.leadsUrl}?key=${encodeURIComponent(workHub.formKey)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(lead),
  })
  const out = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string }
  if (!res.ok || !out.ok) throw new Error(out.error || NOT_SENT)
}

const NOT_SENT = 'Your message wasn’t sent.'

/** What the visitor sees when sending fails, always with another way to reach the team. */
function sendProblem(err: unknown) {
  // A TypeError here means the browser couldn't reach Work Hub at all (e.g. no internet).
  const reason = err instanceof Error && !(err instanceof TypeError) ? err.message : NOT_SENT
  return `${reason} You can also email ${company.email} or call ${company.phone}.`
}

export function LeadForm({ kind = 'contact' }: { kind?: 'contact' | 'support' }) {
  const [status, setStatus] = useState<'idle' | 'success'>('idle')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (sending) return
    const form = e.currentTarget
    if (!form.checkValidity()) { form.reportValidity(); return }
    setSending(true); setError(null)
    try {
      await sendLead(toLead(new FormData(form), kind))
      setStatus('success'); form.reset()
    } catch (err) {
      setError(sendProblem(err))
    } finally {
      setSending(false)
    }
  }
  if (status === 'success') return <div className="form-success" role="status"><span>✓</span><h3>Thank you, we’ve got your request</h3><p>Our team will be in touch soon.</p><button className="text-button" onClick={() => setStatus('idle')}>Send another request</button></div>
  return <form className="lead-form" onSubmit={submit}>
    <div className="honeypot" aria-hidden="true"><label>Leave blank<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    <div className="field-grid"><label>Full name *<input name="name" required autoComplete="name" /></label><label>Company or organisation<input name="organisation" autoComplete="organization" /></label></div>
    <div className="field-grid"><label>Email *<input name="email" type="email" required autoComplete="email" /></label><label>Phone number *<input name="phone" type="tel" required autoComplete="tel" /></label></div>
    <div className="field-grid"><label>{kind === 'support' ? 'Support type' : 'Service required'} *<select name="service" required defaultValue=""><option value="" disabled>Select an option</option>{kind === 'support' ? <><option>Remote support</option><option>Onsite support</option><option>Existing client support</option><option>Urgent assistance</option></> : <><option>Point of Sale Systems</option>{solutions.map(s => <option key={s.slug}>{s.title}</option>)}</>}</select></label><label>Preferred contact method<select name="contactMethod"><option>Email</option><option>Phone</option></select></label></div>
    {kind === 'contact' && <div className="field-grid"><label>Location<input name="location" autoComplete="address-level2" /></label><label>Budget range<select name="budget"><option>Not sure yet</option><option>Under R10,000</option><option>R10,000–R50,000</option><option>R50,000–R150,000</option><option>R150,000+</option></select></label></div>}
    <label>{kind === 'support' ? 'Describe the issue' : 'Project description'} *<textarea name="description" rows={5} required></textarea></label>
    {kind === 'contact' && <label>Required timeframe<select name="timeframe"><option>Exploring options</option><option>As soon as possible</option><option>Within one month</option><option>1–3 months</option><option>3+ months</option></select></label>}
    <label className="check"><input type="checkbox" required /> <span>I consent to {company.name} using these details to respond to my request. *</span></label>
    {error && <p className="form-note" role="alert" style={{ color: '#b42318', fontSize: '.8rem' }}>{error}</p>}
    <button className="button" type="submit" disabled={sending}>{sending ? 'Sending…' : kind === 'support' ? 'Submit Support Request' : 'Send Enquiry'}</button>
    <p className="form-note">Spam-protected. Your details go only to the {company.name} team.</p>
  </form>
}

const MEETING_TYPES = ['Online meeting (Microsoft Teams)', 'Phone call', 'On site at my organisation']
const TIME_SLOTS = ['Morning (08:00–12:00)', 'Afternoon (12:00–17:00)', 'Any time']

/** Tomorrow as "2026-12-29", in the visitor's own time zone. */
function tomorrow() {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  const two = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`
}

/** "2027-01-05" → "Tuesday, 5 January 2027" */
function readableDate(value: string) {
  return new Date(`${value}T12:00:00`).toLocaleDateString('en-ZA', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}

/** The office is open Monday to Friday, so ask for another day if a weekend is picked. */
function checkWeekday(input: HTMLInputElement) {
  const day = input.value ? new Date(`${input.value}T12:00:00`).getDay() : 1
  input.setCustomValidity(day === 0 || day === 6 ? 'Please choose a weekday, Monday to Friday.' : '')
}

/**
 * Consultation request. The visitor picks a day and part of the day, it lands in Work Hub as a lead,
 * and the team confirms the exact time. The booking details come first in the message because
 * the CRM card shows only the start of it.
 */
export function BookingForm() {
  const [bookedFor, setBookedFor] = useState<string | null>(null)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (sending) return
    const form = e.currentTarget
    const data = new FormData(form)
    const get = (k: string) => String(data.get(k) ?? '').trim()
    const when = `${readableDate(get('date'))}, ${get('time')}`

    setSending(true)
    setError(null)
    try {
      await sendLead({
        name: get('name'),
        email: get('email'),
        phone: get('phone'),
        company: get('organisation'),
        message: [
          `Consultation request: ${when}`,
          `How: ${get('meeting')}`,
          `Topic: ${get('service')}`,
          get('location') && `Location: ${get('location')}`,
          get('description') && `\n${get('description')}`,
        ].filter(Boolean).join('\n'),
        website: get('website'), // spam trap: real people leave this empty
      })
      setBookedFor(when)
    } catch (err) {
      setError(sendProblem(err))
    } finally {
      setSending(false)
    }
  }

  if (bookedFor) {
    return (
      <div className="form-success" role="status">
        <span>✓</span>
        <h3>Thank you, we’ve got your request</h3>
        <p>You asked for {bookedFor}. This isn’t confirmed yet: our team will contact you to agree the exact time.</p>
        <button className="text-button" onClick={() => setBookedFor(null)}>Book another consultation</button>
      </div>
    )
  }

  return (
    <form className="lead-form" onSubmit={submit}>
      <div className="honeypot" aria-hidden="true">
        <label>Leave blank<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className="field-grid">
        <label>Full name *<input name="name" required autoComplete="name" /></label>
        <label>Company or organisation<input name="organisation" autoComplete="organization" /></label>
      </div>
      <div className="field-grid">
        <label>Email *<input name="email" type="email" required autoComplete="email" /></label>
        <label>Phone number *<input name="phone" type="tel" required autoComplete="tel" /></label>
      </div>
      <div className="field-grid">
        <label>Preferred date *
          <input name="date" type="date" required min={tomorrow()} onChange={(e) => checkWeekday(e.currentTarget)} />
        </label>
        <label>Preferred time *
          <select name="time" required>{TIME_SLOTS.map((t) => <option key={t}>{t}</option>)}</select>
        </label>
      </div>
      <div className="field-grid">
        <label>How should we meet? *
          <select name="meeting" required>{MEETING_TYPES.map((m) => <option key={m}>{m}</option>)}</select>
        </label>
        <label>What is it about? *
          <select name="service" required defaultValue="">
            <option value="" disabled>Select an option</option>
            {solutions.map((s) => <option key={s.slug}>{s.title}</option>)}
            <option>Point of Sale Systems</option>
            <option>Something else</option>
          </select>
        </label>
      </div>
      <label>Town or suburb<input name="location" autoComplete="address-level2" /></label>
      <label>Anything we should know beforehand?<textarea name="description" rows={4}></textarea></label>
      <label className="check">
        <input type="checkbox" required /> <span>I consent to {company.name} using these details to respond to my request. *</span>
      </label>
      <label className="check">
        <input type="checkbox" required /> <span>I understand that a consultation costs {consultation.fee} for {consultation.length}. *</span>
      </label>
      {error && <p className="form-note" role="alert" style={{ color: '#b42318', fontSize: '.8rem' }}>{error}</p>}
      <button className="button" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Request Consultation'}</button>
      <p className="form-note">Your details go only to the {company.name} team.</p>
    </form>
  )
}
