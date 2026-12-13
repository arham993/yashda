import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import Art from '../components/Art'
import Particles from '../components/Particles'
import { Arrow, CtaBand, IndustryCard, ProductCard, Reveal, useTitle } from '../components/ui'
import { Spotlights, SupportOptions, Why } from '../components/Sections'
import { useEnquiry } from '../components/Enquiry'
import { INDUSTRIES } from '../data/industries'
import { byslug, SHOWCASE } from '../data/products'

const FILTERS: [string, RegExp?][] = [['All'], ['Foaming', /Microspheres|Foaming/], ['Polymer & Processing', /Modifiers|Processing|Plasticisers|Stabilizers|Lubricants/], ['Powders & Pigments', /Silica|Pigments/], ['Speciality', /Speciality/]]
const SPAN = ['lg:col-span-7 lg:min-h-[440px]', 'lg:col-span-5', 'lg:col-span-4', 'lg:col-span-4', 'lg:col-span-4', 'lg:col-span-5', 'lg:col-span-7']

export default function Home() {
  useTitle()
  const open = useEnquiry()
  const [q, setQ] = useState('')
  const [f, setF] = useState(0)
  const items = SHOWCASE.filter(([label, slug]) => (!FILTERS[f][1] || FILTERS[f][1]!.test(label)) && `${label} ${byslug(slug)!.name}`.toLowerCase().includes(q.toLowerCase()))
  const up = (d: number) => ({ initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: d } })
  return (
    <>
      <section className="relative flex min-h-[600px] items-center overflow-hidden bg-deep text-white md:h-[88vh]">
        <div className="absolute inset-y-0 right-0 w-full lg:w-[62%] lg:[mask-image:linear-gradient(to_right,transparent,black_35%)]"><Art kind="hero" className="!bg-transparent" /></div>
        <div className="absolute inset-0 bg-gradient-to-r from-deep via-deep/80 to-deep/10" />
        <Particles count={70} />
        <div className="wrap relative pb-14 pt-24 md:py-28">
          <motion.p {...up(0.1)} className="eyebrow !text-cyan">Speciality chemicals. Advanced solutions.</motion.p>
          <motion.h1 {...up(0.2)} className="mt-5 max-w-4xl text-[clamp(2.1rem,6vw,5rem)] font-extrabold leading-[1.04] tracking-tight">Chemistry That Drives Industrial Innovation.</motion.h1>
          <motion.p {...up(0.35)} className="mt-6 max-w-2xl leading-relaxed text-white/80 sm:text-lg">Yashda Chemicals delivers performance-driven speciality chemicals and industrial raw materials that help manufacturers improve product performance, optimise processing and unlock new possibilities.</motion.p>
          <motion.div {...up(0.5)} className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap"><Link to="/products" className="btn-light group">Explore Our Products <Arrow /></Link><Link to="/industries" className="btn-ghost">Discover Our Industries</Link></motion.div>
        </div>
        <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block" aria-hidden><div className="flex h-10 w-6 justify-center rounded-full border border-white/40 pt-2"><motion.span animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="h-2 w-1 rounded-full bg-cyan" /></div></div>
      </section>

      <section className="py-12 sm:py-20 lg:py-32">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div initial="hide" whileInView="show" viewport={{ once: true, amount: 0.3 }} className="aspect-[4/3] w-full lg:aspect-[4/5] lg:max-h-[620px]">
            <motion.div variants={{ hide: { clipPath: 'inset(0 100% 0 0)' }, show: { clipPath: 'inset(0 0% 0 0)' } }} transition={{ duration: 1 }} className="h-full"><Art kind="laboratory" label="Illustrative image of a laboratory technician holding a flask" /></motion.div>
          </motion.div>
          <Reveal><p className="eyebrow">About Yashda Chemicals</p><h2 className="h2 mt-4">Connecting Chemical Innovation with Industrial Applications.</h2>
            <p className="lead mt-6">Yashda Chemicals is an India-based speciality chemical distribution company focused on supplying innovative chemical raw materials and performance additives to a diverse range of manufacturing industries.</p>
            <p className="lead mt-4">Through application-oriented product selection, reliable sourcing and industry knowledge, we help manufacturers identify chemical solutions suited to their evolving production requirements.</p>
            <Link to="/about" className="btn-outline group mt-8">More About Us <Arrow /></Link></Reveal>
        </div>
      </section>

      <section className="bg-off py-12 sm:py-20 lg:py-28">
        <div className="wrap">
          <Reveal><h2 className="h2">Specialised Solutions. Diverse Industries.</h2><p className="lead mt-4">Discover our application-focused chemical portfolio developed around the requirements of modern manufacturing industries.</p></Reveal>
          <div className="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-12">{INDUSTRIES.map((x, i) => <IndustryCard key={x.slug} industry={x} className={`${SPAN[i]} ${i === 6 ? 'md:col-span-2' : ''}`} />)}</div>
        </div>
      </section>

      <section className="py-12 sm:py-20 lg:py-28">
        <div className="wrap">
          <h2 className="h2 max-w-3xl">Performance-Driven Chemical Solutions.</h2>
          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">{FILTERS.map(([n], i) => <button key={n} onClick={() => setF(i)} aria-pressed={f === i} className={`shrink-0 border px-4 py-2.5 text-sm font-semibold ${f === i ? 'border-navy bg-navy text-white' : 'border-line text-muted hover:border-navy'}`}>{n}</button>)}</div>
            <label className="relative block lg:w-72"><span className="sr-only">Search showcase</span><Search size={16} className="absolute left-3 top-3.5 text-muted" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products" className="field !pl-10" /></label>
          </div>
          <div className="mt-8 card-grid lg:grid-cols-4 xl:grid-cols-5">{items.map(([label, slug]) => <ProductCard key={slug} product={byslug(slug)!} label={label} />)}</div>
          {!items.length && <p className="mt-6 text-sm text-muted">No match here. <Link to={`/products?q=${encodeURIComponent(q)}`} className="text-teal underline">Search the full catalogue</Link>.</p>}
          <Link to="/products" className="btn-primary group mt-10">Explore All Products <Arrow /></Link>
        </div>
      </section>

      <Spotlights />
      <Why />

      <section className="grid bg-off lg:grid-cols-2">
        <Reveal className="order-2 px-5 py-16 sm:px-12 lg:order-1 lg:py-28">
          <h2 className="h2">Connecting Reliable Sources with Industrial Demand.</h2>
          <p className="lead mt-6">We work with domestic and international suppliers to bring selected speciality chemicals and performance additives to manufacturers across India.</p>
          <p className="lead mt-4">Our focus is on dependable sourcing, consistent product quality and long-term business relationships.</p>
          <button onClick={() => open('partner')} className="btn-primary group mt-8">Partner With Us <Arrow /></button>
        </Reveal>
        <div className="order-1 min-h-[320px] lg:order-2"><Art kind="warehouse" label="Illustrative image of a chemical warehouse aisle" /></div>
      </section>

      <section className="py-12 sm:py-20 lg:py-28"><div className="wrap"><h2 className="h2 mb-12 max-w-3xl">The Right Product Starts with the Right Application.</h2><SupportOptions /></div></section>
      <CtaBand />
    </>
  )
}
