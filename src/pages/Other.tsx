import { Spotlights, SupportOptions } from '../components/Sections'
import { CtaBand, PageHero, useTitle } from '../components/ui'
import { EMAIL, EnquiryForm } from '../components/Enquiry'

export function Brands() {
  useTitle('Speciality Brands')
  return <><PageHero eyebrow="Speciality brands" title="Speciality Products for Specific Challenges." text="CREST-O-LITE and LUMIDISP 20: two focused solutions for lightweight footwear and particle-based functional applications." art="sci-functional-particles" /><Spotlights /><CtaBand /></>
}

export function Support() {
  useTitle('Technical Support')
  return <><PageHero eyebrow="Technical support" title="The Right Product Starts with the Right Application." text="Request documentation or samples, or tell us about your process so we can help identify suitable materials." art="quality-control" /><section className="py-12 sm:py-20"><div className="wrap"><SupportOptions /><p className="mt-8 max-w-3xl text-sm text-muted">Product information on this website is for general guidance. Suitability for a specific application must be confirmed through your own evaluation and the relevant Technical and Safety Data Sheets.</p></div></section><CtaBand /></>
}

export function Contact() {
  useTitle('Contact Us')
  return (
    <>
      <PageHero eyebrow="Contact us" title="Talk to Us About Your Requirements." art="logistics" />
      <section className="py-12 sm:py-20"><div className="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div><h2 className="text-2xl font-extrabold text-navy">Yashda Chemicals</h2><dl className="mt-6 space-y-5 text-sm"><div><dt className="eyebrow">Location</dt><dd className="mt-1">New Delhi, India</dd></div><div><dt className="eyebrow">Email</dt><dd className="mt-1"><a href={`mailto:${EMAIL}`} className="underline">{EMAIL}</a></dd></div><div><dt className="eyebrow">Website</dt><dd className="mt-1">www.yashdachemicals.com</dd></div></dl></div>
        <div className="border border-line p-6 sm:p-9"><h2 className="mb-6 text-2xl font-extrabold text-navy">Send an Enquiry</h2><EnquiryForm type="general" /></div>
      </div></section>
    </>
  )
}

const LEGAL = {
  privacy: ['Privacy Policy', [['Information we collect', 'Details you submit through enquiry forms or email, such as your name, company, business email, phone number and message.'], ['How we use it', 'To respond to your enquiry, provide quotations, documents or samples, and manage the business relationship.'], ['Sharing', 'We do not sell your information. It may be processed by service providers that host this website or deliver form submissions, and by suppliers where needed to answer a product request.'], ['Your choices', `You may ask to access, correct or delete your information by writing to ${EMAIL}.`]]],
  terms: ['Terms & Conditions', [['Website content', 'Information is provided for general guidance and does not constitute a specification, warranty or offer to sell.'], ['Product suitability', 'Users are responsible for testing and confirming that a product is suitable and lawful for their intended use.'], ['Orders', 'Any supply is governed by the terms agreed in writing for that transaction.'], ['Contact', `Questions about these terms may be sent to ${EMAIL}.`]]],
} as const

export function Legal({ kind }: { kind: 'privacy' | 'terms' }) {
  const [title, sections] = LEGAL[kind]
  useTitle(title)
  return (
    <article className="wrap !max-w-3xl pb-24 pt-32">
      <h1 className="h2">{title}</h1>
      <p className="mt-5 border-l-4 border-teal bg-off p-4 text-sm">Draft text. It must be reviewed and approved by the company and its legal adviser before publication.</p>
      {sections.map(([h, t]) => <section key={h} className="mt-8"><h2 className="text-xl font-bold text-navy">{h}</h2><p className="mt-2 leading-relaxed text-muted">{t}</p></section>)}
    </article>
  )
}
