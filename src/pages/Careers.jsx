import { useState } from 'react';
import PageBanner from '../components/PageBanner';
import './Careers.css';

// Paste your Google Form formResponse URL & entry.<id> mappings below
const GOOGLE_FORM_ACTION = '';
const GOOGLE_FORM_ENTRIES = {
  fullName: '',
  email: '',
  phone: '',
  position: '',
  coverLetter: '',
  resumeLink: '',
};

export default function Careers() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    position: '',
    coverLetter: '',
    resumeLink: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (GOOGLE_FORM_ACTION) {
      const fd = new FormData();
      Object.entries(GOOGLE_FORM_ENTRIES).forEach(([key, entryId]) => {
        if (entryId && form[key]) fd.append(entryId, form[key]);
      });
      try {
        await fetch(GOOGLE_FORM_ACTION, {
          method: 'POST',
          mode: 'no-cors',
          body: fd,
        });
      } catch {
        // Ignore opaque no-cors network errors
      }
    } else {
      const msg =
        `Hello AHWS Team,\n\n*Career Application*\n` +
        `• *Full Name:* ${form.fullName}\n` +
        `• *Email Address:* ${form.email}\n` +
        `• *Phone Number:* ${form.phone}\n` +
        `• *Position Applied For:* ${form.position}\n` +
        (form.coverLetter ? `• *Brief Cover Letter:* ${form.coverLetter}\n` : '') +
        (form.resumeLink ? `• *Resume Link:* ${form.resumeLink}` : '');
      const whatsappUrl = `https://wa.me/918860455000?text=${encodeURIComponent(msg)}`;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setForm({
      fullName: '',
      email: '',
      phone: '',
      position: '',
      coverLetter: '',
      resumeLink: '',
    });
    e.target.reset();
  };

  return (
    <main className="careers-page">
      <PageBanner title="Careers" image="./new images/School/AHWS.png" />

      <section className="careers-intro">
        <div className="container">
          <div className="intro-content">
            <h2>Join Our Team</h2>
            <div className="divider-line"></div>
            <p>
              At Academic Heights World School, we believe that exceptional educators are the heart of a great school. 
              We are constantly looking for passionate, innovative and dedicated professionals to join our community.
            </p>
          </div>
        </div>
      </section>

      {/* Life at AHWS / Culture & Wellness */}
      <section className="culture-wellness-section">
        <div className="container">
          <h3 className="section-subtitle">Work Culture &amp; Educator Wellness</h3>
          <div className="culture-grid">
            <div className="culture-card">
              <div className="culture-icon">🧘</div>
              <h4>Mindfulness &amp; Wellness</h4>
              <p>School life can be demanding, which is why we actively prioritise our team’s mental and emotional health with regular breathing exercises and mindfulness sessions on campus to unwind and recharge.</p>
            </div>
            <div className="culture-card">
              <div className="culture-icon">💻</div>
              <h4>Tech Training Without Headaches</h4>
              <p>We use advanced daily classroom technologies (Bright Class, 360° App, PRI Smart and Edutainment Wall). We provide structured, hands-on, casual training sessions to ensure all staff feel fully confident and comfortable using classroom technology.</p>
            </div>
            <div className="culture-card">
              <div className="culture-icon">✨</div>
              <h4>Holistic Skill Enrichment</h4>
              <p>We host non-standard training workshops covering AI tools, public speaking, grooming, makeup tutorials and key life skills. We build a supportive environment for educators to grow as individuals, not just employees.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="application-section">
        <div className="container">
          <div className="application-box">
            <div className="application-info">
              <h3>Apply Now</h3>
              <p>Don't see a position that fits? We are always accepting resumes for future opportunities. Submit your application below.</p>
            </div>
            
            <form className="career-form" onSubmit={handleSubmit}>
              {submitted && (
                <div className="form-toast success">
                  <span className="toast-icon">✓</span>
                  Application submitted successfully! We will contact you soon.
                </div>
              )}
              
              <div className="form-group">
                <input type="text" name="fullName" value={form.fullName} onChange={handleChange} placeholder="Full Name *" required />
              </div>
              <div className="form-group">
                <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email Address *" required />
              </div>
              <div className="form-group">
                <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="Phone Number *" pattern="[0-9]{10}" maxLength={10} required />
              </div>
              <div className="form-group">
                <select name="position" value={form.position} onChange={handleChange} required>
                  <option value="">Position Applied For *</option>
                  <option value="Teaching Staff">Teaching Staff</option>
                  <option value="Administration">Administration</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <textarea name="coverLetter" value={form.coverLetter} onChange={handleChange} placeholder="Brief Cover Letter" rows="4"></textarea>
              </div>
              <div className="form-group">
                <input
                  type="url"
                  name="resumeLink"
                  value={form.resumeLink}
                  onChange={handleChange}
                  placeholder="Resume Link (Google Drive / LinkedIn URL)"
                />
                <small style={{ display: 'block', marginTop: '6px', color: '#64748b', fontSize: '0.8rem' }}>
                  Optional: paste a shareable Google Drive or LinkedIn link to your CV.
                </small>
              </div>
              <button type="submit" className="btn-primary-ahws submit-btn">Submit Application</button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
