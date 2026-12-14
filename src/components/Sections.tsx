import { Check, FlaskConical, Globe2, Target, ShieldCheck, Truck, Handshake, FileText, ShieldAlert, Package, MessagesSquare } from 'lucide-react'
import { Link } from 'react-router-dom'
import { img } from './Art'
import Particles from './Particles'
import { Arrow, Reveal } from './ui'
import { ENQUIRY, useEnquiry, type EnquiryType } from './Enquiry'

export function Spotlights() {
  return (
    <>
      <section className="bg-off">
        <div className="grid lg:grid-cols-2">
          <div className="flex min-h-[220px] items-center lg:min-h-[340px] bg-navy"><img src={img('brand-crest')} alt="Illustrative image of a footwear sole and polymer pellets" className="mx-auto aspect-square w-full max-w-[520px] object-cover" /></div>
          <Reveal className="px-5 py-16 sm:px-12 lg:py-24">
            <p className="font-head text-2xl font-extrabold tracking-wide text-teal">CREST-O-LITE</p>
            <p className="eyebrow mt-4">Speciality performance additive</p>
            <h2 className="h2 mt-3">Rethinking Lightweight Footwear.</h2>
            <p className="lead mt-5">CREST-O-LITE is a speciality performance additive for PVC footwear applications, designed to support lightweight sole development, controlled cellular structure and improved processing characteristics.</p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">{['Lightweight PVC sole development', 'Controlled cellular structure', 'Formulation consistency', 'Processing optimisation', 'Improved surface quality'].map((t) => <li key={t} className="flex gap-2 text-sm font-medium"><Check size={18} className="shrink-0 text-teal" />{t}</li>)}</ul>
            <Link to="/products/crest-o-lite" className="btn-primary group mt-9">Discover CREST-O-LITE <Arrow /></Link>
          </Reveal>
        </div>
      </section>
      <section className="relative overflow-hidden bg-deep text-white">
        <div className="absolute -right-40 top-0 h-[600px] w-[600px] rounded-full bg-cyan/15 blur-[120px]" />
        <Particles count={80} links={false} />
        <div className="wrap relative grid items-center gap-12 py-12 sm:py-20 lg:grid-cols-2 lg:py-28">
          <Reveal>
            <p className="font-head text-2xl font-extrabold tracking-wide text-sky">LUMIDISP 20</p>
            <p className="eyebrow mt-4 !text-sky">Advanced silicone microsphere technology</p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-5xl">Small Particles. New Possibilities.</h2>
            <p className="mt-5 leading-relaxed text-white/75">LUMIDISP 20 is a fine silicone microsphere powder with an average particle size of approximately 2 µm, suitable for evaluation in light diffusion, polymer modification, coatings and speciality functional applications.</p>
            <ul className="mt-7 divide-y divide-white/10 border-y border-white/10 font-mono text-sm">{['Fine spherical particle morphology', 'Hydrophobic characteristics', 'Lubricating properties', 'Functional surface modification', 'Potential light-diffusion applications'].map((t, i) => <li key={t} className="flex gap-4 py-3"><span className="text-sky">0{i + 1}</span>{t}</li>)}</ul>
            <Link to="/products/lumidisp-20" className="btn-light group mt-9">Discover LUMIDISP 20 <Arrow /></Link>
          </Reveal>
          <Reveal delay={0.15}><figure><img src={img('brand-lumidisp')} alt="Reference microscopy image of spherical microparticles" className="mx-auto aspect-square w-full max-w-[520px] object-cover border border-cyan/30 shadow-[0_0_80px_rgba(0,120,212,.35)]" /><figcaption className="mt-3 font-mono text-xs text-white/50">Reference image of spherical particles.</figcaption></figure></Reveal>
        </div>
      </section>
    </>
  )
}

export const WHY = [
  [FlaskConical, 'Industry Expertise', 'Knowledge of the materials and processes our customers work with.'],
  [Globe2, 'Global Sourcing', 'Selected products from domestic and international suppliers.'],
  [Target, 'Application-Oriented Solutions', 'Product selection that starts from your end use.'],
  [ShieldCheck, 'Quality-Focused Product Selection', 'Attention to consistency and reliable sources.'],
  [Truck, 'Reliable Distribution', 'Dependable supply to manufacturers across India.'],
  [Handshake, 'Long-Term Partnerships', 'Relationships built to support evolving requirements.'],
] as const

export function Why() {
  return (
    <section className="py-12 sm:py-20 lg:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-3">
        <Reveal><h2 className="h2">More Than Chemical Supply.</h2><p className="lead mt-5">We focus on building dependable relationships and delivering chemical solutions aligned with industrial requirements.</p></Reveal>
        <div className="grid border-l border-t border-line sm:grid-cols-2 lg:col-span-2">
          {WHY.map(([I, t, d], i) => <Reveal key={t} delay={(i % 2) * 0.1} className="border-b border-r border-line p-5 sm:p-7"><I size={30} strokeWidth={1.2} className="text-teal" /><h3 className="mt-5 text-lg font-bold text-navy">{t}</h3><p className="mt-2 text-sm text-muted">{d}</p></Reveal>)}
        </div>
      </div>
    </section>
  )
}

export function SupportOptions() {
  const open = useEnquiry()
  const opts: [EnquiryType, typeof FileText, string][] = [['tds', FileText, 'Product specifications and typical properties.'], ['sds', ShieldAlert, 'Handling, storage and safety information.'], ['sample', Package, 'Evaluate a material in your own process.'], ['application', MessagesSquare, 'Tell us what you are trying to achieve.']]
  return (
    <div className="grid grid-cols-2 gap-px border border-line bg-line lg:grid-cols-4">
      {opts.map(([t, I, d]) => <button key={t} onClick={() => open(t)} className="group bg-white p-4 text-left sm:p-7 transition-colors hover:bg-cyan"><I size={28} strokeWidth={1.3} className="text-teal group-hover:text-white" /><h3 className="mt-5 text-sm font-bold sm:mt-8 sm:text-lg text-navy group-hover:text-white">{ENQUIRY[t]}</h3><p className="mt-2 hidden text-sm text-muted group-hover:text-white sm:block">{d}</p><span className="link mt-4 sm:mt-6 group-hover:!text-white">Open form <Arrow /></span></button>)}
    </div>
  )
}
