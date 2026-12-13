import Art from '../components/Art'
import { Why } from '../components/Sections'
import { CtaBand, PageHero, Reveal, useTitle } from '../components/ui'

const STEPS = ['Understand Application Requirements', 'Identify Suitable Chemical Solutions', 'Source and Evaluate Products', 'Support Long-Term Supply']
const MISSION = ['Deliver quality products from reliable sources.', 'Build long-term relationships with customers and suppliers.', 'Introduce innovative speciality chemicals to emerging applications.', 'Support manufacturers in improving product performance and production efficiency.']

export default function About() {
  useTitle('About Us')
  return (
    <>
      <PageHero eyebrow="About us" title="Bringing Chemical Innovation Closer to Industry." art="laboratory" />
      <section className="py-12 sm:py-20 lg:py-28"><div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr]"><h2 className="h2">Company Overview</h2>
        <Reveal className="space-y-5 text-lg leading-relaxed text-muted">
          <p className="text-navy">Yashda Chemicals is an India-based speciality chemical distribution company focused on supplying innovative chemical raw materials and performance additives to a wide range of industries.</p>
          <p>We understand the importance of consistent quality, competitive sourcing and dependable supply chains in modern manufacturing.</p>
          <p>Our portfolio includes speciality additives, polymer modifiers, foaming agents, functional powders, pigments, processing aids and performance-enhancing chemicals.</p>
          <p>We continuously explore new technologies, products and sourcing opportunities to bring advanced chemical solutions to the Indian market.</p>
        </Reveal></div></section>
      <div className="wrap grid gap-3 pb-20 md:grid-cols-2">{[['chemical-samples', 'chemical powder samples'], ['quality-control', 'laboratory testing equipment']].map(([k, l]) => <div key={k} className="aspect-[2/1]"><Art kind={k} label={`Illustrative image of ${l}`} /></div>)}</div>
      <section className="bg-off py-12 sm:py-20"><div className="wrap grid gap-12 lg:grid-cols-2">
        <Reveal><p className="eyebrow">Vision</p><p className="mt-5 font-head text-2xl font-bold leading-snug text-navy sm:text-3xl">To become a trusted and recognised speciality chemical distribution partner in India by bringing innovative products and application-driven solutions to manufacturing industries.</p></Reveal>
        <Reveal><p className="eyebrow">Mission</p><ol className="mt-5 divide-y divide-line border-y border-line">{MISSION.map((m, i) => <li key={m} className="flex gap-5 py-4"><span className="font-mono text-teal">0{i + 1}</span>{m}</li>)}</ol></Reveal>
      </div></section>
      <section className="bg-navy py-12 sm:py-20 text-white"><div className="wrap"><h2 className="text-3xl font-extrabold sm:text-5xl">Core Values</h2>
        <ul className="mt-10 grid grid-cols-2 gap-px bg-white/15 lg:grid-cols-3">{['Integrity', 'Reliability', 'Innovation', 'Customer Focus', 'Quality', 'Collaboration'].map((v) => <li key={v} className="bg-navy py-8 pr-4 font-head text-xl font-bold sm:px-8">{v}</li>)}</ul></div></section>
      <section className="py-12 sm:py-20 lg:py-28"><div className="wrap"><h2 className="h2">Our Approach</h2>
        <ol className="mt-12 grid gap-8 md:grid-cols-4">{STEPS.map((s, i) => <li key={s}><Reveal delay={i * 0.1} className="border-t-2 border-teal pt-5"><span className="font-mono text-3xl text-teal">0{i + 1}</span><h3 className="mt-4 text-lg font-bold text-navy">{s}</h3></Reveal></li>)}</ol></div></section>
      <Why />
      <CtaBand />
    </>
  )
}
