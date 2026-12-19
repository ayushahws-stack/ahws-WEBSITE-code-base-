import { useState, useEffect } from 'react'
import QuickEnquiryForm from './QuickEnquiryForm'
import './FloatingEnquiry.css'

export default function FloatingEnquiry() {
  const [isOpen, setIsOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  // Close on Escape key
  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') setIsOpen(false) }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [])

  const handleSuccess = () => {
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setIsOpen(false)
    }, 2500)
  }

  return (
    <>
      {/* Floating Button */}
      <button
        className={`floating-enquiry-btn ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Admission Enquiry"
      >
        {isOpen ? '✕' : '🎓'}
        {!isOpen && <span className="floating-label">Enquire Now</span>}
      </button>

      {/* Backdrop */}
      {isOpen && <div className="floating-backdrop" onClick={() => setIsOpen(false)} />}

      {/* Form Panel */}
      <div className={`floating-panel ${isOpen ? 'open' : ''}`}>
        <div className="floating-panel-header">
          <span style={{ display: 'inline-block', fontSize: '0.68rem', fontWeight: 800, letterSpacing: '0.9px', color: '#FFC700', marginBottom: '4px' }}>ADMISSION ENQUIRY</span>
          <h3>Quick Enquiry</h3>
          <p>Connect with our admissions team instantly. Fill in your details below.</p>
        </div>

        {submitted ? (
          <div className="floating-success">
            <span className="success-icon">✅</span>
            <h4>Thank You!</h4>
            <p>We'll contact you shortly.</p>
          </div>
        ) : (
          <div className="floating-form">
            <QuickEnquiryForm showHeader={false} onSuccess={handleSuccess} />
          </div>
        )}

        <div className="floating-panel-footer">
          <p>Or call us: <a href="tel:8860455000">8860455000</a></p>
        </div>
      </div>
    </>
  )
}



