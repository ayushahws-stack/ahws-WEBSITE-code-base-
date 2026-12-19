import { useId, useState } from 'react'
import { CLASS_OPTIONS } from '../constants/classes'
import { submitQuickEnquiryToGoogleForm } from '../utils/googleForm'
import './QuickEnquiryForm.css'

/**
 * Shared Quick Admission Enquiry form used across Home modal, FloatingEnquiry panel, and ContactUs page.
 */
export default function QuickEnquiryForm({ onSuccess, showHeader = true }) {
  const uid = useId()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    const form = e.target
    const parentName = form.elements.parentName.value
    const childName = form.elements.childName.value
    const phone = form.elements.phone.value
    const studentClass = form.elements.studentClass.value

    submitQuickEnquiryToGoogleForm({ parentName, childName, phone, studentClass })

    const msg = `Hello Academic Heights World School, I would like to enquire about admission for my child.\n\n*Enquiry Details:*\nParent Name: ${parentName}\nChild's Name: ${childName}\nPhone: ${phone}\nClass: ${studentClass}`
    const whatsappUrl = `https://wa.me/918860455000?text=${encodeURIComponent(msg)}`
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')

    setIsSubmitting(false)
    form.reset()
    if (onSuccess) onSuccess()
  }

  return (
    <div className="qe-wrap">
      {showHeader && (
        <div className="qe-card-header">
          <span className="qe-badge">ADMISSION ENQUIRY</span>
          <h3>Quick Enquiry</h3>
          <p>Connect with our admissions team instantly. Fill in your details below.</p>
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <div className="qe-field">
          <label htmlFor={`${uid}-parent`}>Parent's Name <span className="qe-req">*</span></label>
          <input
            id={`${uid}-parent`}
            name="parentName"
            type="text"
            placeholder="Enter parent / guardian name"
            className="qe-input"
            required
          />
        </div>

        <div className="qe-field">
          <label htmlFor={`${uid}-child`}>Child's Name <span className="qe-req">*</span></label>
          <input
            id={`${uid}-child`}
            name="childName"
            type="text"
            placeholder="Enter child's name"
            className="qe-input"
            required
          />
        </div>

        <div className="qe-field">
          <label htmlFor={`${uid}-phone`}>Phone Number <span className="qe-req">*</span></label>
          <div className="qe-phone-group">
            <span className="qe-phone-prefix">+91</span>
            <input
              id={`${uid}-phone`}
              name="phone"
              type="tel"
              placeholder="10-digit mobile number"
              className="qe-input"
              pattern="[0-9]{10}"
              maxLength={10}
              required
            />
          </div>
        </div>

        <div className="qe-field">
          <label htmlFor={`${uid}-class`}>Select Grade / Class <span className="qe-req">*</span></label>
          <select
            id={`${uid}-class`}
            name="studentClass"
            className="qe-input"
            required
            defaultValue=""
          >
            <option value="">Select Class</option>
            {CLASS_OPTIONS.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <button type="submit" className="qe-submit-btn" disabled={isSubmitting}>
          {isSubmitting ? '⏳ Sending...' : 'Get a Call Back'}
        </button>
      </form>
    </div>
  )
}
