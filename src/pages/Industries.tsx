import { useParams, Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { CtaBand, IndustryCard, PageHero, ProductCard, Reveal, useTitle } from '../components/ui'
import Art from '../components/Art'
import { useEnquiry } from '../components/Enquiry'
import { INDUSTRIES } from '../data/industries'
import { PRODUCTS } from '../data/products'
import { NotFound } from '../App'

export function Industries() {
  useTitle('Industries')
  return (
    <>
      <PageHero eyebrow="Industries" title="Chemical Solutions Across Industries." art="molecular" />
      <section className="py-16 lg:py-24"><div className="wrap space-y-16">{INDUSTRIES.map((x, i) => (
        <Reveal key={x.slug} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <IndustryCard industry={x} className={`w-full lg:aspect-[4/3] ${i % 2 ? 'lg:order-2' : ''}`} />
          <div><p className="eyebrow">0{i + 1}</p><h2 className="mt-3 text-2xl font-extrabold text-navy sm:text-3xl">{x.title}</h2><p className="lead mt-4">{x.intro}</p><Link to={`/industries/${x.slug}`} className="btn-outline mt-6">View {x.name}</Link></div>
        </Reveal>))}</div></section>
      <CtaBand />
    </>
  )
}

export function IndustryPage() {
  const x = INDUSTRIES.find((i) => i.slug === useParams().slug)
  const open = useEnquiry()
  useTitle(x?.name)
  if (!x) return <NotFound />
  const products = PRODUCTS.filter((p) => p.industries.includes(x.slug))
  return (
    <>
      <PageHero eyebrow={x.name} title={x.title} art="molecular" crumbs={[['Home', '/'], ['Industries', '/industries'], [x.name]]}>
        <button className="btn-light" onClick={() => open('quote')}>Request a Quote</button><button className="btn-ghost" onClick={() => open('application')}>Discuss Your Application</button>
      </PageHero>
      <section className="py-12 sm:py-20"><div className="wrap grid items-center gap-10 lg:grid-cols-2"><div><h2 className="h2">Industry introduction</h2><p className="mt-6 text-xl leading-relaxed text-navy">{x.intro}</p></div><div className="aspect-[3/2] w-full"><Art kind={x.art} label={`Illustrative image for ${x.name}`} /></div></div></section>
      <section className="bg-off py-12 sm:py-20"><div className="wrap"><h2 className="h2">Manufacturing challenges</h2><div className="mt-10 grid gap-8 md:grid-cols-3">{x.challenges.map(([t, d]) => <Reveal key={t} className="border-t-2 border-teal pt-5"><h3 className="text-lg font-bold text-navy">{t}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{d}</p></Reveal>)}</div></div></section>
      <section className="py-12 sm:py-20"><div className="wrap">
        <h2 className="h2">Relevant chemical solutions</h2>
        <div className="mt-6 flex flex-wrap gap-2">{[...new Set(products.map((p) => p.category))].map((c) => <Link key={c} to={`/products?industry=${x.slug}&category=${encodeURIComponent(c)}`} className="border border-line px-4 py-2 text-sm font-semibold text-navy hover:border-teal">{c}</Link>)}</div>
        <h3 className="mt-12 text-2xl font-bold text-navy">Product catalogue</h3>
        <div className="mt-6 card-grid lg:grid-cols-4">{products.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
        {x.note && <p className="mt-8 border-l-4 border-teal bg-off p-5 text-sm leading-relaxed">{x.note}</p>}
      </div></section>
      <section className="bg-navy py-12 sm:py-20 text-white"><div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr]"><h2 className="text-3xl font-extrabold sm:text-5xl">Key applications</h2><ul className="grid gap-x-10 sm:grid-cols-2">{x.applications.map((a) => <li key={a} className="flex gap-3 border-b border-white/15 py-4"><Check className="shrink-0 text-cyan" size={20} />{a}</li>)}</ul></div></section>
      <section className="py-12 sm:py-20"><div className="wrap"><h2 className="h2">Related industries</h2><div className="mt-10 grid gap-3 md:grid-cols-3">{x.related.map((s) => <IndustryCard key={s} industry={INDUSTRIES.find((i) => i.slug === s)!} />)}</div></div></section>
      <CtaBand />
    </>
  )
}
