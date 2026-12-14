import { useState } from 'react'
import './Alumni.css'
import PageBanner from '../components/PageBanner'
import Popup from '../components/Popup'

export default function Alumni() {
  const [form, setForm] = useState({
    fullName: '',
    contactNumber: '',
    email: '',
    passingYear: '',
    schoolName: '',
    occupation: '',
    currentAddress: '',
  })
  const [status, setStatus] = useState('')
  const [showSuccessPopup, setShowSuccessPopup] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('Submitting...')
    const msg =
      `Hello AHWS Team,\n\n*Alumni Network Registration*\n` +
      `• *Full Name:* ${form.fullName}\n` +
      `• *Contact Number:* ${form.contactNumber}\n` +
      `• *Email Address:* ${form.email}\n` +
      `• *Passing Year:* ${form.passingYear}\n` +
      `• *School Name:* ${form.schoolName}\n` +
      `• *Occupation:* ${form.occupation}\n` +
      `• *Current Address:* ${form.currentAddress}`
    const whatsappUrl = `https://wa.me/918860455000?text=${encodeURIComponent(msg)}`
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    setStatus('')
    setShowSuccessPopup(true)
    setForm({
      fullName: '',
      contactNumber: '',
      email: '',
      passingYear: '',
      schoolName: '',
      occupation: '',
      currentAddress: '',
    })
  }

  const years = Array.from({ length: 2026 - 2005 + 1 }, (_, i) => 2026 - i)

  return (
    <main className="alumni-page">
      <PageBanner title="Alumni" image="./WEBSITE GALLERY/Alumni Meet 2024/WhatsApp Image 2024-11-11 at 2.55.28 PM.jpeg" />

      {/* Intro Section */}
      <section className="alumni-intro-section" id="alumni">
        <div className="container">
          <h2 className="section-title">Our Proud Alumni</h2>
          <div className="divider-line" />
          <p className="alumni-intro">
            Our alumni are our greatest pride. They carry the AHWS spirit of excellence wherever they go,
            making us proud with their achievements in academics, sports, arts and beyond.
          </p>
        </div>
      </section>

      {/* CTA & Join Network Form Section */}
      <section className="alumni-top-cta-section">
        <div className="container">
          <div className="alumni-cta-card centered-cta">
            <div className="alumni-cta-icon">🎓</div>
            <h2>Are You an AHWS Alumnus?</h2>
            <p>Connect with us and share your story. Join our alumni network and help inspire the next generation of AHWS learners.</p>

            {/* Always-Visible Alumni Registration Form */}
            <div id="alumni-reg-form" className="alumni-network-form-wrapper fade-in-up">
                <h3 className="alumni-form-title">Join the Alumni Network</h3>
                {status && <div className="form-status">{status}</div>}

                <form onSubmit={handleSubmit} className="alumni-network-form">
                  <div className="alumni-form-grid">
                    
                    {/* Full Name */}
                    <div className="alumni-form-group">
                      <label htmlFor="fullName">Full Name *</label>
                      <input
                        id="fullName"
                        type="text"
                        name="fullName"
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="Full Name"
                        required
                        className="alumni-input"
                      />
                    </div>

                    {/* Contact Number */}
                    <div className="alumni-form-group">
                      <label htmlFor="contactNumber">Contact Number *</label>
                      <input
                        id="contactNumber"
                        type="tel"
                        name="contactNumber"
                        value={form.contactNumber}
                        onChange={handleChange}
                        placeholder="0000000000"
                        pattern="[0-9]{10}"
                        maxLength={10}
                        required
                        className="alumni-input"
                      />
                    </div>

                    {/* Email Address */}
                    <div className="alumni-form-group">
                      <label htmlFor="email">Email Address *</label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Email Address"
                        required
                        className="alumni-input"
                      />
                    </div>

                    {/* Passing Year */}
                    <div className="alumni-form-group">
                      <label htmlFor="passingYear">Passing Year *</label>
                      <select
                        id="passingYear"
                        name="passingYear"
                        value={form.passingYear}
                        onChange={handleChange}
                        required
                        className="alumni-input"
                      >
                        <option value="">Select Year</option>
                        {years.map((y) => (
                          <option key={y} value={y}>{y}</option>
                        ))}
                      </select>
                    </div>

                    {/* School Name */}
                    <div className="alumni-form-group">
                      <label htmlFor="schoolName">School Name *</label>
                      <input
                        id="schoolName"
                        type="text"
                        name="schoolName"
                        value={form.schoolName}
                        onChange={handleChange}
                        placeholder="Enter your school name"
                        required
                        className="alumni-input"
                      />
                    </div>

                    {/* Occupation */}
                    <div className="alumni-form-group">
                      <label htmlFor="occupation">Occupation *</label>
                      <input
                        id="occupation"
                        type="text"
                        name="occupation"
                        value={form.occupation}
                        onChange={handleChange}
                        placeholder="Enter your occupation"
                        required
                        className="alumni-input"
                      />
                    </div>

                  </div>

                  {/* Current Address */}
                  <div className="alumni-form-group full-width">
                    <label htmlFor="currentAddress">Current Address *</label>
                    <textarea
                      id="currentAddress"
                      name="currentAddress"
                      value={form.currentAddress}
                      onChange={handleChange}
                      placeholder="Full address with city, state & PIN"
                      rows="3"
                      required
                      className="alumni-input"
                    />
                  </div>

                  <div className="alumni-submit-wrapper">
                    <button type="submit" className="alumni-submit-btn" disabled={status === 'Submitting...'}>
                      {status === 'Submitting...' ? '⏳ Submitting...' : 'Submit via WhatsApp'}
                    </button>
                  </div>
                </form>
              </div>
          </div>
        </div>
      </section>

      {/* Success Modal */}
      <Popup
        isOpen={showSuccessPopup}
        onClose={() => setShowSuccessPopup(false)}
        title="Registration Successful!"
        message="Thank you for joining the AHWS Alumni Network. We are proud of your journey and will stay in touch for upcoming alumni meets and events!"
        buttonText="Close"
      />
    </main>
  )
}
