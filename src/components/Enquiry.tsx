import { createContext, useContext, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { PRODUCTS } from '../data/products'

export type EnquiryType = 'quote' | 'tds' | 'sds' | 'sample' | 'application' | 'partner' | 'general'
export const ENQUIRY: Record<EnquiryType, string> = {
  quote: 'Request a Quote', tds: 'Request a Technical Data Sheet', sds: 'Request a Safety Data Sheet',
  sample: 'Request a Product Sample', application: 'Discuss Your Application', partner: 'Partner With Us', general: 'Send an Enquiry',
}
export const EMAIL = 'sales@yashdachemicals.com'

export function EnquiryForm({ type, product = '' }: { type: EnquiryType; product?: string }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'mail' | 'error'>('idle')
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    if (data.website) return // honeypot
    delete data.website
    const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined
    const subject = `${ENQUIRY[type]}${data.product ? ` - ${data.product}` : ''}`
    if (!endpoint) {
      const body = Object.entries(data).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n')
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      return setStatus('mail')
    }
    setStatus('sending')
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ subject, ...data }) })
      setStatus(res.ok ? 'sent' : 'error')
    } catch { setStatus('error') }
  }
  if (status === 'sent') return <p role="status" className="bg-off p-6 text-sm">Thank you. Your enquiry has been sent and our team will respond by email.</p>
  const L = ({ t, children, full }: { t: string; children: ReactNode; full?: boolean }) => <label className={`block text-xs font-semibold text-navy ${full ? 'sm:col-span-2' : ''}`}>{t}<div className="mt-1.5 font-normal">{children}</div></label>
  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      {L({ t: 'Name *', children: <input name="name" required autoComplete="name" className="field" /> })}
      {L({ t: 'Company *', children: <input name="company" required autoComplete="organization" className="field" /> })}
      {L({ t: 'Business email *', children: <input name="email" type="email" required autoComplete="email" className="field" /> })}
      {L({ t: 'Phone', children: <input name="phone" type="tel" autoComplete="tel" className="field" /> })}
      {L({ t: 'Product', full: true, children: <select name="product" defaultValue={product} className="field"><option value="">Not sure / multiple products</option>{PRODUCTS.map((p) => <option key={p.slug}>{p.name}</option>)}</select> })}
      {(type === 'quote' || type === 'sample') && L({ t: 'Approximate quantity', full: true, children: <input name="quantity" className="field" placeholder="e.g. 500 kg per month" /> })}
      {L({ t: type === 'application' ? 'Describe your application and process *' : 'Message', full: true, children: <textarea name="message" rows={4} required={type === 'application'} className="field" /> })}
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <label className="flex gap-2 text-xs text-muted sm:col-span-2"><input type="checkbox" required className="mt-0.5 accent-teal" />I agree that Yashda Chemicals may use these details to respond to my enquiry.</label>
      <button className="btn-primary sm:col-span-2" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : ENQUIRY[type]}</button>
      {status === 'mail' && <p role="status" className="text-xs text-muted sm:col-span-2">Your email app should open with the enquiry filled in. If it does not, write to {EMAIL}.</p>}
      {status === 'error' && <p role="alert" className="text-xs text-red-700 sm:col-span-2">The enquiry could not be sent. Please try again or email {EMAIL}.</p>}
    </form>
  )
}

const Ctx = createContext<(t: EnquiryType, product?: string) => void>(() => {})
export const useEnquiry = () => useContext(Ctx)

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ type: EnquiryType; product?: string } | null>(null)
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { if (state && !ref.current?.open) ref.current?.showModal() }, [state])
  return (
    <Ctx.Provider value={(type, product) => setState({ type, product })}>
      {children}
      <dialog ref={ref} onClose={() => setState(null)} aria-label={state ? ENQUIRY[state.type] : 'Enquiry'} className="max-h-[100dvh] w-full max-w-full overflow-x-hidden sm:max-h-[90vh] sm:w-[min(640px,94vw)] overflow-y-auto bg-white p-0 backdrop:bg-deep/70">
        {state && <div className="p-5 sm:p-9">
          <div className="mb-6 flex items-start justify-between gap-4"><h2 className="text-2xl font-extrabold text-navy">{ENQUIRY[state.type]}</h2><button aria-label="Close" onClick={() => ref.current?.close()} className="-mr-2 -mt-2 p-3"><X /></button></div>
          <EnquiryForm type={state.type} product={state.product} />
        </div>}
      </dialog>
    </Ctx.Provider>
  )
}
