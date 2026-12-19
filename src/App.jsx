import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import Header from './components/Header'

import Footer from './components/Footer'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import PageUnavailable from './pages/PageUnavailable'
import TCDatabase from './pages/TCDatabase'
import About from './pages/About'
import Admission from './pages/Admission'
import ContactUs from './pages/ContactUs'
import Alumni from './pages/Alumni'
import MandatoryDisclosure from './pages/MandatoryDisclosure'
import Blog from './pages/Blog'
import Gallery from './pages/Gallery'
import Results from './pages/Results'
import FeeStructure from './pages/FeeStructure'
import Careers from './pages/Careers'
import Committees from './pages/Committees'
import Infrastructure from './pages/Infrastructure'
import Curriculum from './pages/Curriculum'
import BeyondCurriculum from './pages/BeyondCurriculum'
import WeTeachLife from './pages/WeTeachLife'
import Wellbeing from './pages/Wellbeing'
import FAQPage from './pages/FAQPage'
import PrivacyPolicy from './pages/PrivacyPolicy'
import AdmissionCriteria from './pages/AdmissionCriteria'
import FloatingEnquiry from './components/FloatingEnquiry'
import WhatsAppWidget from './components/WhatsAppWidget'
import BackToTop from './components/BackToTop'
import GlobalImageLightbox from './components/GlobalImageLightbox'
import SEO from './components/SEO'
import './App.css'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      setTimeout(() => {
        const id = hash.replace('#', '')
        const elem = document.getElementById(id)
        if (elem) {
          elem.scrollIntoView({ behavior: 'smooth' })
        } else {
          window.scrollTo(0, 0)
        }
      }, 150)
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
  return null
}

function App() {
  return (
    <HelmetProvider>
    <BrowserRouter basename="/ahws_WEBSITE-/">
      <ScrollToTop />
      <SEO />
      <Header />
        
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/admission" element={<Admission />} />
        <Route path="/admission-criteria" element={<AdmissionCriteria />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/alumni" element={<Alumni />} />
        <Route path="/mandatory-disclosure" element={<MandatoryDisclosure />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/events" element={<PageUnavailable title="News & Events" />} />
        <Route path="/notice-board" element={<PageUnavailable title="Notice Board" />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/academics" element={<Curriculum />} />
        <Route path="/curriculum" element={<Curriculum />} />
        <Route path="/beyond-curriculum" element={<BeyondCurriculum />} />
        <Route path="/we-teach-life" element={<WeTeachLife />} />
        <Route path="/results" element={<Results />} />
        <Route path="/fee-structure" element={<FeeStructure />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/committees" element={<Committees />} />
        <Route path="/infrastructure" element={<Infrastructure />} />
        <Route path="/facilities" element={<Infrastructure />} />
        <Route path="facilities" element={<Infrastructure />} />
        <Route path="/campus" element={<Navigate to="/gallery" replace />} />
        <Route path="/well-being" element={<Wellbeing />} />
        <Route path="/faqs" element={<FAQPage />} />
        <Route path="/tc-database" element={<TCDatabase />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <FloatingEnquiry />
      <WhatsAppWidget />
      <BackToTop />
      <GlobalImageLightbox />
    </BrowserRouter>
    </HelmetProvider>
  )
}

export default App

// force refresh

