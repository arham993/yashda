import { SlidersHorizontal, Search, X } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { img, Swatch } from '../components/Art'
import { CtaBand, PageHero, ProductCard, useTitle } from '../components/ui'
import { ENQUIRY, useEnquiry, type EnquiryType } from '../components/Enquiry'
import { INDUSTRIES } from '../data/industries'
import { byslug, CATEGORIES, PRODUCTS, type Product } from '../data/products'
import { NotFound } from '../App'

const SCIENCE: Record<string, [string, string][]> = {
  'expandable-microspheres': [['microsphere-expansion', 'Microsphere expansion']],
  'azodicarbonamide': [['cellular-foam', 'Cellular foam structure']],
  'obsh-foaming-agent': [['cellular-foam', 'Cellular foam structure']],
  'crest-o-lite': [['cellular-foam', 'Cellular foam structure']],
  'silicone-microspheres': [['functional-particles', 'Functional particles']],
  'lumidisp-20': [['light-diffusion', 'Light diffusion'], ['hydrophobic-surface', 'Hydrophobic surface'], ['functional-particles', 'Functional particles']],
}

const uniq = (a: string[]) => [...new Set(a)].sort()
const GROUPS: { key: string; title: string; options: [string, string][]; get: (p: Product) => string[] }[] = [
  { key: 'category', title: 'Product Category', options: CATEGORIES.map((c) => [c, c]), get: (p) => [p.category] },
  { key: 'industry', title: 'Industry', options: INDUSTRIES.map((i) => [i.slug, i.name]), get: (p) => p.industries },
  { key: 'application', title: 'Application', options: uniq(PRODUCTS.flatMap((p) => p.applications)).map((a) => [a, a]), get: (p) => p.applications },
  { key: 'type', title: 'Product Type', options: uniq(PRODUCTS.map((p) => p.type)).map((a) => [a, a]), get: (p) => [p.type] },
]

export function Catalogue() {
  useTitle('Products')
  const [params, setParams] = useSearchParams()
  const [drawer, setDrawer] = useState(false)
  const q = params.get('q') ?? '', sort = params.get('sort') ?? 'az'
  const set = (k: string, v: string) => { const n = new URLSearchParams(params); v ? n.set(k, v) : n.delete(k); setParams(n, { replace: true, preventScrollReset: true }) }
  const toggle = (k: string, v: string) => { const n = new URLSearchParams(params); const cur = n.getAll(k); n.delete(k); (cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]).forEach((x) => n.append(k, x)); setParams(n, { replace: true }) }
  const active = GROUPS.flatMap((g) => params.getAll(g.key).map((v) => ({ k: g.key, v, label: g.options.find((o) => o[0] === v)?.[1] ?? v })))
  const list = PRODUCTS.filter((p) => `${p.name} ${p.category} ${p.description} ${p.applications.join(' ')}`.toLowerCase().includes(q.toLowerCase().trim()) &&
    GROUPS.every((g) => { const sel = params.getAll(g.key); return !sel.length || g.get(p).some((v) => sel.includes(v)) }))
    .sort((a, b) => sort === 'za' ? b.name.localeCompare(a.name) : sort === 'featured' ? Number(!!b.featured) - Number(!!a.featured) || a.name.localeCompare(b.name) : a.name.localeCompare(b.name))
  const filters = GROUPS.map((g) => (
    <details key={g.key} open={g.key === 'category' || g.key === 'industry' || params.has(g.key)} className="border-b border-line py-3">
      <summary className="cursor-pointer text-sm font-bold text-navy">{g.title}</summary>
      <div className="mt-3 max-h-64 space-y-2 overflow-y-auto">{g.options.map(([v, l]) => <label key={v} className="flex gap-2.5 py-1.5 text-sm text-muted lg:py-0"><input type="checkbox" className="mt-0.5 accent-teal" checked={params.getAll(g.key).includes(v)} onChange={() => toggle(g.key, v)} />{l}</label>)}</div>
    </details>
  ))
  return (
    <>
      <PageHero eyebrow="Product catalogue" title="Explore Our Chemical Portfolio." art="chemical-samples" />
      <section className="py-12 lg:py-16"><div className="wrap lg:grid lg:grid-cols-[260px_1fr] lg:gap-10">
        <aside className="hidden lg:block" aria-label="Filters"><p className="eyebrow mb-2">Filters</p>{filters}</aside>
        <div>
          <div className="flex gap-2">
            <label className="relative flex-1"><span className="sr-only">Search products</span><Search size={16} className="absolute left-3 top-3.5 text-muted" /><input value={q} onChange={(e) => set('q', e.target.value)} placeholder="Search by product, category or application" className="field !pl-10" /></label>
            <button onClick={() => setDrawer(true)} className="btn-outline !px-4 !py-0 lg:hidden"><SlidersHorizontal size={16} />Filters{active.length ? ` (${active.length})` : ''}</button>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-sm text-muted" aria-live="polite">{list.length} of {PRODUCTS.length} products</p>
            <label className="text-sm text-muted">Sort <select value={sort} onChange={(e) => set('sort', e.target.value)} className="ml-2 border border-line bg-white p-2 text-base text-ink sm:text-sm"><option value="az">Alphabetical A–Z</option><option value="za">Alphabetical Z–A</option><option value="featured">Featured Products</option></select></label>
          </div>
          {!!active.length && <div className="mt-3 flex flex-wrap gap-2">{active.map((a) => <button key={a.k + a.v} onClick={() => toggle(a.k, a.v)} className="flex items-center gap-1.5 bg-navy px-3 py-1.5 text-xs text-white" aria-label={`Remove filter ${a.label}`}>{a.label}<X size={12} /></button>)}<button onClick={() => setParams({}, { replace: true })} className="text-xs font-semibold text-teal underline">Clear all</button></div>}
          <div className="mt-6 card-grid xl:grid-cols-3">{list.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
          {!list.length && <div className="mt-6 bg-off p-8 text-sm">No products match these filters. <button onClick={() => setParams({}, { replace: true })} className="font-semibold text-teal underline">Clear filters</button></div>}
        </div>
      </div></section>
      {drawer && <div className="fixed inset-0 z-[55] flex flex-col justify-end bg-deep/60 lg:hidden" onClick={() => setDrawer(false)}><div role="dialog" aria-label="Filters" onClick={(e) => e.stopPropagation()} className="flex max-h-[85vh] flex-col bg-white"><div className="flex justify-between border-b border-line p-5"><h2 className="font-bold text-navy">Filters</h2><button className="-m-2 p-2" aria-label="Close filters" onClick={() => setDrawer(false)}><X /></button></div><div className="overflow-y-auto px-5">{filters}</div><button className="btn-primary m-4" onClick={() => setDrawer(false)}>Show {list.length} products</button></div></div>}
      <CtaBand />
    </>
  )
}

