
import { useState, useRef, useEffect } from 'react';
import PageBanner from '../components/PageBanner';
import './Infrastructure.css';

const OUTDOOR_SPORTS_SLIDES = [
  { src: './new images/Sports/Badminton/Badminton Serve Ready.JPG', label: 'Badminton' },
  { src: './new images/Sports/Basketball/Basketball Court Players.JPG', label: 'Basketball' },
  { src: './new images/Sports/Cricket/WhatsApp Image 2026-08-31 at 12.13.24 PM (1).jpeg', label: 'Cricket' },
  { src: './new images/Sports/Football/WhatsApp Image 2026-08-31 at 12.13.26 PM (10).jpeg', label: 'Football' },
  { src: './new images/Sports/Pickleball/Pickleball.jpeg', label: 'Pickleball' },
  { src: './new images/Sports/Skating/Roller Skating Cones.JPG', label: 'Skating' },
  { src: './new images/Sports/Taekwondo/Taekwondo Synchronized Punch.JPG', label: 'Taekwondo' },
  { src: './new images/Sports/Tennis/Tennis Serve Toss.JPG', label: 'Tennis' },
];

const INDOOR_ACTIVITY_SLIDES = [
  { src: './new images/Sports/Chess/Chess Match Focus.JPG', label: 'Chess' },
  { src: './new images/choice area/fav/WhatsApp Image 2026-03-27 at 3.43.52 PM (2).jpeg', label: 'Choice Area' },
  { src: './new images/edutanment wall/Edutanment wall.jpeg', label: 'Edutainment Wall' },
];

