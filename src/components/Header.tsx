import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, Search, X, Footprints, PaintRoller, Layers, Cylinder, Cable, Shirt, Lightbulb } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { INDUSTRIES } from '../data/industries'
import { CATEGORIES, PRODUCTS } from '../data/products'
import { useEnquiry } from './Enquiry'
import mark from '../assets/logo/mark.png'
import word from '../assets/logo/word.png'
import wordWhite from '../assets/logo/word-white.png'

export const ICONS = [Footprints, PaintRoller, Layers, Cylinder, Cable, Shirt, Lightbulb]
const NAV: [string, string, ('ind' | 'prod')?][] = [['Home', '/'], ['About Us', '/about'], ['Industries', '/industries', 'ind'], ['Products', '/products', 'prod'], ['Speciality Brands', '/speciality-brands'], ['Technical Support', '/technical-support'], ['Contact Us', '/contact']]
export const catUrl = (c: string) => `/products?category=${encodeURIComponent(c)}`

export const Logo = ({ light }: { light?: boolean }) => (
  <Link to="/" className="flex shrink-0 items-center gap-2 py-1 sm:gap-2.5" aria-label="Yashda Chemicals home">
    <img src={mark} alt="" className={`h-8 w-auto sm:h-10 ${light ? 'brightness-0 invert' : ''}`} />
    <img src={light ? wordWhite : word} alt="Yashda Chemicals" className="h-6 w-auto sm:h-8" />
  </Link>
)

