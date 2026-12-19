import PageBanner from '../components/PageBanner'
import CampusVisitCTA from '../components/CampusVisitCTA'
import FAQ from '../components/FAQ'
import './Admission.css'

export default function Admission() {
    const steps = [
    { num: '01', title: 'Online Enquiry', desc: 'Fill in the online enquiry form on our website to begin the admission journey at AHWS.' },
    { num: '02', title: 'Campus Visit', desc: 'Experience our campus, facilities and vibrant learning environment firsthand.' },
    { 
      num: '03', 
      title: 'Registration', 
      desc: 'Complete the registration with accurate information and required documents.',
      link: '#registration-form',
      linkText: 'AHWS - Registration Form',
    },
    { num: '04', title: 'Interactive Session', desc: 'Connect with Counsellors / Educators to understand the school better.' },
    { num: '05', title: 'Decision', desc: 'Receive the communication via email or phone promptly.' },
    { num: '06', title: 'Enrolment', desc: 'Confirm acceptance and complete enrolment process to secure your child\'s place at AHWS.' },
  ]

  return (
    <main className="admission-page">
      <PageBanner title="Admission Process" image="./new images/School/Campus/624A2934.jpg" />

      {/* Registration + Video */}
      <section className="admission-main" id="admission-journey">
        <div className="container">
          <h2 className="section-title">Begin Your AHWS Admission Journey</h2>
          <div className="divider-line" />
          <div className="admission-grid">
            <span id="registration-form" />
            <div style={{ width: '100%', background: '#fff', borderRadius: '16px', boxShadow: '0 10px 32px rgba(0, 33, 71, 0.1)', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', padding: '16px 24px', background: '#002147', color: '#fff' }}>
                <div>
                  <h3 style={{ margin: 0, color: '#ffc700', fontSize: '1.2rem', fontWeight: 800 }}>REGISTRATION FORM</h3>
                  <p style={{ margin: '4px 0 0', fontSize: '0.88rem', color: 'rgba(255,255,255,0.85)' }}>
                    Official AHWS Registration Form (same backend &amp; Rs. 25 QR payment)
                  </p>
                </div>
                <a
                  href="https://ahws.edu.in/old/ahwsedu-registation.php"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ background: '#ffc700', color: '#002147', padding: '10px 18px', borderRadius: '8px', fontWeight: 800, fontSize: '0.9rem', textDecoration: 'none', whiteSpace: 'nowrap' }}
                >
                  Open in Full Page ↗
                </a>
              </div>
              <iframe
                src="https://ahws.edu.in/old/ahwsedu-registation.php"
                title="AHWS Official Registration Form"
                style={{ width: '100%', height: '1400px', border: 'none', display: 'block', background: '#fff' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Age Criteria & Principal Video Section ── */}
      <section className="admission-video-section bg-light" id="age-criteria">
          <div className="container">
            <h2 className="section-title">🎥 Age Criteria Explained by the Principal</h2>
            <div className="divider-line" />
            <p className="process-intro" style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 36px' }}>
              Watch <strong>Ms. Rachna Anand</strong> (Principal, AHWS) explain the age criteria, class eligibility guidelines and admission rules for the academic session.
            </p>

            <div className="admission-video-wrap">
            <div className="video-responsive-embed">
              <iframe
                src="https://www.youtube.com/embed/y9Ew2QONNPQ"
                title="AHWS Principal Explaining Age Criteria"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>
            <div className="video-caption-bar">
              <div className="caption-info">
                <h4>Age Criteria Guidelines 2027–28</h4>
                <p>Official video explanation by Principal Ms. Rachna Anand</p>
              </div>
              <a
                href="https://www.youtube.com/watch?v=y9Ew2QONNPQ"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-ahws"
                style={{ whiteSpace: 'nowrap' }}
              >
                Watch on YouTube ↗
              </a>
            </div>
          </div>

            {/* SEO-indexable age criteria summary & 2027-28 table */}
            <div className="age-criteria-summary">
              <h3>Nomenclature &amp; Age Criteria for Academic Session 2027–28</h3>
              <p className="age-criteria-circular-note">
                In accordance with Circular No. <strong>DE.23(749)/Sch.Br./2025/976</strong> dated <strong>24.10.2025</strong> regarding implementation of the Uniform Age of Admission of 6+ years in Class I and restructuring of the Foundational Stage, the nomenclature for the Foundation Classes along with the minimum age criteria for admission from Nursery to Class I shall be implemented in alignment with the restructured foundational stage as envisaged in the National Education Policy (NEP-2020) as under:
              </p>
              <div className="age-criteria-table-wrap">
                <table className="age-criteria-table">
                  <thead>
                    <tr>
                      <th>Class</th>
                      <th>Minimum &amp; Maximum Age for Admission (As of 31<sup>st</sup> March of the year in which admission is sought)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Nursery</strong> (Balvatika 1 / Pre School 1)</td>
                      <td>
                        <strong>3+ years up to 4 years</strong>
                        <span className="age-criteria-note">(New Admissions only)</span>
                      </td>
                    </tr>
                    <tr>
                      <td><strong>Lower KG</strong> (Balvatika 2 / Pre School 2)</td>
                      <td>
                        <strong>4+ years up to 5 years</strong>
                        <span className="age-criteria-note">(For learners promoted from Nursery (Balvatika 1 / Pre School 1) 2026 plus New Admissions)</span>
                      </td>
                    </tr>
                    <tr>
                      <td><strong>Upper KG</strong> (Balvatika 3 / Pre School 3)</td>
                      <td>
                        <strong>5+ years up to 6 years</strong>
                        <span className="age-criteria-note">(New Admissions only)</span>
                      </td>
                    </tr>
                    <tr>
                      <td><strong>Class I</strong></td>
                      <td>
                        <strong>5+ years up to 6 years</strong>
                        <span className="age-criteria-note">(For learners promoted from KG 2026–27)</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="age-criteria-footer-note">
                Age relaxation, if any, is subject to the school's admission policy. For the complete Date of Birth cutoff details, please watch the Principal's video above.
              </p>
            </div>
        </div>
      </section>

      {/* Admission Process */}
      <CampusVisitCTA />

      <section className="admission-process" id="admission-process">
        <div className="container">
          <h2 className="section-title">Admission Process</h2>
          <div className="divider-line" />
          <p className="process-intro">
            We are deeply honoured that you are considering AHWS as the best CBSE school in Delhi for your child's education.
            Our admission process is designed to identify learners who align with our values, contribute to fostering a diverse
            and inclusive community and possess a strong enthusiasm for learning.
          </p>
          <div className="steps-grid">
            {steps.map((step, i) => (
              <div key={i} className="step-card">
                <div className="step-num">{step.num}</div>
                <h4 className="step-title">{step.title}</h4>
                <p className="step-desc">{step.desc}</p>
                {step.link && (
                  <a 
                    href={step.link} 
                    className="step-link" 
                    target={step.link.startsWith('http') ? '_blank' : undefined}
                    rel={step.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                    style={{ marginTop: '16px', display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem', color: '#1B2A4A', fontWeight: '700', textDecoration: 'none' }}
                    onClick={(e) => {
                      if (step.link.startsWith('#')) {
                        e.preventDefault();
                        const target = document.getElementById(step.link.substring(1));
                        if (target) target.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                  >
                    {step.linkText} <span style={{ fontSize: '1.2rem', color: '#FFC700' }}>&rarr;</span>
                  </a>
                )}
                {step.multiLink && (
                  <div style={{ marginTop: '16px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                    {step.multiLink.map((ml, idx) => (
                      <a key={idx} href={ml.link} download={ml.download} target={ml.target} className="step-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem', color: '#1B2A4A', fontWeight: '700', textDecoration: 'none' }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                        {ml.text}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>      {/* Safe Transport */}
      <section className="admission-transport" id="transport" style={{ padding: '60px 0', backgroundColor: 'var(--ahws-light-bg)' }}>
        <div className="container">
          <h2 className="section-title">Safe & Secure Transport</h2>
          <div className="divider-line" />
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '30px',
            marginTop: '40px'
          }}>
            <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '12px', boxShadow: 'var(--shadow)', borderTop: '4px solid var(--ahws-secondary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
                <span style={{ fontSize: '1.5rem' }}>🚌</span>
                <h3 style={{ color: 'var(--ahws-primary)', margin: 0 }}>Bus Routes & Coverage</h3>
              </div>
              <p style={{ color: 'var(--ahws-muted)', lineHeight: '1.6' }}>Comfortable transport covering major residential areas around North West Delhi is provided on request. <em>(Specific routes and timings will be updated soon).</em></p>
            </div>
            
            <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '12px', boxShadow: 'var(--shadow)', borderTop: '4px solid var(--ahws-secondary)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
                  <span style={{ fontSize: '1.5rem' }}>🛡️</span>
                  <h3 style={{ color: 'var(--ahws-primary)', margin: 0 }}>Safety & GPS Monitored</h3>
                </div>
              <p style={{ color: 'var(--ahws-muted)', lineHeight: '1.6' }}>For complete security, all our school transport is equipped with GPS tracking which is strictly monitored in real-time by our team.</p>
            </div>

            <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '12px', boxShadow: 'var(--shadow)', borderTop: '4px solid var(--ahws-secondary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
                <span style={{ fontSize: '1.5rem' }}>💳</span>
                <h3 style={{ color: 'var(--ahws-primary)', margin: 0 }}>Transport Fees</h3>
              </div>
              <p style={{ color: 'var(--ahws-muted)', lineHeight: '1.6' }}>Transport fees vary based on distance and route slabs. Please reach out to our admission desk for the exact fee structure for your location.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="admission-faq" id="faq" style={{ padding: '60px 0', backgroundColor: 'var(--white)' }}>
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="divider-line" />
          <FAQ />
        </div>
      </section>
    </main>
  )
}