export function ProductPage() {
  const p = byslug(useParams().slug)
  const open = useEnquiry()
  useTitle(p?.name)
  if (!p) return <NotFound />
  const related = PRODUCTS.filter((x) => x.slug !== p.slug && x.category === p.category).slice(0, 4)
  return (
    <>
      <section className="pb-16 pt-28 lg:pt-36"><div className="wrap">
        <nav aria-label="Breadcrumb" className="mb-8 text-xs text-muted"><Link to="/">Home</Link> / <Link to="/products">Products</Link> / <span className="text-navy">{p.name}</span></nav>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div><div className="mx-auto aspect-square w-full max-w-[560px] border border-line"><Swatch seed={p.slug} /></div><p className="mt-2 font-mono text-[11px] text-muted">Illustrative image, not a product photograph.</p></div>
          <div>
            <p className="eyebrow">{p.category}</p><h1 className="mt-3 text-4xl font-extrabold text-navy sm:text-5xl">{p.name}</h1><p className="lead mt-5">{p.description}</p>
            {p.note && <p className="mt-5 border-l-4 border-teal bg-off p-4 text-sm">{p.note}</p>}
            <dl className="mt-7 divide-y divide-line border-y border-line text-sm">
              <div className="grid grid-cols-[100px_1fr] gap-2 sm:grid-cols-[130px_1fr] py-3"><dt className="font-mono text-muted">Type</dt><dd>{p.type}</dd></div>
              <div className="grid grid-cols-[100px_1fr] gap-2 sm:grid-cols-[130px_1fr] py-3"><dt className="font-mono text-muted">Applications</dt><dd>{p.applications.join(', ')}</dd></div>
              <div className="grid grid-cols-[100px_1fr] gap-2 sm:grid-cols-[130px_1fr] py-3"><dt className="font-mono text-muted">Industries</dt><dd>{p.industries.map((s, i) => <span key={s}>{i > 0 && ', '}<Link className="text-teal underline" to={`/industries/${s}`}>{INDUSTRIES.find((x) => x.slug === s)!.name}</Link></span>)}</dd></div>
              <div className="grid grid-cols-[100px_1fr] gap-2 sm:grid-cols-[130px_1fr] py-3"><dt className="font-mono text-muted">Specifications</dt><dd>Available on request through the Technical Data Sheet.</dd></div>
            </dl>
            <div className="mt-7 grid gap-3 sm:flex sm:flex-wrap">{(['quote', 'sample', 'tds', 'sds'] as EnquiryType[]).map((t, i) => <button key={t} onClick={() => open(t, p.name)} className={i ? 'btn-outline' : 'btn-primary'}>{ENQUIRY[t]}</button>)}</div>
          </div>
        </div>
      </div></section>
      {SCIENCE[p.slug] && <section className="pb-16"><div className="wrap grid gap-4 md:grid-cols-3">{SCIENCE[p.slug].map(([f, t]) => <figure key={f}><img src={img(`sci-${f}`)} alt="" loading="lazy" className="w-full" /><figcaption className="mt-2 font-mono text-[11px] text-muted">{t} (illustrative)</figcaption></figure>)}</div></section>}
      {!!related.length && <section className="bg-off py-16"><div className="wrap"><h2 className="text-2xl font-extrabold text-navy">Related products</h2><div className="mt-8 card-grid lg:grid-cols-4">{related.map((x) => <ProductCard key={x.slug} product={x} />)}</div></div></section>}
      <CtaBand />
    </>
  )
}
