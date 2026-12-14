import { useState, useEffect, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import './Wellbeing.css'
import PageBanner from '../components/PageBanner'

const getInitials = (name) => {
  const cleaned = name.replace(/^(Dr|Mr|Mrs|Ms|Prof)\.?\s+/i, '').trim()
  return cleaned
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase())
    .join('')
}

export default function Wellbeing() {
  const [selectedLightbox, setSelectedLightbox] = useState(null)
  const [rotatingIdx, setRotatingIdx] = useState(0)
  const [lightboxImgIdx, setLightboxImgIdx] = useState(0)
  const rotationRef = useRef(null)

  /* ── Keyboard: Escape closes lightbox, arrows navigate gallery ── */
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedLightbox(null)
      if (selectedLightbox?.images) {
        if (e.key === 'ArrowRight') setLightboxImgIdx(prev => (prev + 1) % selectedLightbox.images.length)
        if (e.key === 'ArrowLeft') setLightboxImgIdx(prev => (prev - 1 + selectedLightbox.images.length) % selectedLightbox.images.length)
      }
    }
    if (selectedLightbox) {
      window.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [selectedLightbox])

  /* ── Counsellor Profiles ── */
  const counsellors = [
    {
      name: "Dr. Rashmi Bajaj Singh",
      role: "Senior Counsellor",
      badge: "Parental Coach • 28+ Years Exp.",
      image: null,
      fallback: null,
      desc: "Specialises in adolescent psychology, parental coaching, emotional resilience and positive behavioural development for children and families."
    },
    {
      name: "Dr. Rekha Jha",
      role: "Counsellor",
      badge: "Learner Psychological Support",
      image: null,
      fallback: null,
      desc: "Empowering learners through active listening, mindfulness, self-regulation and holistic emotional wellbeing support."
    },
    {
      name: "Ms. Urvashi",
      role: "Counsellor",
      badge: "Learner Wellbeing Specialist",
      image: null,
      fallback: null,
      desc: "Dedicated to learner emotional development, early pastoral care and positive behavioural coaching in a compassionate environment."
    }
  ]

  /* ── Session Gallery Data ── */
  const drRashmiStudentImages = [
    "./new images/parent teacher interaction/counseling_support_students.jpg",
    "./images/new%20AHWS%20Website%20Photos/Counselling/Dr_Rashmi_Images/Counsellor_Dr_Rashmi_Bajaj_Singh%20with%20kids/IMG_20260724_142231.jpg.jpeg",
    "./images/new%20AHWS%20Website%20Photos/Counselling/Dr_Rashmi_Images/Counsellor_Dr_Rashmi_Bajaj_Singh%20with%20kids/IMG_20260724_142216.jpg.jpeg",
    "./images/new%20AHWS%20Website%20Photos/Counselling/Dr_Rashmi_Images/Counsellor_Dr_Rashmi_Bajaj_Singh%20with%20kids/IMG_20260724_142341.jpg.jpeg",
    "./images/new%20AHWS%20Website%20Photos/Counselling/Dr_Rashmi_Images/Counsellor_Dr_Rashmi_Bajaj_Singh%20with%20kids/IMG_20260724_142352.jpg.jpeg",
    "./images/new%20AHWS%20Website%20Photos/Counselling/Dr_Rashmi_Images/Counsellor_Dr_Rashmi_Bajaj_Singh%20with%20kids/IMG_20260724_142326.jpg.jpeg"
  ]

  const sessionGalleries = [
    {
      title: "Counsellor with Parent",
      tag: "Parent Counselling Session",
      image: "./new images/parent teacher interaction/counseling_support_parents.jpg",
      fallback: "./new images/School/AHWS.png",
      desc: "Dedicated counselling and parental coaching sessions to support child development, address concerns and build nurturing home environments."
    },
    {
      title: "Counsellor with Learner",
      tag: "Learner Counselling Session",
      images: drRashmiStudentImages,
      fallback: "./new images/School/AHWS.png",
      desc: "Compassionate, confidential learner guidance and emotional well-being sessions to foster self-confidence and personal resilience."
    }
  ]

  /* ── Auto-rotate the student gallery card every 3.5s ── */
  useEffect(() => {
    rotationRef.current = setInterval(() => {
      setRotatingIdx(prev => (prev + 1) % drRashmiStudentImages.length)
    }, 3500)
    return () => clearInterval(rotationRef.current)
  }, [drRashmiStudentImages.length])

  /* ── Wellbeing Feature Sections ── */
  const sections = [
    {
      title: "Mentor-Mentee Programme",
      icon: "\uD83E\uDD1D",
      desc: "Our Mentor-Mentee programme ensures that every child is personally known, valued and guided. Faculty mentors provide academic support, emotional guidance and serve as the primary link between the school and parents."
    },
    {
      title: "Learner Well-being & Counselling",
      icon: "\uD83E\uDDE0",
      desc: "We provide dedicated on-campus counsellors and safe spaces where learners can talk freely about academic challenges, peer relationships and emotional well-being without judgement."
    },
    {
      title: "Life Skills Education",
      icon: "\uD83C\uDF31",
      desc: "Integrated into our daily curriculum, we teach essential life skills such as resilience, financial literacy, effective communication and critical problem-solving to prepare learners for the real world."
    },
    {
      title: "Health & Nutrition",
      icon: "\uD83C\uDF4E",
      desc: "Our 'Nourish Room' and robust physical education programmes ensure children develop healthy eating habits. We conduct regular health check-ups and promote a balanced, active lifestyle."
    },
    {
      title: "Values & Character Building",
      icon: "\uD83C\uDF1F",
      desc: "Through our 'We Teach Life' initiative and daily mindfulness practices, we actively instil core values like empathy, respect, integrity and gratitude into our children's daily lives."
    },
    {
      title: "Inclusion & Diversity",
      icon: "\uD83C\uDF08",
      desc: "AHWS is a safe haven for every child. We strictly enforce anti-bullying policies and offer tailored support for special educational needs, ensuring an inclusive environment where everyone thrives."
    }
  ]

  /* ── Helper: open lightbox for a gallery item ── */
  const openSessionLightbox = useCallback((s) => {
    if (s.images) {
      setLightboxImgIdx(rotatingIdx)
      setSelectedLightbox({
        title: s.title,
        subtitle: s.tag,
        badge: s.tag,
        images: s.images,
        fallback: s.fallback,
        desc: s.desc
      })
    } else {
      setSelectedLightbox({
        title: s.title,
        subtitle: s.tag,
        badge: s.tag,
        image: s.image,
        fallback: s.fallback,
        desc: s.desc
      })
    }
  }, [rotatingIdx])

  return (
    <main className="wellbeing-page">
      <PageBanner 
        title="Well-being & Mentoring" 
        image="./new images/other activitys/IMG_1107.JPG"
      />

      <section className="wellbeing-intro-section" id="overview">
        <div className="container">
          <div className="wb-intro-content">
            <h2 className="section-title">Nurturing Minds, Building Character</h2>
            <div className="divider-line" />
            <p className="wb-lead-text">
              At Academic Heights World School, we believe that education extends far beyond academics. 
              Our holistic approach prioritises the emotional, mental and physical well-being of every learner. 
              By providing robust mentoring and an inclusive, safe environment, we empower our learners to grow into confident, resilient and compassionate individuals.
            </p>
          </div>
        </div>
      </section>

      <section className="wellbeing-grid-section">
        <div className="container">
          <div className="wb-grid">
            {sections.map((sec, idx) => (
              <div key={idx} className="wb-card" id={sec.title.includes("Mentor") ? "mentor-mentee" : sec.title.includes("Life") ? "life-skills" : undefined}>
                <div className="wb-card-icon">{sec.icon}</div>
                <h3 className="wb-card-title">{sec.title}</h3>
                <p className="wb-card-desc">{sec.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Counselling Team Highlight */}
      <section className="counsellor-section" id="counselling-team">
        <div className="container">
          <div className="counsellor-box">
            <h2>Meet Our Wellness & Counselling Team</h2>
            <p>Our dedicated wellness and counselling team provides expert guidance to support emotional health, mindfulness and personal development for both learners and parents.</p>
            
            <div className="counsellor-profiles">
              {counsellors.map((c, idx) => (
                <div 
                  key={idx} 
                  className="counsellor-profile clickable-card"
                  onClick={() => setSelectedLightbox({
                    title: c.name,
                    subtitle: c.role,
                    badge: c.badge,
                    image: c.image,
                    fallback: c.fallback,
                    desc: c.desc
                  })}
                  role="button"
                  tabIndex={0}
                  aria-label={c.image ? `View photo and profile of ${c.name}` : `View profile of ${c.name}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      setSelectedLightbox({
                        title: c.name,
                        subtitle: c.role,
                        badge: c.badge,
                        image: c.image,
                        fallback: c.fallback,
                        desc: c.desc
                      })
                    }
                  }}
                >
                  <div className={`counsellor-img-wrap ${!c.image ? 'counsellor-img-wrap--initials' : ''}`}>
                    {c.image ? (
                      <>
                        <img 
                          src={c.image} 
                          alt={c.name} 
                          className="counsellor-img"
                          style={{ objectFit: 'cover' }}
                          onError={(e) => {
                            if (c.fallback && e.currentTarget.src !== c.fallback) {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = c.fallback;
                            }
                          }}
                        />
                        <div className="counsellor-img-overlay">
                          <span className="counsellor-zoom-icon">🔍</span>
                        </div>
                      </>
                    ) : (
                      <span className="counsellor-initials" aria-hidden="true">
                        {getInitials(c.name)}
                      </span>
                    )}
                  </div>
                  <h4>{c.name}</h4>
                  <span className="counsellor-click-hint">
                    {c.image ? 'Click to Enlarge Photo' : 'View Profile'}
                  </span>
                </div>
              ))}
            </div>

            <div className="counsellor-gallery">
              {sessionGalleries.map((s, idx) => (
                <div 
                  key={idx} 
                  className="cg-item clickable-card"
                  onClick={() => openSessionLightbox(s)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Enlarge photo: ${s.title}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') openSessionLightbox(s)
                  }}
                >
                  <div className="cg-img-wrap">
                    {s.images ? (
                      /* ── Rotating image slideshow ── */
                      <div className="cg-rotating-container">
                        {s.images.map((imgSrc, imgIdx) => (
                          <img
                            key={imgIdx}
                            src={imgSrc}
                            alt={`${s.title} ${imgIdx + 1}`}
                            className={`cg-img cg-rotating-img ${imgIdx === rotatingIdx ? 'cg-active' : ''}`}
                            loading="lazy"
                            onError={(e) => {
                              if (s.fallback && e.currentTarget.src !== s.fallback) {
                                e.currentTarget.onerror = null;
                                e.currentTarget.src = s.fallback;
                              }
                            }}
                          />
                        ))}
                        {/* Dot indicators */}
                        <div className="cg-dots">
                          {s.images.map((_, dotIdx) => (
                            <span
                              key={dotIdx}
                              className={`cg-dot ${dotIdx === rotatingIdx ? 'cg-dot-active' : ''}`}
                            />
                          ))}
                        </div>
                      </div>
                    ) : (
                      /* ── Static single image ── */
                      <img 
                        src={s.image} 
                        alt={s.title} 
                        className="cg-img" 
                        onError={(e) => {
                          if (s.fallback && e.currentTarget.src !== s.fallback) {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = s.fallback;
                          }
                        }}
                      />
                    )}
                    <div className="cg-img-overlay">
                      <span className="cg-zoom-badge">🔍 Click to Enlarge</span>
                    </div>
                  </div>
                  <div className="cg-item-content">
                    <span className="cg-tag-pill">{s.tag}</span>
                  </div>
                </div>
              ))}
            </div>

            <Link to="/contact" className="btn-primary-ahws" style={{ marginTop: '30px' }}>Reach Out for Support</Link>
          </div>
        </div>
      </section>

      {/* ── Counselling & Parent Support ── */}
      <section className="counselling-section" id="counselling">
        <div className="container">
          <h2 className="section-title">Counselling &amp; Parent Support</h2>
          <div className="divider-line" />
          <p className="counselling-intro">
            In today's fast-paced world, the need for counselling and emotional support for children is growing significantly. Academic pressure, peer influence and digital exposure can affect a child's confidence, emotional health and overall development. At AHWS, we believe a child's life is a triangle, with the child at the centre, the parents on one side, the school on the other and family values as the base.
          </p>
          <div className="counselling-grid">
            <div className="counselling-profile-card">
              <h3>Dr. Rashmi Bajaj Singh</h3>
              <p className="counsellor-title">School Counsellor &amp; Parental Coach</p>
              <p className="counsellor-exp">📅 28+ Years of Experience in Education &amp; Guidance</p>
              <p className="counsellor-bio">A dedicated counsellor and parental coach supporting our learners' emotional and holistic development. Dr. Singh provides individual and group counselling sessions, storytelling activities and life-skill programmes.</p>
            </div>
            <div className="counselling-services">
              <div className="counselling-services-col">
                <h4>🧒 How We Help Learners</h4>
                <ul>
                  <li>✓ Understand and positively express their feelings</li>
                  <li>✓ Build empathy and emotional resilience</li>
                  <li>✓ Manage emotions, anger and behaviour challenges</li>
                  <li>✓ Boost confidence and foster healthy relationships</li>
                  <li>✓ Storytelling and life-skill activities</li>
                </ul>
              </div>
              <div className="counselling-services-col">
                <h4>👨‍👩‍👧 Parent Enrichment Workshops</h4>
                <ul>
                  <li>✓ Concentration &amp; learning challenges</li>
                  <li>✓ Concerns about screen time</li>
                  <li>✓ Behavioural or emotional difficulties</li>
                  <li>✓ Self-confidence and self-esteem</li>
                  <li>✓ Parent-child communication</li>
                  <li>✓ Confidence and adjustment support</li>
                </ul>
              </div>
            </div>
            <div className="counselling-appointment">
              <div className="appointment-icon">📋</div>
              <h4>How to Book an Appointment</h4>
              <p>Parents who wish to meet the counsellor may collect the <strong>Counselling Appointment Form</strong> from the school reception or download it from our website. Submit the completed form at the reception desk and we'll schedule your session.</p>
              <div style={{ margin: '16px 0' }}>
                <a href="./documents%20website/Enquiry%20form%20-AHWS%20FINAL.pdf" target="_blank" rel="noopener noreferrer" className="acad-download-btn" style={{ background: 'linear-gradient(135deg, var(--secondary), var(--accent))', color: 'var(--primary)', fontWeight: '800', display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '10px 22px', borderRadius: '50px' }}>
                  📥 Download Form
                </a>
              </div>
              <p className="counselling-tagline">Together, let's build emotionally strong, confident and happy children &amp; families.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── High-Definition Lightbox Modal ── */}
      {selectedLightbox && (
        <div className="wb-lightbox-backdrop" onClick={() => setSelectedLightbox(null)}>
          <div 
            className="wb-lightbox-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={selectedLightbox.title}
          >
            <button 
              type="button" 
              className="wb-lightbox-close" 
              onClick={() => setSelectedLightbox(null)}
              aria-label="Close preview"
            >
              ✕
            </button>
            <div className="wb-lightbox-img-wrap">
              {selectedLightbox.images ? (
                /* ── Multi-image lightbox with prev/next ── */
                <>
                  <img 
                    src={selectedLightbox.images[lightboxImgIdx]} 
                    alt={`${selectedLightbox.title} ${lightboxImgIdx + 1}`} 
                    className="wb-lightbox-img"
                    onError={(e) => {
                      if (selectedLightbox.fallback && e.currentTarget.src !== selectedLightbox.fallback) {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = selectedLightbox.fallback;
                      }
                    }}
                  />
                  <button
                    type="button"
                    className="wb-lightbox-nav wb-lightbox-prev"
                    onClick={() => setLightboxImgIdx(prev => (prev - 1 + selectedLightbox.images.length) % selectedLightbox.images.length)}
                    aria-label="Previous photo"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    className="wb-lightbox-nav wb-lightbox-next"
                    onClick={() => setLightboxImgIdx(prev => (prev + 1) % selectedLightbox.images.length)}
                    aria-label="Next photo"
                  >
                    ›
                  </button>
                  <div className="wb-lightbox-counter">
                    {lightboxImgIdx + 1} / {selectedLightbox.images.length}
                  </div>
                </>
              ) : selectedLightbox.image ? (
                /* ── Single image lightbox ── */
                <img 
                  src={selectedLightbox.image} 
                  alt={selectedLightbox.title} 
                  className="wb-lightbox-img"
                  onError={(e) => {
                    if (selectedLightbox.fallback && e.currentTarget.src !== selectedLightbox.fallback) {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = selectedLightbox.fallback;
                    }
                  }}
                />
              ) : (
                <div className="wb-lightbox-initials-wrap">
                  <div className="wb-lightbox-initials" aria-hidden="true">
                    {getInitials(selectedLightbox.title)}
                  </div>
                </div>
              )}
            </div>
            <div className="wb-lightbox-details">
              <span className="wb-lightbox-badge">{selectedLightbox.badge || selectedLightbox.subtitle}</span>
              <h3>{selectedLightbox.title}</h3>
              {selectedLightbox.desc && <p className="wb-lightbox-desc">{selectedLightbox.desc}</p>}
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