function SearchPanel({ close }: { close: () => void }) {
  const [q, setQ] = useState('')
  const m = (s: string) => s.toLowerCase().includes(q.trim().toLowerCase())
  const inds = q ? INDUSTRIES.filter((x) => m(x.name + x.applications.join(' '))) : INDUSTRIES
  const prods = q ? PRODUCTS.filter((x) => m(`${x.name} ${x.category} ${x.applications.join(' ')}`)) : []
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] overflow-y-auto bg-white" role="dialog" aria-label="Search">
      <div className="wrap py-6">
        <div className="flex items-center gap-4 border-b-2 border-navy pb-3">
          <Search className="text-teal" />
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products and industries" className="w-full min-w-0 text-xl outline-none sm:text-3xl" />
          <button onClick={close} aria-label="Close search" className="p-2"><X /></button>
        </div>
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          <div><p className="eyebrow">Products</p><ul className="mt-4 divide-y divide-line">{prods.map((p) => <li key={p.slug}><Link onClick={close} to={`/products/${p.slug}`} className="flex justify-between gap-4 py-3 hover:text-teal"><span className="font-semibold">{p.name}</span><span className="text-xs text-muted">{p.category}</span></Link></li>)}</ul>{!prods.length && <p className="mt-4 text-sm text-muted">{q ? 'No matching products. Try a chemical name or application.' : 'Start typing a chemical name or application.'}</p>}</div>
          <div><p className="eyebrow">Industries</p><ul className="mt-4 divide-y divide-line">{inds.map((x) => <li key={x.slug}><Link onClick={close} to={`/industries/${x.slug}`} className="block py-3 font-semibold hover:text-teal">{x.name}</Link></li>)}</ul></div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Header() {
  const { pathname, search: qs } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mega, setMega] = useState<'ind' | 'prod' | null>(null)
  const [drawer, setDrawer] = useState(false)
  const [expanded, setExpanded] = useState<string | null>(null)
  const [search, setSearch] = useState(false)
  const enquire = useEnquiry()
  useEffect(() => { const f = () => setScrolled(scrollY > 24); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  useEffect(() => { setMega(null); setDrawer(false); setSearch(false) }, [pathname, qs])
  useEffect(() => { const f = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMega(null); setDrawer(false); setSearch(false) } }; addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [])
  useEffect(() => { document.body.style.overflow = drawer || search ? 'hidden' : '' }, [drawer, search])
  const solid = scrolled || !!mega || pathname !== '/'
  const tone = solid ? 'text-navy' : 'text-white'

  return (
    <>
      <header onMouseLeave={() => setMega(null)} className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${solid ? 'border-line bg-white' : 'border-white/15 bg-transparent'}`}>
        <div className="wrap !max-w-[1440px] flex h-16 items-center justify-between gap-2 sm:h-20 sm:gap-4">
          <Logo light={!solid} />
          <nav className={`hidden items-center gap-5 text-[13px] font-semibold xl:flex ${tone}`} aria-label="Main">
            {NAV.map(([label, to, key]) => (
              <div key={to} className="flex h-20 items-center" onMouseEnter={() => setMega(key ?? null)}>
                <NavLink to={to} end={to === '/'} className={({ isActive }) => `whitespace-nowrap border-b-2 py-1 hover:text-cyan ${isActive ? 'border-cyan' : 'border-transparent'}`}>{label}</NavLink>
                {key && <button aria-label={`Show ${label} menu`} aria-expanded={mega === key} onClick={() => setMega(mega === key ? null : key)} className="ml-0.5"><ChevronDown size={14} /></button>}
              </div>
            ))}
          </nav>
          <div className={`flex items-center gap-0.5 sm:gap-2 ${tone}`}>
            <button onClick={() => setSearch(true)} aria-label="Search" className="p-2.5 hover:text-cyan"><Search size={20} /></button>
            <button onClick={() => enquire('quote')} aria-label="Request a Quote" className="btn-primary !px-3 !py-2.5 !text-xs sm:!px-5 sm:!text-sm"><span className="sm:hidden">Quote</span><span className="hidden sm:inline">Request a Quote</span></button>
            <button onClick={() => setDrawer(true)} aria-label="Open menu" className="p-2.5 xl:hidden"><Menu /></button>
          </div>
        </div>
        <AnimatePresence>
          {mega && (
            <motion.div key={mega} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute inset-x-0 top-full hidden max-h-[75vh] overflow-y-auto border-b border-line bg-white shadow-xl xl:block">
              {mega === 'ind' ? (
                <div className="wrap grid grid-cols-4 gap-2 py-8">
                  {INDUSTRIES.map((x, i) => { const I = ICONS[i]; return <Link key={x.slug} to={`/industries/${x.slug}`} className="group flex gap-3 p-4 hover:bg-off"><I className="shrink-0 text-teal" strokeWidth={1.4} /><span><span className="block text-sm font-bold text-navy group-hover:text-teal">{x.name}</span><span className="mt-1 block text-xs leading-relaxed text-muted">{x.short}</span></span></Link> })}
                  <Link to="/industries" className="flex items-end bg-navy p-4 text-sm font-semibold text-white">View all industries →</Link>
                </div>
              ) : (
                <div className="wrap grid grid-cols-5 gap-x-8 gap-y-8 py-8">
                  {CATEGORIES.map((c) => <div key={c}><Link to={catUrl(c)} className="block border-b border-line pb-2 text-sm font-bold text-navy hover:text-teal">{c}</Link><ul className="mt-2 space-y-1.5">{PRODUCTS.filter((p) => p.category === c).map((p) => <li key={p.slug}><Link to={`/products/${p.slug}`} className="text-xs text-muted hover:text-teal">{p.name}</Link></li>)}</ul></div>)}
                  <Link to="/products" className="flex items-end bg-navy p-4 text-sm font-semibold text-white">Explore all products →</Link>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <AnimatePresence>
        {drawer && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)} className="fixed inset-0 z-50 bg-deep/60" />
            <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween', duration: 0.3 }} className="fixed inset-y-0 right-0 z-[55] flex w-[min(380px,90vw)] flex-col overflow-y-auto bg-white p-6" aria-label="Mobile menu">
              <div className="flex items-center justify-between"><Logo /><button onClick={() => setDrawer(false)} aria-label="Close menu" className="p-3"><X /></button></div>
              <nav className="mt-6 divide-y divide-line">
                {NAV.map(([label, to, key]) => (
                  <div key={to}>
                    <div className="flex items-center justify-between"><Link to={to} onClick={() => setDrawer(false)} className="flex-1 py-4 font-head font-bold text-navy">{label}</Link>{key && <button aria-label={`Expand ${label}`} aria-expanded={expanded === key} onClick={() => setExpanded(expanded === key ? null : key)} className="p-3"><ChevronDown size={18} className={expanded === key ? 'rotate-180' : ''} /></button>}</div>
                    <AnimatePresence initial={false}>{key && expanded === key && <motion.ul initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">{(key === 'ind' ? INDUSTRIES.map((x) => [x.name, `/industries/${x.slug}`]) : CATEGORIES.map((c) => [c, catUrl(c)])).map(([n, u]) => <li key={u}><Link to={u} onClick={() => setDrawer(false)} className="block py-2.5 pl-4 text-sm text-muted">{n}</Link></li>)}</motion.ul>}</AnimatePresence>
                  </div>
                ))}
              </nav>
              <button onClick={() => { setDrawer(false); enquire('quote') }} className="btn-primary mt-6">Request a Quote</button>
            </motion.aside>
          </>
        )}
        {search && <SearchPanel close={() => setSearch(false)} />}
      </AnimatePresence>
    </>
  )
}
