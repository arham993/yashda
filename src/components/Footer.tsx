import { Link } from 'react-router-dom'
import { INDUSTRIES } from '../data/industries'
import { CATEGORIES } from '../data/products'
import { catUrl } from './Header'
import logo from '../assets/logo/full-white.png'
import { EMAIL, ENQUIRY, useEnquiry, type EnquiryType } from './Enquiry'

export default function Footer() {
  const open = useEnquiry()
  const Col = ({ title, items }: { title: string; items: [string, string][] }) => <div><h4 className="text-sm font-bold text-white">{title}</h4><ul className="mt-3">{items.map(([n, u]) => <li key={u}><Link to={u} className="block py-1.5 hover:text-sky">{n}</Link></li>)}</ul></div>
  return (
    <footer className="border-t border-white/15 bg-navy text-sm text-white/65">
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:py-16 lg:grid-cols-6">
        <div className="col-span-2"><Link to="/" aria-label="Yashda Chemicals home" className="inline-block"><img src={logo} alt="Yashda Chemicals, trusted since 1973" className="h-32 w-auto" /></Link><p className="mt-5 max-w-sm leading-relaxed">Speciality chemical trading, sourcing and distribution from New Delhi, supplying performance additives and industrial raw materials to manufacturers.</p>
          <address className="mt-6 not-italic leading-7"><span className="font-semibold text-white">Yashda Chemicals</span><br />New Delhi, India<br /><a className="hover:text-sky" href={`mailto:${EMAIL}`}>{EMAIL}</a><br /><a className="hover:text-sky" href="https://www.yashdachemicals.com">www.yashdachemicals.com</a></address>
        </div>
        <Col title="Quick links" items={[['Home', '/'], ['About Us', '/about'], ['Products', '/products'], ['Speciality Brands', '/speciality-brands'], ['Contact Us', '/contact']]} />
        <Col title="Industries" items={INDUSTRIES.map((x) => [x.name, `/industries/${x.slug}`])} />
        <Col title="Product categories" items={CATEGORIES.map((c) => [c, catUrl(c)])} />
        <div><h4 className="text-sm font-bold text-white">Technical support</h4><ul className="mt-3">{(['tds', 'sds', 'sample', 'application'] as EnquiryType[]).map((t) => <li key={t}><button className="py-1.5 text-left hover:text-sky" onClick={() => open(t)}>{ENQUIRY[t]}</button></li>)}</ul></div>
      </div>
      <div className="border-t border-white/10"><div className="wrap flex flex-wrap justify-between gap-3 py-6 text-xs"><span>© {new Date().getFullYear()} Yashda Chemicals. All rights reserved. Images are illustrative.</span><span className="flex gap-6"><Link to="/privacy-policy">Privacy Policy</Link><Link to="/terms">Terms &amp; Conditions</Link></span></div></div>
    </footer>
  )
}
