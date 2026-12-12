import { motion } from 'framer-motion'
import { ArrowRight, ChevronRight } from 'lucide-react'
import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Art, { Swatch } from './Art'
import { useEnquiry } from './Enquiry'
import type { Product } from '../data/products'
import type { Industry } from '../data/industries'

export const Reveal = ({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, delay }}>{children}</motion.div>
)

export function useTitle(t?: string) {
  useEffect(() => { document.title = t ? `${t} | Yashda Chemicals` : 'Yashda Chemicals | Speciality Chemical Sourcing & Distribution' }, [t])
}

export const Arrow = () => <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1.5" />

export function PageHero({ eyebrow, title, text, art, crumbs, children }: { eyebrow: string; title: string; text?: string; art: string; crumbs?: [string, string?][]; children?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-deep pb-16 pt-32 text-white lg:pb-24 lg:pt-44">
      <div className="absolute inset-0 -z-10"><Art kind={art} /><div className="absolute inset-0 bg-gradient-to-r from-deep via-deep/90 to-deep/30" /></div>
      <div className="wrap">
        {crumbs && <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-white/70">{crumbs.map(([l, to], i) => <span key={l} className="flex items-center gap-1.5">{i > 0 && <ChevronRight size={12} />}{to ? <Link to={to} className="hover:text-cyan">{l}</Link> : l}</span>)}</nav>}
        <p className="eyebrow !text-cyan">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
        {text && <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">{text}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  )
}

export function ProductCard({ product: p, label }: { product: Product; label?: string }) {
  return (
    <Link to={`/products/${p.slug}`} className="group flex h-full flex-col border border-line bg-white transition-shadow hover:shadow-xl">
      <div className="aspect-[3/2] overflow-hidden"><div className="h-full transition-transform duration-500 group-hover:scale-105"><Swatch seed={p.slug} /></div></div>
      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{p.category}</p>
        <h3 className="mt-2 text-lg font-bold text-navy">{label ?? p.name}</h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>
        <span className="link mt-4">View Product <Arrow /></span>
      </div>
    </Link>
  )
}

export function IndustryCard({ industry: x, className = '' }: { industry: Industry; className?: string }) {
  return (
    <Link to={`/industries/${x.slug}`} className={`group relative flex min-h-[320px] flex-col justify-end overflow-hidden text-white ${className}`}>
      <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"><Art kind={x.art} /></div>
      <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/70 to-transparent" />
      <div className="relative p-6 lg:p-8">
        <h3 className="text-2xl font-bold">{x.name}</h3>
        <p className="mt-2 max-w-md text-sm text-white/80">{x.short}</p>
        <span className="link mt-4 !text-cyan">Explore Industry <Arrow /></span>
      </div>
    </Link>
  )
}

export function CtaBand() {
  const open = useEnquiry()
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white lg:py-28">
      <svg className="absolute inset-0 h-full w-full opacity-[0.13]" aria-hidden>
        <defs><pattern id="hex" width="84" height="144" patternUnits="userSpaceOnUse"><path d="M42 0l42 24v48L42 96 0 72V24zM42 96v48" fill="none" stroke="#20B8C5" /><circle cx="42" cy="0" r="3" fill="#20B8C5" /><circle cx="84" cy="72" r="3" fill="#20B8C5" /></pattern></defs>
        <rect width="100%" height="100%" fill="url(#hex)" />
      </svg>
      <Reveal className="wrap relative">
        <h2 className="max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">Let’s Find the Right Chemical Solution for Your Business.</h2>
        <p className="mt-5 max-w-2xl text-white/75">Connect with Yashda Chemicals to discuss your product requirements, technical applications and sourcing needs.</p>
        <div className="mt-8 flex flex-wrap gap-3"><button className="btn-light" onClick={() => open('quote')}>Request a Quote</button><Link to="/contact" className="btn-ghost">Contact Our Team</Link></div>
      </Reveal>
    </section>
  )
}
