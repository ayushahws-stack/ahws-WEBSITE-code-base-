import { useState, useEffect } from 'react'
import { CLASS_OPTIONS } from '../constants/classes'
import './FloatingEnquiry.css'

const GOOGLE_FORM_ACTION =
  'https://docs.google.com/forms/d/e/1FAIpQLScYtYi7u4514bdjnOAeMogiViWIqFQFkjgtpUoiY8sqtT13XQ/formResponse'

const GOOGLE_FORM_CLASS_MAP = {
  'Balvatika 1': 'Balvatika1',
  'Balvatika 2': 'Balvatika2',
}

export default function FloatingEnquiry() {
  const [isOpen, setIsOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  // Close on Escape key
  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') setIsOpen(false) }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [])

  // Auto-popup disabled - only opens when user clicks the floating button

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    const formData = new FormData(e.target)
    const parentName = formData.get('parentName')
    const childName = formData.get('childName')
    const phone = formData.get('phone')
    const studentClass = formData.get('studentClass')

    const googleFormData = new FormData()
    googleFormData.append('entry.1746095564', parentName)
    googleFormData.append('entry.1028556660', childName)
    googleFormData.append('entry.185158280', phone)
    googleFormData.append('entry.1188368035', GOOGLE_FORM_CLASS_MAP[studentClass] || studentClass)

    try {
      await fetch(GOOGLE_FORM_ACTION, {
        method: 'POST',
        mode: 'no-cors',
        body: googleFormData,
      })
    } catch {
      // Ignore opaque no-cors network errors
    }

    let msg = `Hello Academic Heights World School, I would like to enquire about admission for my child.\n\n*Enquiry Details:*\nParent Name: ${parentName}\nChild's Name: ${childName}\nPhone: ${phone}\nClass: ${studentClass}`

    const whatsappUrl = `https://wa.me/918860455000?text=${encodeURIComponent(msg)}`
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')

    setSubmitted(true)
    setIsSubmitting(false)
    e.target.reset()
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
          <h3>Quick Admission Enquiry</h3>
          <p>Fill in your details and we'll get back to you ASAP.</p>
        </div>

        {submitted ? (
          <div className="floating-success">
            <span className="success-icon">✅</span>
            <h4>Thank You!</h4>
            <p>We'll contact you shortly.</p>
          </div>
        ) : (
                    <form onSubmit={handleSubmit} className="floating-form">
            <input type="text" name="parentName" placeholder="Parent's Name" aria-label="Parent's Name" required className="fl-input" />
            <input type="text" name="childName" placeholder="Child's Name" aria-label="Child's Name" required className="fl-input" />
            <input type="tel" name="phone" placeholder="Phone Number" aria-label="Phone Number" required pattern="[0-9]{10}" maxLength={10} className="fl-input" />
            <select name="studentClass" required defaultValue="" className="fl-input" aria-label="Select Class">
              <option value="">Select Class</option>
              {CLASS_OPTIONS.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <button type="submit" className="fl-submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Submit on WhatsApp'}
            </button>
          </form>
        )}

        <div className="floating-panel-footer">
          <p>Or call us: <a href="tel:8860455000">8860455000</a></p>
        </div>
      </div>
    </>
  )
}



