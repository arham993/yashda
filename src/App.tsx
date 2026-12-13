import { useEffect } from 'react'
import { Route, Routes, useLocation, Link } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import { EnquiryProvider } from './components/Enquiry'
import Home from './pages/Home'
import About from './pages/About'
import { Industries, IndustryPage } from './pages/Industries'
import { Catalogue, ProductPage } from './pages/Products'
import { Brands, Support, Contact, Legal } from './pages/Other'
import { PageHero } from './components/ui'

export const NotFound = () => <PageHero eyebrow="404" title="Page not found." art="molecular"><Link to="/" className="btn-light">Back to home</Link></PageHero>

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [pathname])
  return (
    <EnquiryProvider>
      <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }} className="sr-only focus:not-sr-only focus:fixed focus:z-[70] focus:bg-white focus:p-3">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/industries/:slug" element={<IndustryPage />} />
          <Route path="/products" element={<Catalogue />} />
          <Route path="/products/:slug" element={<ProductPage />} />
          <Route path="/speciality-brands" element={<Brands />} />
          <Route path="/technical-support" element={<Support />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<Legal kind="privacy" />} />
          <Route path="/terms" element={<Legal kind="terms" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </EnquiryProvider>
  )
}