function SportsSlideshowCard({ className, title, slides, onOpenModal }) {
  const [idx, setIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (slides.length <= 1 || isHovered) return;
    const timer = setTimeout(() => {
      setIdx((prev) => (prev + 1) % slides.length);
    }, 3200);
    return () => clearTimeout(timer);
  }, [slides.length, idx, isHovered]);

  const active = slides[idx % slides.length];
  const captionText = `${title} • ${active.label}`;

  return (
    <div
      className={`sports-img-wrap ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={(e) => onOpenModal(e, captionText)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onOpenModal(e, captionText)}
    >
      <img
        src={active.src}
        alt={captionText}
        className="sports-img"
      />
      {slides.length > 1 && (
        <>
          <button
            type="button"
            className="sports-slide-btn prev"
            onClick={(e) => {
              e.stopPropagation();
              setIdx((prev) => (prev - 1 + slides.length) % slides.length);
            }}
            aria-label={`Previous ${title} photo`}
          >
            ‹
          </button>
          <button
            type="button"
            className="sports-slide-btn next"
            onClick={(e) => {
              e.stopPropagation();
              setIdx((prev) => (prev + 1) % slides.length);
            }}
            aria-label={`Next ${title} photo`}
          >
            ›
          </button>
          <div className="sports-slide-dots" onClick={(e) => e.stopPropagation()}>
            {slides.map((s, sIdx) => (
              <button
                key={s.label}
                type="button"
                className={`sports-slide-dot ${sIdx === idx % slides.length ? 'active' : ''}`}
                onClick={() => setIdx(sIdx)}
                aria-label={`Show ${title}: ${s.label}`}
              />
            ))}
          </div>
        </>
      )}
      <span className="sports-caption">{captionText}</span>
    </div>
  );
}

export default function Infrastructure() {
  const [selectedLabVideo, setSelectedLabVideo] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const modalBoxRef = useRef(null);

  const openImageModal = (e, caption) => {
    const imgEl = e.currentTarget.querySelector('img');
    setSelectedImage({
      src: imgEl?.currentSrc || imgEl?.src,
      alt: imgEl?.alt || caption,
      caption
    });
    setIsFullscreen(false);
  };

  const closeImageModal = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    setIsFullscreen(false);
    setSelectedImage(null);
  };

  const toggleFullscreen = () => {
    if (!modalBoxRef.current) return;
    if (!document.fullscreenElement) {
      modalBoxRef.current.requestFullscreen?.().then(() => setIsFullscreen(true)).catch(() => setIsFullscreen(v => !v));
    } else {
      document.exitFullscreen?.().then(() => setIsFullscreen(false)).catch(() => setIsFullscreen(false));
    }
  };
  return (
    <main className="infrastructure-page">
      <PageBanner title="Infrastructure & Facilities" image="./new images/School/AHWS.png" />
      
      {/* 360° Virtual Tour Showcase */}
      <section className="virtual-tour-section" id="virtual-tour">
        <div className="container">
          <div className="virtual-tour-card">
            <div className="virtual-tour-badge">
              <span className="pulse-dot" />
              <span>360° Virtual Reality Tour</span>
            </div>
            <h2 className="virtual-tour-title">360° Virtual Campus Tour</h2>
            <p className="virtual-tour-desc">
              Explore Academic Heights World School through our immersive, ultra-high-definition 360° virtual campus tour.
              Take a self-guided walkthrough through our smart classrooms, science and AI innovation laboratories,
              library, basketball arena and green eco-campus from the comfort of your home on any mobile, desktop or VR headset.
            </p>
            <div className="virtual-tour-highlights">
              <div className="vt-highlight-item">
                <span className="vt-icon">🔬</span>
                <span>Robotics &amp; AI Lab</span>
              </div>
              <div className="vt-highlight-item">
                <span className="vt-icon">📚</span>
                <span>Resource Library</span>
              </div>
              <div className="vt-highlight-item">
                <span className="vt-icon">🏀</span>
                <span>Sports &amp; Athletics Arena</span>
              </div>
              <div className="vt-highlight-item">
                <span className="vt-icon">💡</span>
                <span>Interactive Smart Classes</span>
              </div>
              <div className="vt-highlight-item">
                <span className="vt-icon">🌳</span>
                <span>Lush Green Campus</span>
              </div>
            </div>
            <div className="vt-preview-wrap">
              <iframe
                src="https://ahwschool.dharamgraphics.in/"
                title="Academic Heights World School 360° Virtual Tour"
                className="vt-preview-iframe"
                loading="lazy"
                allowFullScreen
                allow="xr-spatial-tracking; gyroscope; accelerometer; fullscreen"
              />
            </div>
            <div className="virtual-tour-status">
              <a
                href="https://ahwschool.dharamgraphics.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="vt-status-pill vt-launch-btn"
              >
                🚀 Launch 360° Virtual Tour ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Library */}
      <section className="library-section" id="library">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Library &amp; Resource Centre</h2>
            <div className="divider-line" />
            <p className="section-subtitle">A Hub of Knowledge, Quiet Study and Intellectual Discovery</p>
          </div>
          <div className="library-content">
            <div className="library-text">
              <h3>Fostering a Lifelong Love for Reading</h3>
              <p>Our expansive, well-stocked library serves as the intellectual heart of AHWS. Designed with peaceful reading nooks and modern digital cataloguing, it provides learners with unlimited access to literature and research material.</p>
              <ul className="feature-list">
                <li>📚 Extensive collection of 6,000+ books across diverse genres</li>
                <li>💻 Extensive digital resources and e-learning portals</li>
                <li>🤫 Dedicated quiet reading zones for focused study &amp; research</li>
                <li>📰 Daily national newspapers</li>
              </ul>
            </div>
            <div className="library-gallery">
              <div className="library-img-wrap">
                <img 
                  src="./new images/Library/library 1.jpeg" 
                  alt="AHWS Library Reading Hall" 
                  className="library-img" 
                  onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "./new images/Library/library 1.jpeg"; }}
                />
                <span className="library-tag">Main Reading Hall</span>
              </div>
              <div className="library-img-wrap">
                <img 
                  src="./new images/Library/library 2.jpeg" 
                  alt="AHWS Quiet Study Nook" 
                  className="library-img" 
                  onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "./new images/Library/library 3.jpeg"; }}
                />
                <span className="library-tag">Quiet Study Zone</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Laboratories */}
      <section className="labs-section bg-light" id="laboratories">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">State-of-the-Art Laboratories</h2>
            <div className="divider-line" />
            <p className="section-subtitle">Hands-on practical learning through advanced scientific experimentation.</p>
          </div>
          <div className="labs-grid">
            <div className="lab-card fadeInUp">
              <div className="lab-card-media-wrap">
                <img 
                  src="./new images/composit lab/Science.JPG" 
                  alt="Science Lab" 
                  className="lab-card-img" 
                  onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "./new images/composit lab/Science.JPG"; }}
                />
                <button 
                  type="button" 
                  className="lab-video-badge-btn"
                  onClick={() => setSelectedLabVideo({
                    title: "Hands-on Practical Science Experiment",
                    subtitle: "Authentic learner experiment conducted in our fully equipped school science laboratory.",
                    src: "./images/new%20AHWS%20Website%20Photos/Home/Science%20Experiment/WhatsApp%20Video%202025-09-02%20at%2009.22.51.mp4"
                  })}
                  title="Watch Science Lab Experiment in Action"
                >
                  <span className="play-icon">▶</span>
                  <span>Watch Experiment Clip (5s)</span>
                </button>
              </div>
              <div className="lab-card-content">
                <div className="lab-icon">🔬</div>
                <h3>Science Labs</h3>
                <p>Fully equipped, safe and well-ventilated laboratories with comprehensive chemical stocks, microscope stations and modern apparatus.</p>
              </div>
            </div>
            <div className="lab-card fadeInUp delay-1">
              <img src="./new images/computer/fav/CAM  1 1900T01 (3).JPG" alt="Computer Lab" className="lab-card-img" />
              <div className="lab-card-content">
                <div className="lab-icon">💻</div>
                <h3>Computer Lab</h3>
                <p>High-speed internet enabled workstations equipped with the latest software for coding, digital literacy and IT education.</p>
              </div>
            </div>
            <div className="lab-card fadeInUp delay-2">
              <img 
                src="./new images/robotics/Robotics 1.jpeg" 
                alt="Robotics Lab" 
                className="lab-card-img" 
                onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "./new images/robotics/Robotics 1.jpeg"; }}
              />
              <div className="lab-card-content">
                <div className="lab-icon">🤖</div>
                <h3>AI &amp; Robotics Lab</h3>
                <p>An immersive setting equipped with robotic kits, sensors and microcontrollers empowering learners to master STEAM &amp; coding.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Sports Facilities */}
      <section className="sports-section" id="sports">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Sports &amp; Athletics Facilities</h2>
            <div className="divider-line" />
            <p className="section-subtitle">Fostering physical fitness, stamina, teamwork and sportsmanship.</p>
          </div>
          <p className="sports-text">Our campus has both outdoor &amp; indoor sports facilities including courts, track &amp; field and indoor sports arena.</p>
          <div className="sports-masonry">
            <SportsSlideshowCard
              className="img-1"
              title="Outdoor Sports"
              slides={OUTDOOR_SPORTS_SLIDES}
              onOpenModal={openImageModal}
            />
            <SportsSlideshowCard
              className="img-2"
              title="Indoor Activities"
              slides={INDOOR_ACTIVITY_SLIDES}
              onOpenModal={openImageModal}
            />
            <div className="sports-img-wrap img-3" onClick={(e) => openImageModal(e, 'Track & Field Athletics')} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && openImageModal(e, 'Track & Field Athletics')}>
              <img src="./new images/other activitys/IMG_20260217_114341.jpeg" alt="Track & Field Athletics" className="sports-img" />
              <span className="sports-caption">Track &amp; Field Athletics</span>
            </div>
            <div className="sports-img-wrap img-4" onClick={(e) => openImageModal(e, 'Annual Sports Day & Parade')} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && openImageModal(e, 'Annual Sports Day & Parade')}>
              <img src="./new images/other activitys/IMG_20260217_101527.jpeg" alt="Annual Sports Day" className="sports-img" />
              <span className="sports-caption">Annual Sports Day &amp; Parade</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Campus Amenities & Green Campus */}
      <section className="amenities-section bg-primary text-white" id="amenities">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title text-white">Campus Amenities</h2>
            <div className="divider-line" style={{ background: 'var(--secondary)' }} />
          </div>
          <div className="amenities-grid">
            <div className="amenity-card fadeInUp">
              <img 
                src="./new images/School/Green campus.png" 
                alt="Lush Green Campus" 
                className="amenity-card-img" 
                onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "./new images/School/Green campus.png"; }}
              />
              <div className="amenity-content">
                <h3>🌳 Lush Green Campus</h3>
                <p>Spacious green grounds providing a clean, inspiring environment for play, learning and outdoor activities.</p>
              </div>
            </div>
            <div className="amenity-card fadeInUp delay-1">
              <img 
                src="./new images/Smart class/Interactive Panel.JPG" 
                alt="Smart Classrooms" 
                className="amenity-card-img" 
                onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "./new images/Smart class/Smart_Classroom_3D_Modes_24MP.jpeg"; }}
              />
              <div className="amenity-content">
                <h3>💡 Smart Classrooms</h3>
                <p>Every classroom is fully air-conditioned and equipped with AI-enabled interactive smart boards with 3D learning models.</p>
              </div>
            </div>
            <div className="amenity-card fadeInUp delay-2">
              <img src="./new images/other activitys/First-Aid education.jpeg" alt="First Aid & Safety" className="amenity-card-img" />
              <div className="amenity-content">
                <h3>🏥 Health &amp; Safety First</h3>
                <p>First-aid education, a specific medical room and active safety protocols for children's well-being.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Safety & Security */}
      <section className="safety-section" id="safety">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Safety &amp; Security Systems</h2>
            <div className="divider-line" />
            <p className="section-subtitle">The safety and emotional well-being of every child is our highest priority.</p>
          </div>
          <div className="safety-grid">
            <div className="safety-card">
              <span className="safety-card-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>
              </span>
              <h4>24x7 CCTV Surveillance</h4>
              <p>150+ high-definition CCTV cameras actively monitor the entire campus and ground to ensure continuous vigilance.</p>
            </div>
            <div className="safety-card">
              <span className="safety-card-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              </span>
              <h4>Trained Security Personnel</h4>
              <p>Security staff stationed at all entry and exit points with a strict visitor management system.</p>
            </div>
            <div className="safety-card">
              <span className="safety-card-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="6" width="18" height="14" rx="2" ry="2"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M12 9v6M9 12h6"/></svg>
              </span>
              <h4>First-Aid Medical Room</h4>
              <p>A medical room with trained support staff to handle health issues or emergencies immediately.</p>
            </div>
            <div className="safety-card">
              <span className="safety-card-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              </span>
              <h4>Learner Safety Protocols</h4>
              <p>Dedicated nannies on duty with students at all designated places in the campus. Mandatory background verification checks and regular mock drills.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Video Modal for Lab Experiment ── */}
      {selectedLabVideo && (
        <div className="lab-modal-backdrop" onClick={() => setSelectedLabVideo(null)}>
          <div 
            className="lab-modal-box"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={selectedLabVideo.title}
          >
            <button 
              type="button" 
              className="lab-modal-close" 
              onClick={() => setSelectedLabVideo(null)}
              aria-label="Close video"
            >
              ✕
            </button>
            <div className="lab-modal-header">
              <span className="lab-modal-badge">SCIENCE LAB DEMONSTRATION</span>
              <h3>{selectedLabVideo.title}</h3>
              <p>{selectedLabVideo.subtitle}</p>
            </div>
            <div className="lab-modal-player-wrap">
              <video 
                src={selectedLabVideo.src} 
                controls 
                autoPlay 
                playsInline 
                className="lab-modal-video"
              >
                Your browser does not support HTML5 video.
              </video>
            </div>
          </div>
        </div>
      )}

      {/* ── Image Lightbox Modal ── */}
      {selectedImage && (
        <div className="infra-img-modal-backdrop" onClick={closeImageModal}>
          <div
            ref={modalBoxRef}
            className={`infra-img-modal-box ${isFullscreen ? 'is-fullscreen' : ''}`}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={selectedImage.caption}
          >
            <div className="infra-img-modal-actions">
              <button
                type="button"
                className="infra-img-modal-fullscreen"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? 'Exit fullscreen' : 'View fullscreen'}
                title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
              >
                {isFullscreen ? '⤢' : '⛶'}
              </button>
              <button
                type="button"
                className="infra-img-modal-close"
                onClick={closeImageModal}
                aria-label="Close image popup"
                title="Close"
              >
                ✕
              </button>
            </div>
            <img src={selectedImage.src} alt={selectedImage.alt} className="infra-img-modal-img" />
            {selectedImage.caption && (
              <div className="infra-img-modal-caption">{selectedImage.caption}</div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
