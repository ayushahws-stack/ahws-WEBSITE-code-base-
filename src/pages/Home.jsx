import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { CampusVisitModal } from '../components/CampusVisitCTA'
import '../components/CampusVisitCTA.css'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import './Home.css'
import Popup from '../components/Popup'


/* ── Feature Card with Bullet Points ── */
function FeatureCard({ icon, title, description, points = [], delay }) {
  return (
    <div
      className="feature-card"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="feature-icon-wrap">
        {typeof icon === 'string' && (icon.startsWith('http') || icon.startsWith('./')) ? (
          <img src={icon} alt={title} className="feature-icon" loading="lazy" />
        ) : (
          <span className="feature-icon-emoji">{icon}</span>
        )}
      </div>
      <h3 className="feature-title">{title}</h3>
      <p className="feature-desc">{description}</p>
      {points.length > 0 && (
        <ul className="feature-bullets">
          {points.map((pt, idx) => (
            <li key={idx}>
              <span className="bullet-star">✦</span>
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/* ── Desk Card ── */


/* ── Flippable Infrastructure Card ── */
function FlippableInfraCard({ item }) {
  const [isFlipped, setIsFlipped] = useState(false)
  const [imgIdx, setImgIdx] = useState(0)
  const gallery = item.images && item.images.length > 0 ? item.images : [item.image]

  useEffect(() => {
    if (!isFlipped || gallery.length <= 1) return
    const timer = setTimeout(() => {
      setImgIdx((prev) => (prev + 1) % gallery.length)
    }, 3200)
    return () => clearTimeout(timer)
  }, [isFlipped, gallery.length, imgIdx])

  const activeSrc = gallery[imgIdx % gallery.length]

  return (
    <div className={`infra-flip-card ${isFlipped ? 'is-flipped' : ''}`}>
      <div className="infra-flip-inner">
        {/* Front: Info Card */}
        <div className="infra-flip-front infra-card">
          <div className="infra-icon">{item.icon}</div>
          <h3>{item.title}</h3>
          <p>{item.desc}</p>
          <button
            className="flip-hint flip-btn"
            onClick={() => setIsFlipped(true)}
            aria-label={`View photo of ${item.title}`}
          >
            📸 Click for Photo
          </button>
        </div>

        {/* Back: Photo */}
        <div className="infra-flip-back">
          <img 
            src={activeSrc} 
            alt={item.title} 
            className="infra-back-img" 
            loading="lazy" 
            onError={(e) => {
              if (item.fallback && e.currentTarget.src !== item.fallback) {
                e.currentTarget.onerror = null;
                e.currentTarget.src = item.fallback;
              }
            }}
          />
          {gallery.length > 1 && (
            <>
              <button
                type="button"
                className="infra-slide-btn prev"
                onClick={(e) => {
                  e.stopPropagation();
                  setImgIdx((prev) => (prev - 1 + gallery.length) % gallery.length);
                }}
                aria-label={`Previous ${item.title} photo`}
              >
                ‹
              </button>
              <button
                type="button"
                className="infra-slide-btn next"
                onClick={(e) => {
                  e.stopPropagation();
                  setImgIdx((prev) => (prev + 1) % gallery.length);
                }}
                aria-label={`Next ${item.title} photo`}
              >
                ›
              </button>
              <div className="infra-slide-dots" onClick={(e) => e.stopPropagation()}>
                {gallery.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`infra-slide-dot ${idx === imgIdx % gallery.length ? 'active' : ''}`}
                    onClick={() => setImgIdx(idx)}
                    aria-label={`Show ${item.title} photo ${idx + 1}`}
                  />
                ))}
              </div>
            </>
          )}
          <div className="infra-back-overlay">
            <h4>{item.title}</h4>
            <button
              className="flip-hint-back flip-btn"
              onClick={() => setIsFlipped(false)}
              aria-label={`View info about ${item.title}`}
            >
              ℹ️ Click for Info
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ✨ Bento Card ✨ */
function BentoCard({ item }) {
  return (
    <div
      className={`bento-card ${item.hero ? 'bento-hero' : ''} ${item.fullWidth ? 'bento-full' : ''}`}
    >
      <div className="bento-icon-wrap">
        {typeof item.icon === 'string' && (item.icon.includes('/') || item.icon.includes('.')) ? (
          <img src={item.icon} alt={item.title} loading="lazy" />
        ) : (
          <span className="bento-icon-glyph" role="img" aria-label={item.title}>{item.icon}</span>
        )}
      </div>
      <div className="bento-text">
        <h4 className="bento-title">{item.title}</h4>
        <p className="bento-tagline">{item.tagline}</p>
        {item.desc && <p className="bento-desc">{item.desc}</p>}
      </div>
    </div>
  )
}

const dayTimeline = [
  {
    time: "01",
    title: "Warm Welcome",
    desc: "Children are greeted with smiles and hugs, ensuring a smooth, safe transition from home to school.",
    icon: "🤗"
  },
  {
    time: "02",
    title: "Blessings & Values",
    desc: "The day begins spiritually with seeking blessings from Maa Saraswati to instil gratitude.",
    icon: "🙏"
  },
  {
    time: "03",
    title: "Fruit Break",
    desc: "Prioritising health and nutrition, children enjoy seasonal fruits.",
    icon: "🍎"
  },
  {
    time: "04",
    title: "Circle Time",
    desc: "A safe space for sharing thoughts, memories and giggles, helping to align their bodies and souls.",
    icon: "💬"
  },
  {
    time: "05",
    title: "Concept Introduction",
    desc: "Concepts taught through hands-on MI mapping tools, interactive panels and our Edutainment Wall.",
    icon: "💡"
  },
  {
    time: "06",
    title: "Nourish Room",
    desc: "Nutritious meals served in a community setting to teach sharing, caring and equality.",
    icon: "🥗"
  },
  {
    time: "07",
    title: "Learning by Exploring",
    desc: "Curricular activities such as Robotics, Taekwondo, Theatre, Music, Art and Dance provide students with opportunities to explore their interests, discover their talents and develop essential life skills.",
    icon: "🎨"
  },
  {
    time: "08",
    title: "Dispersal",
    desc: "The day concludes safely with transitions to school transport supervised by dedicated nannies.",
    icon: "🚌"
  }
];

export default function Home() {
  const [showPopup, setShowPopup] = useState(false)
  const [showEnquiryModal, setShowEnquiryModal] = useState(false)
  const [showTourModal, setShowTourModal] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const [isPlaying, setIsPlaying] = useState(true)
  const [activeVideoTestimonial, setActiveVideoTestimonial] = useState(null)
  const heroVideoRef = useRef(null)

  const toggleMute = () => {
    if (heroVideoRef.current) {
      heroVideoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const togglePlay = () => {
    if (heroVideoRef.current) {
      if (isPlaying) {
        heroVideoRef.current.pause()
      } else {
        heroVideoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }


  const features = [
    {
      icon: '📚',
      title: 'Strong Academic Foundations',
      description: 'CBSE curriculum aligned with NEP-2020 and NCF-2023, ensuring conceptual clarity and academic excellence at every stage.',
      bgGradient: 'linear-gradient(135deg, #0b2545 0%, #134074 100%)',
      points: [
        'In-House SPROUT Curriculum Framework',
        'Concept-First Mastery-Based Learning',
        'Speak-O-Pen Interactive Language Technology',
        'Consistently Strong CBSE Board Results'
      ]
    },
    {
      icon: '🌱',
      title: 'Learning Beyond the Textbook',
      description: 'Experiential and inquiry-based learning through hands-on DIY kits, field trips and real-world project discovery.',
      bgGradient: 'linear-gradient(135deg, #004d40 0%, #00695c 100%)',
      points: [
        'SILK Take-Home Activity Kits',
        'Educational Excursions & Nature Walks',
        'Cross-Curricular Thematic Projects',
        'Curiosity-Driven Lab Experiments'
      ]
    },
    {
      icon: '💡',
      title: 'Competency & Skills Development',
      description: <>Fostering 21<sup>st</sup> century 5C skills: Critical Thinking, Creativity, Collaboration, Communication and Citizenship.</>,
      bgGradient: 'linear-gradient(135deg, #b71c1c 0%, #c62828 100%)',
      points: [
        'Decode Startup Entrepreneurship Programme',
        'Kaushal Vikas Practical Skill Training',
        'WordsWorth Digital Language Lab',
        'Public Speaking & Leadership Workshops'
      ]
    },
    {
      icon: '💻',
      title: 'Technology with Purpose',
      description: 'Smart 3D classrooms, AI & robotics lab and digital tools designed to deepen understanding.',
      bgGradient: 'linear-gradient(135deg, #1A237E 0%, #283593 100%)',
      points: [
        'HD Interactive Panels in Every Classroom',
        'Coding, Sensors & Microcontroller Projects',
        'Edutainment Wall Interactive Learning',
        '360° Real-Time Parent Mobile App Access'
      ]
    },
    {
      icon: '🏆',
      title: 'Sports, Arts, Theatre & Well-being',
      description: 'Comprehensive 9-sport portfolio, dedicated visual & performing arts studios and holistic physical wellness programmes.',
      bgGradient: 'linear-gradient(135deg, #E65100 0%, #EF6C00 100%)',
      points: [
        'Pickleball, Cricket, Taekwondo & Athletics',
        'Visual & Performing Arts, Music & Theatre Studio',
        'Zonal & National Level Competition Platform',
        'Certified Coaches & Annual Tejas Sports Meet'
      ]
    },
    {
      icon: '🤝',
      title: 'Personalised Guidance & Mentoring',
      description: 'Dedicated learner counselling, career guidance and mentor-mentee support so every child thrives.',
      bgGradient: 'linear-gradient(135deg, #4a148c 0%, #7b1fa2 100%)',
      points: [
        'In-House Professional Child Counselling',
        'Individual Academic & Emotional Support',
        'Stream Selection & Career Guidance',
        'Strong Parent-Educator Partnership Programme'
      ]
    },
  ]

  const uniquenessData = [
    {
      icon: './new images/logos and icons/Sprout logo.png',
      title: 'SPROUT Curriculum',
      tagline: 'Our exclusive in-house curriculum aligned with NEP-2020',
      desc: 'Our signature in-house SPROUT curriculum integrates scholastic and co-scholastic pedagogies, life skills, value education, critical thinking and future-ready abilities, aligned with NEP-2020, NCF-2023 and the NIPUN Bharat Mission.',
      hero: true,
    },
    {
      icon: './new images/edutanment wall/Edutanment wall.jpeg',
      title: 'Edutainment Wall',
      tagline: 'Immersive learning wall transforming corridors into engaging spaces.',
    },
    {
      icon: './new images/logos and icons/Speak-O-Pen.png',
      title: 'Speak-O-Pen',
      tagline: 'Smart phonics-enabled audio tools for pronunciation and language mastery.',
    },
    {
      icon: '🖥️',
      title: 'AI-Powered Smart Classrooms',
      tagline: 'Interactive classrooms with immersive 3D learning experiences.',
    },
    {
      icon: '🤖',
      title: 'AI and Robotics Lab',
      tagline: 'Hands-on STEAM learning with real robotic kits and programming.',
    },
    {
      icon: './new images/logos and icons/Home.jpeg',
      title: '360° Mobile App',
      tagline: 'Complete Parent & School Automation',
      desc: 'All-in-one automation solution with role-customised portals, LMS, virtual classrooms, real-time progress and attendance reports, digital content and online fee payment.',
    },
    {
      icon: '🎭',
      title: 'Visual & Performing Arts',
      tagline: 'Creative & Artistic Excellence',
      desc: 'Theatre, dance, music and art by professional coaches and stage exposure.',
    },
    {
      icon: '🏅',
      title: '9-Sport Portfolio',
      tagline: 'Comprehensive Athletics Infrastructure',
      desc: 'Pickleball, Cricket, Football, Badminton, Tennis, Basketball, Volleyball, Taekwondo & Chess, with dedicated coaching and professional athletic infrastructure for all-round physical excellence.',
      hero: true,
      fullWidth: true,
    },
  ]

  const infraItems = [
    { 
      title: 'Smart Classrooms', 
      icon: '💻', 
      desc: 'Interactive digital boards, ergonomic seating and 3D digital learning tools.',
      image: './new images/Smart class/Interactive Panel.JPG',
      fallback: './new images/Smart class/Smart_Classroom_3D_Modes_24MP.jpeg'
    },
    { 
      title: 'Science Laboratories', 
      icon: '🔬', 
      desc: 'Fully equipped physics, chemistry, composite and biology labs with advanced safety features.',
      image: './new images/composit lab/Science.JPG',
      fallback: './new images/composit lab/Science.JPG'
    },
    { 
      title: 'Robotics Lab', 
      icon: '🤖', 
      desc: 'Hands-on robotics kits and coding tools for designing, building and programming practical robots.',
      image: './new images/robotics/Robotics 1.jpeg',
      fallback: './new images/robotics/Robotics 2.jpeg'
    },
    { 
      title: 'Library', 
      icon: '📚', 
      desc: 'A vast collection of academic books, journals, fiction and digital resources.',
      image: './new images/Library/IMG-20260712-WA0224.jpg',
      fallback: './new images/Library/library 1.jpeg'
    },
    { 
      title: 'Sports', 
      icon: '🏅', 
      desc: 'Pickleball court, basketball court, football field and cricket.',
      image: './new images/Sports/Chess/Chess Match Focus.JPG',
      images: [
        './new images/Sports/Chess/Chess Match Focus.JPG',
        './new images/Sports/Cricket/Cricket Batting Stance.JPG',
        './new images/Sports/other/relay race.jpeg',
        './new images/Sports/Pickleball/Pickleball.jpeg',
        './new images/Sports/Taekwondo/Taekwondo Side Stance.JPG',
        './new images/Sports/Badminton/Badminton Serve Ready.JPG'
      ],
      fallback: './new images/Sports/Basketball/Basketball Court Players.JPG'
    },
    { 
      title: 'Art & Music Studios', 
      icon: '🎨', 
      desc: 'Dedicated spaces for painting, sculpture, classical music and dance.',
      image: './new images/music/music choir.jpeg',
      images: [
        './new images/music/music choir.jpeg',
        './new images/Art/fav/Kid making art.jpeg',
        './new images/Thater/DSC_0254.JPG'
      ],
      fallback: './new images/Art/fav/IMG_8588.jpg'
    },
  ]

  const videoTestimonials = [
    {
      id: 1,
      title: 'Nurturing Environment & Foundational Growth',
      category: 'Parent Experience',
      duration: '0:29',
      speaker: 'AHWS Parent Community',
      youtubeId: 'l4U246_1EXg',
      src: './images/new%20AHWS%20Website%20Photos/Home/Testimonials/20260324_095112 (1).mp4',
      highlight: 'Warm atmosphere, personalised care and foundational excellence.'
    },
    {
      id: 2,
      title: 'Confidence & Communication in Early Years',
      category: 'Parent Testimonial',
      duration: '0:18',
      speaker: 'Primary Wing Parent',
      youtubeId: 'bE4JHoZbJl0',
      src: './images/new%20AHWS%20Website%20Photos/Home/Testimonials/20260324_095326.mp4',
      highlight: 'Rapid improvement in spoken expression and social confidence.'
    },
    {
      id: 3,
      title: 'Holistic Academic & Co-Curricular Balance',
      category: 'Parent Review',
      duration: '0:22',
      speaker: 'AHWS Parent Feedback',
      youtubeId: 'Cl6OWcZ0phc',
      src: './images/new%20AHWS%20Website%20Photos/Home/Testimonials/20260324_095911.mp4',
      highlight: 'Equal focus on academic rigour, sports and arts development.'
    },
    {
      id: 4,
      title: 'Care, Safety & Faculty Dedication',
      category: 'Parent Feedback',
      duration: '0:23',
      speaker: 'Early Childhood Parent',
      youtubeId: 'vCmW2C53S8s',
      src: './images/new%20AHWS%20Website%20Photos/Home/Testimonials/20260324_111900.mp4',
      highlight: 'Safe campus environment, attentive educators and caring mentorship.'
    },
    {
      id: 5,
      title: 'Transformative Learning Experience',
      category: 'Parent Perspective',
      duration: '0:30',
      speaker: 'Middle Wing Parent',
      youtubeId: 'mqET9cpzXFo',
      src: './images/new%20AHWS%20Website%20Photos/Home/Testimonials/20260324_112138.mp4',
      highlight: 'Hands-on practical projects that make children truly love school.'
    },
    {
      id: 6,
      title: 'Learner Growth, Values & Mentorship',
      category: 'Parent Experience',
      duration: '0:44',
      speaker: 'AHWS Parent Community',
      youtubeId: 'RZt2xw9BJW0',
      src: './images/new%20AHWS%20Website%20Photos/Home/Testimonials/20260324_112451.mp4',
      highlight: 'Inculcating core moral values, discipline and compassionate outlook.'
    },
    {
      id: 7,
      title: 'Comprehensive Development & Community',
      category: 'Parent Testimonial',
      duration: '0:51',
      speaker: 'Senior Wing Parent',
      youtubeId: '38Sh-4oAPl8',
      src: './images/new%20AHWS%20Website%20Photos/Home/Testimonials/20260324_113037.mp4',
      highlight: '360° holistic growth shaping children into well-rounded leaders.'
    }
  ]

  const galleryImages = [
    { src: './new images/composit lab/Science.JPG', fallback: './new images/composit lab/Composit Lab 1.JPG', alt: 'Science Lab', title: 'Science Laboratory' },
    { src: './new images/robotics/Robotics 1.jpeg', fallback: './new images/robotics/Robotics 2.jpeg', alt: 'Robotics Lab', title: 'Robotics & AI Innovation Lab' },
    { src: './new images/School/Campus/624A2934.jpg', fallback: './new images/School/Green campus.png', alt: 'Green Campus', title: 'Lush Green Campus' },
    { src: './new images/Library/IMG-20260712-WA0224.jpg', fallback: './new images/Library/library 1.jpeg', alt: 'Library', title: 'Library & Resource Centre' },
    { src: './new images/Smart class/Interactive Panel.JPG', fallback: './new images/Smart class/Smart_Classroom_3D_Modes_24MP.jpeg', alt: 'Classroom', title: 'Smart Classrooms' },
    { src: './new images/Sports/Basketball/Basketball Court Players.JPG', fallback: './new images/Sports/other/Outdoor Sports Court.JPG', alt: 'Sports Ground', title: 'Sports & Athletics Facilities' },
  ]

  return (
    <main className="home-page">
      <h1 className="sr-only">Academic Heights World School (AHWS) | CBSE School in Pitampura, Delhi</h1>
      {/* ── Hero Section ── */}
      <section className="hero-section">
        <div className="hero-split-container">
          {/* Left Column: Video (~40-45% width) */}
          <div className="hero-video-col">
            <div className="hero-video-wrap">
              <video
                ref={heroVideoRef}
                className="hero-video"
                title="Academic Heights World School Campus Life"
                aria-label="Montage video showing learners and campus facilities at Academic Heights World School"
                autoPlay
                muted={isMuted}
                loop
                playsInline
                poster="./new images/School/AHWS.png"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              >
                <source src="https://ahws.edu.in/images/world-school.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className="hero-video-controls-overlay">
                <button 
                  type="button" 
                  className="video-control-btn" 
                  onClick={togglePlay}
                  title={isPlaying ? "Pause Video" : "Play Video"}
                >
                  {isPlaying ? '⏸️ Pause' : '▶️ Play'}
                </button>
                <button 
                  type="button" 
                  className="video-control-btn" 
                  onClick={toggleMute}
                  title={isMuted ? "Unmute Audio" : "Mute Audio"}
                >
                  {isMuted ? '🔇 Unmute Sound' : '🔊 Sound On'}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Text & CTA (~40-50% width) */}
          <div className="hero-content-col">
            <div className="hero-badge">
              Learn • Explore • Lead • Thrive
            </div>
            <h1 className="hero-main-title">
              Choosing the right school is one of the most important decision
            </h1>
            <p className="hero-description">
              At Academic Heights World School, we nurture curious, confident and grounded learners through conceptual, experiential and competency-based education.
            </p>
            <div className="hero-cta-group">
              <button 
                type="button" 
                className="btn-hero-enquiry" 
                onClick={() => setShowEnquiryModal(true)}
                aria-label="Open Quick Enquiry Form"
              >
                <svg className="btn-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
                <span>Quick Enquiry</span>
                <svg className="btn-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
              <Link 
                to="/facilities" 
                className="btn-hero-secondary"
              >
                <svg className="btn-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 21h18M3 7v14M21 7v14M6 7V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v3M9 10h.01M15 10h.01M9 14h.01M15 14h.01M9 18h.01M15 18h.01"/>
                </svg>
                <span>Explore Facilities</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Infrastructure / World-Class Facilities ── */}
      <section className="infra-section" id="facilities">
        <div className="container">
          <h2 className="section-title">World-Class Facilities</h2>
          <div className="divider-line" />
          <div className="infra-vt-banner">
            <div className="infra-vt-inner">
              <div className="infra-vt-tag">
                <span className="pulse-dot" />
                <strong>360° Virtual Tour</strong> (Now Live!)
              </div>
              <p>Experience an immersive digital walkthrough of our campus, smart classrooms, robotics labs and athletic arena from home.</p>
              <div className="infra-vt-preview-wrap">
                <iframe
                  src="https://ahwschool.dharamgraphics.in/"
                  title="Academic Heights World School 360° Virtual Tour Preview"
                  className="infra-vt-iframe"
                  loading="lazy"
                  allowFullScreen
                  allow="xr-spatial-tracking; gyroscope; accelerometer; fullscreen"
                />
              </div>
              <div className="infra-vt-actions">
                <a href="https://ahwschool.dharamgraphics.in/" target="_blank" rel="noopener noreferrer" className="infra-vt-link infra-vt-link-primary">Launch 360° Virtual Tour ↗</a>
                <Link to="/facilities" className="infra-vt-link">Explore All Facilities →</Link>
              </div>
            </div>
          </div>
          <p className="infra-intro">
            At Academic Heights World School, we believe that the right environment is crucial for effective learning.
            Our campus is thoughtfully designed to provide learners with state-of-the-art facilities that cater to
            academic, athletic and artistic pursuits.
          </p>
          <div className="infra-grid">
            {infraItems.map((item, i) => (
              <FlippableInfraCard key={i} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Unified Foundation & Experience Section (Trust Metrics + Campus Visit CTA + Mission, Vision & Values) ── */}
      <section className="unified-foundation-section" id="foundation">
        <div className="container">
          {/* 1. Trust Metrics Strip */}
          <div className="unified-trust-bar">
            <div className="trust-strip-grid">
              <div className="trust-item">
                <span className="trust-number">CBSE</span>
                <span className="trust-label">Affiliated #2730105</span>
              </div>
              <div className="trust-item">
                <span className="trust-number">150+</span>
                <span className="trust-label">CCTV Cameras</span>
              </div>
              <div className="trust-item">
                <span className="trust-number">6,000+</span>
                <span className="trust-label">Library Books</span>
              </div>
              <div className="trust-item">
                <span className="trust-number">9</span>
                <span className="trust-label">Sports Offered</span>
              </div>
              <div className="trust-item">
                <span className="trust-number">100%</span>
                <span className="trust-label">CBSE Pass Rate</span>
              </div>
              <div className="trust-item">
                <span className="trust-number">50+</span>
                <span className="trust-label">Awards Won</span>
              </div>
            </div>
          </div>

          {/* 2. Campus Visit Invitation */}
          <div className="unified-visit-box">
            <h2 className="unified-visit-title">Experience AHWS Firsthand</h2>
            <p className="unified-visit-desc">
              Walk through our smart classrooms, science labs and world-class sports arena. See where your child will learn, explore and thrive.
            </p>
            <button
              type="button"
              className="btn-primary-cv"
              onClick={() => setShowTourModal(true)}
              aria-label="Book a Campus Visit"
            >
              📅 Book a Campus Visit
            </button>
          </div>

          {/* 3. Vision, Mission & Values */}
          <div className="mv-grid">
            <div className="mv-card">
              <div className="mv-icon">🔭</div>
              <h3>Our Vision</h3>
              <p>To be the leading educational institution in India, recognised for nurturing innovative thinkers, ethical leaders and lifelong learners through cutting-edge technology, holistic development and academic excellence.</p>
            </div>
            <div className="mv-card">
              <div className="mv-icon">🎯</div>
              <h3>Our Mission</h3>
              <p>To provide a world-class education that empowers learners with knowledge, skills and values to excel academically and become compassionate, responsible global citizens who contribute meaningfully to society.</p>
            </div>
            <div className="mv-card">
              <div className="mv-icon">💎</div>
              <h3>Our Values</h3>
              <p>Integrity, compassion, collaboration, innovation and excellence: these core values guide every aspect of our educational approach, shaping learners into well-rounded individuals ready for tomorrow's challenges.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Empowering Section (Why Join AHWS) ── */}
      <section className="empowering-section" id="why-join">
        <div className="container">
          <h2 className="section-title">Why Choose Academic Heights World School?</h2>
          <div className="divider-line" />
          <div className="features-grid">
            {features.map((f, i) => (
              <FeatureCard key={f.title} {...f} delay={i * 150} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Uniqueness Defined ── */}
      <section className="uniqueness-section" id="uniqueness">
        <div className="container">
          <h2 className="section-title">UNIQUENESS DEFINED</h2>
          <p className="uniqueness-subtitle">What sets Academic Heights World School apart: 8 pillars of educational excellence.</p>
          <div className="divider-line" />
          <div className="bento-grid">
            {uniquenessData.map((item, i) => (
              <BentoCard key={i} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* 📸📸 A Day at AHWS Timeline 📸📸 */}
      <section className="timeline-section" id="day-at-ahws">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">A Day at AHWS</h2>
            <div className="divider-line" />
            <p className="section-subtitle">Experience the holistic journey of a young learner from welcoming arrivals to dispersal.</p>
          </div>
          <div className="timeline-wrapper">
            {dayTimeline.map((item, index) => (
              <div key={index} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
                <div className="timeline-content fadeInUp" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="timeline-icon">{item.icon}</div>
                  <div className="timeline-text">
                    <span className="timeline-time">Step {item.time}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Voices of AHWS — Parent & Student Video Testimonials ── */}
      <section className="testimonials-video-section" id="testimonials">
        <div className="container">
          <div className="section-header">
            <div className="section-badge-pill">💬 HEAR FROM OUR PARENTS</div>
            <h2 className="section-title">Voices of Academic Heights</h2>
            <div className="divider-line" />
            <p className="section-subtitle">
              Authentic stories, heartfelt experiences and firsthand impressions shared by parents and learners from our campus community.
            </p>
          </div>

          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: true }}
            spaceBetween={24}
            breakpoints={{
              0: { slidesPerView: 1 },
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="video-testimonials-swiper"
          >
            {videoTestimonials.map((vt) => (
              <SwiperSlide key={vt.id}>
                <div 
                  className="video-testimonial-card"
                  onClick={() => setActiveVideoTestimonial(vt)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Watch testimonial: ${vt.title}`}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setActiveVideoTestimonial(vt); }}
                >
                  <div className="vt-video-thumb-wrap">
                    {vt.youtubeId ? (
                      <img
                        src={`https://img.youtube.com/vi/${vt.youtubeId}/hqdefault.jpg`}
                        alt={vt.title}
                        className="vt-thumb-video"
                        style={{ objectFit: 'cover' }}
                      />
                    ) : (
                      <video
                      src={`${vt.src}#t=0.5`}
                      preload="metadata"
                      muted
                      playsInline
                      className="vt-thumb-video"
                    />
                    )}
                    <div className="vt-thumb-overlay">
                      <div className="vt-play-icon-glow">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                          <polygon points="5 3 19 12 5 21 5 3" />
                        </svg>
                      </div>
                      <span className="vt-duration-badge">⏱ {vt.duration}</span>
                      <span className="vt-category-tag">{vt.category}</span>
                    </div>
                  </div>
                  <div className="vt-card-info">
                    <h4 className="vt-title">{vt.title}</h4>
                    <p className="vt-highlight">"{vt.highlight}"</p>
                    <div className="vt-footer">
                      <span className="vt-speaker">{vt.speaker}</span>
                      <span className="vt-cta-text">Watch Video ▶</span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* 📸📸 Campus Gallery 📸📸 */}
      <section className="gallery-section">
        <div className="container">
          <h2 className="section-title" id="gallery-preview">Life at AHWS - Campus Gallery</h2>
          <div className="divider-line" />
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            loop
            spaceBetween={24}
            breakpoints={{
              0: { slidesPerView: 1 },
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="gallery-swiper"
          >
            {galleryImages.map((item, i) => (
              <SwiperSlide key={i}>
                <div className="gallery-item">
                  <img 
                    src={item.src} 
                    alt={item.alt} 
                    loading="lazy" 
                    onError={(e) => {
                      if (item.fallback && e.currentTarget.src !== item.fallback) {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = item.fallback;
                      }
                    }}
                  />
                  <div className="gallery-overlay">
                    <h4>{item.title}</h4>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      <Popup 
        isOpen={showPopup} 
        onClose={() => setShowPopup(false)}
        title="We're Thrilled to Connect!"
        message="Your enquiry has been successfully submitted. Our admissions counsellors will be in touch with you very soon to answer all your questions."
        buttonText="Done"
      />

      {/* ── Quick Enquiry Modal ── */}
      {showEnquiryModal && (
        <div className="enquiry-modal-backdrop" onClick={() => setShowEnquiryModal(false)}>
          <div 
            className="enquiry-modal-content" 
            onClick={(e) => e.stopPropagation()}
            role="dialog" 
            aria-modal="true" 
            aria-labelledby="enquiry-modal-title"
          >
            <button 
              type="button" 
              className="enquiry-modal-close" 
              onClick={() => setShowEnquiryModal(false)}
              aria-label="Close enquiry form"
            >
              ✕
            </button>
            <div className="enquiry-modal-header">
              <span className="enquiry-modal-badge">ADMISSION ENQUIRY</span>
              <h3 id="enquiry-modal-title">Quick Enquiry</h3>
              <p>Connect with our admissions team instantly. Fill in your details below.</p>
            </div>
            <form onSubmit={(e) => { 
                e.preventDefault(); 
                const form = e.target;
                
                const parentName = form.elements['modal-parentname'].value;
                const childName = form.elements['modal-childname'].value;
                const phone = form.elements['modal-phone'].value;
                const studentClass = form.elements['modal-class'].value;

                const msg = `Hello Academic Heights World School, I would like to enquire about admission for my child.\n\n*Enquiry Details:*\nParent Name: ${parentName}\nChild's Name: ${childName}\nPhone: ${phone}\nClass: ${studentClass}`;
                
                const whatsappUrl = `https://wa.me/918860455000?text=${encodeURIComponent(msg)}`;
                window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    setIsSubmitting(false);

                setShowEnquiryModal(false);
                setShowPopup(true); 
                form.reset();
              }}>
              <div className="enquiry-form-field">
                <label htmlFor="modal-parentname">Parent's Name <span style={{ color: '#e53e3e' }}>*</span></label>
                <input id="modal-parentname" type="text" placeholder="Enter parent / guardian name" className="hf-input" required />
              </div>

              <div className="enquiry-form-field">
                <label htmlFor="modal-childname">Child's Name <span style={{ color: '#e53e3e' }}>*</span></label>
                <input id="modal-childname" type="text" placeholder="Enter child's name" className="hf-input" required />
              </div>
              
              <div className="enquiry-form-field">
                <label htmlFor="modal-phone">Phone Number <span style={{ color: '#e53e3e' }}>*</span></label>
                <div className="phone-input-group">
                  <span className="phone-prefix">+91</span>
                  <input id="modal-phone" type="tel" placeholder="10-digit mobile number" className="hf-input phone-input" pattern="[0-9]{10}" maxLength={10} required />
                </div>
              </div>
              
              <div className="enquiry-form-field">
                <label htmlFor="modal-class">Select Grade / Class <span style={{ color: '#e53e3e' }}>*</span></label>
                <select id="modal-class" className="hf-input" required defaultValue="">
                  <option value="">Select Class</option>
                  <option value="Nursery">Nursery</option>
                  <option value="KG">Kindergarten</option>
                  <option value="1">Class 1</option>
                  <option value="2">Class 2</option>
                  <option value="3">Class 3</option>
                  <option value="4">Class 4</option>
                  <option value="5">Class 5</option>
                  <option value="6">Class 6</option>
                  <option value="7">Class 7</option>
                  <option value="8">Class 8</option>
                  <option value="9">Class 9</option>
                  <option value="10">Class 10</option>
                  <option value="11">Class 11</option>
                  <option value="12">Class 12</option>
                </select>
              </div>

              <button type="submit" className="btn-primary-ahws hf-submit" disabled={isSubmitting} style={{ width: '100%', marginTop: '10px' }}>
                {isSubmitting ? '⏳ Sending...' : 'Get a Call Back'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ── Video Player Modal for Testimonials ── */}
      {activeVideoTestimonial && (
        <div className="video-modal-backdrop" onClick={() => setActiveVideoTestimonial(null)}>
          <div 
            className={`video-modal-box ${activeVideoTestimonial.youtubeId ? 'is-shorts-modal' : ''}`}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={activeVideoTestimonial.title}
          >
            <button 
              type="button" 
              className="video-modal-close" 
              onClick={() => setActiveVideoTestimonial(null)}
              aria-label="Close video"
            >
              ✕
            </button>
            <div className="video-modal-header">
              <span className="video-modal-category">{activeVideoTestimonial.category}</span>
              <h3>{activeVideoTestimonial.title}</h3>
              <p>{activeVideoTestimonial.speaker} • {activeVideoTestimonial.duration}</p>
            </div>
            <div className={`video-modal-player-wrap ${activeVideoTestimonial.youtubeId ? 'is-shorts-player' : ''}`}>
              {activeVideoTestimonial.youtubeId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${activeVideoTestimonial.youtubeId}?autoplay=1&rel=0`}
                  title={activeVideoTestimonial.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="video-modal-player"
                  style={{ border: 'none', width: '100%', height: '100%' }}
                />
              ) : (
                <video 
                src={activeVideoTestimonial.src} 
                controls 
                autoPlay 
                playsInline 
                className="video-modal-player"
              >
                Your browser does not support HTML5 video.
              </video>
              )}
            </div>
          </div>
        </div>
      )}
      {/* Tour Booking Modal */}
      <CampusVisitModal isOpen={showTourModal} onClose={() => setShowTourModal(false)} />
    </main>
  )
}




