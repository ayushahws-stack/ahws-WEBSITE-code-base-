import { useState, useEffect, useRef } from 'react';
import './USPPillarsSection.css';

const OVERVIEW_DELAY_SEC = 25;
const USP_DELAY_SEC = 30;
const ARC_CIRC = 2 * Math.PI * 134;

const USP_PILLARS = [
  {
    id: 0,
    title: 'SPROUT Curriculum',
    short: 'SPROUT',
    tag: 'NEP-2020 & NCF-2023',
    subtitle: 'Our exclusive in-house curriculum built for holistic, future-ready learning',
    description:
      'Our signature in-house SPROUT curriculum integrates scholastic and co-scholastic pedagogies, life skills, value education, critical thinking, and future-ready abilities across every stage of schooling.',
    bullets: [
      'Aligned with NEP-2020, NCF-2023, and the NIPUN Bharat Mission',
      'Concept-first, mastery-based learning beyond rote memorisation',
      'Integrates 21st-century 5C skills: Critical Thinking, Creativity, Collaboration, Communication & Citizenship',
      'Seamless foundational continuity from Balvatika through Grade XII',
    ],
  },
  {
    id: 1,
    title: 'Edutainment Wall',
    short: 'Edutainment Wall',
    tag: 'Immersive Corridors',
    subtitle: 'Transforming school corridors into interactive discovery spaces',
    description:
      'Immersive learning walls turn everyday campus corridors into engaging, gamified visual spaces where learners explore concepts naturally as part of their daily routine at AHWS.',
    bullets: [
      'Gamified corridor activities integrated into daily Concept Introduction',
      'Visual reinforcement of literacy, numeracy, values, and general awareness',
      'Sparks curiosity and peer interaction outside traditional classrooms',
      'Designed to support hands-on Multiple Intelligences (MI) mapping',
    ],
  },
  {
    id: 2,
    title: 'Speak-O-Pen',
    short: 'Speak-O-Pen',
    tag: '6 Lakh+ Audio Files',
    subtitle: 'Audio-assisted smart language and phonics mastery',
    description:
      'Our Speak-O-Pen uses advanced phonics-enabled audio technology to enhance pronunciation, listening, and comprehension, turning books into interactive talking learning companions.',
    bullets: [
      'Powered by 6 lakh+ interactive audio files for accurate pronunciation',
      'Builds confident spoken expression and early reading fluency',
      'Supports self-paced listening and comprehension at school and home',
      "Core pillar of AHWS's S-SPEAK-O-PEN language learning framework",
    ],
  },
  {
    id: 3,
    title: 'AI-Powered Smart Classrooms',
    short: 'Smart Classrooms',
    tag: 'Immersive 3D Learning',
    subtitle: 'Interactive HD panels and 3D digital modules in every classroom',
    description:
      'Every AHWS classroom combines interactive digital boards, ergonomic seating, and 3D immersive learning tools to simplify complex ideas and align classroom delivery with global standards.',
    bullets: [
      'HD interactive panels installed across classrooms for visual learning',
      '3D immersive modules that boost concept clarity and retention',
      'S-PRISMART digital curriculum content mapped to CBSE topics',
      'Blends teacher mentorship with technology for active participation',
    ],
  },
  {
    id: 4,
    title: 'AI and Robotics Lab',
    short: 'AI & Robotics Lab',
    tag: 'Hands-On STEAM',
    subtitle: 'Practical coding, sensors, microcontrollers & robotic engineering',
    description:
      'Our dedicated AI & Robotics Innovation Lab immerses learners in hands-on STEAM problem-solving, guiding them from basic circuits to designing, building, and programming practical robots.',
    bullets: [
      'Real robotic kits, sensors, and microcontroller project stations',
      'Structured Robotics Science & coding integrated into the curriculum',
      'Develops algorithmic thinking, prototyping, and engineering habits',
      'Prepares students for innovation challenges and future tech careers',
    ],
  },
  {
    id: 5,
    title: '360° Mobile App',
    short: '360° App',
    tag: 'School & Parent Automation',
    subtitle: 'All-in-one digital ecosystem for parents, learners & educators',
    description:
      'The 360° Pro App connects families and educators through role-customised login portals, unifying academics, communication, digital study content, and school administration in one secure platform.',
    bullets: [
      'Learning Management System (LMS), virtual classrooms & integrated e-books',
      'Real-time progress reports, attendance tracking & homework submission',
      "Teacher's E-Connect for direct educator-parent collaboration",
      'Convenient online fee payment and role-specific dashboards',
    ],
  },
  {
    id: 6,
    title: 'Visual & Performing Arts',
    short: 'Arts & Theatre',
    tag: 'Creative Excellence',
    subtitle: 'Theatre, dance, music & fine arts mentored by professional coaches',
    description:
      'AHWS nurtures creative expression alongside academics through structured programmes in theatre, classical and modern dance, vocal and instrumental music, and visual art studios.',
    bullets: [
      'Dedicated coaching in theatre, classical & modern dance, and music',
      'Visual art & craft studio exploring diverse creative mediums',
      'Stage exposure through cultural extravaganzas and mega school events',
      'Participation in external inter-school and national competitions',
    ],
  },
  {
    id: 7,
    title: '9-Sport Portfolio',
    short: '9-Sport Portfolio',
    tag: 'Comprehensive Athletics',
    subtitle: 'Purpose-built courts, indoor arenas & certified sports coaching',
    description:
      'Physical fitness, teamwork, and sportsmanship thrive through our 9-sport athletics infrastructure, giving every learner structured coaching and competitive opportunities.',
    bullets: [
      '9 Sports: Pickleball, Cricket, Football, Badminton, Tennis, Basketball, Volleyball, Taekwondo & Chess',
      'Dedicated certified sports coaches across indoor and outdoor arenas',
      'Annual Tejas Sports Meet fostering endurance, strategy & spirit',
      'Pathway to zonal and national-level athletic participation',
    ],
  },
];

const STATS = [
  'CBSE Affiliated #2730105',
  '100% CBSE Pass Rate',
  '150+ CCTV Cameras',
  '6,000+ Library Books',
  '9 Sports Offered',
  '50+ Awards Won',
];

function PillarIcon({ index }) {
  switch (index) {
    case 0:
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path d="M32 51V31" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <path d="M32 31C32 21.5 22.5 16.5 13.5 18.5C13.5 27.5 21 33 32 31Z" fill="#84CC16" stroke="#1E293B" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M32 31C32 21.5 41.5 16.5 50.5 18.5C50.5 27.5 43 33 32 31Z" fill="#65A30D" stroke="#1E293B" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M24.5 51C24.5 45 27.5 39 32 35C36.5 39 39.5 45 39.5 51" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M19 51H45" stroke="#94A3B8" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <rect x="9" y="13" width="46" height="34" rx="4" fill="#EEF2FF" stroke="#1E293B" strokeWidth="2.2" />
          <rect x="14" y="18" width="16" height="11" rx="2" fill="#3553A0" />
          <rect x="33" y="18" width="17" height="11" rx="2" fill="#F5B731" />
          <rect x="14" y="32" width="21" height="10" rx="2" fill="#10B981" />
          <rect x="38" y="32" width="12" height="10" rx="2" fill="#E64843" />
          <circle cx="22" cy="23.5" r="2.5" fill="#FFFFFF" />
          <path d="M38 23.5H45" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
          <path d="M19 37H30" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <circle cx="44" cy="37" r="2.2" fill="#FFFFFF" />
          <path d="M16 52H48" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <g transform="rotate(-12 32 32)">
            <rect x="24" y="9" width="14" height="35" rx="7" fill="#3553A0" />
            <rect x="27.5" y="13" width="7" height="15" rx="3.5" fill="#60A5FA" />
            <circle cx="31" cy="18" r="2" fill="#FFFFFF" />
            <path d="M26 42L31 55L36 42H26Z" fill="#002147" />
            <circle cx="31" cy="55" r="1.8" fill="#E0F2FE" />
            <path d="M42 18C44.5 20.5 44.5 25.5 42 28" stroke="#F5B731" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M46 14C50 18.5 50 27.5 46 32" stroke="#E64843" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <rect x="9" y="10" width="46" height="29" rx="4" fill="#002147" />
          <rect x="12.5" y="13.5" width="39" height="22" rx="2" fill="#E0F2FE" />
          <polygon points="32,16 40,20.5 40,29 32,33.5 24,29 24,20.5" fill="#3553A0" stroke="#002147" strokeWidth="1.4" />
          <polyline points="24,20.5 32,25 40,20.5" stroke="#FACC15" strokeWidth="1.8" fill="none" />
          <line x1="32" y1="25" x2="32" y2="33.5" stroke="#FACC15" strokeWidth="1.8" />
          <rect x="28" y="39" width="8" height="4" fill="#475569" />
          <rect x="21" y="43" width="22" height="3" rx="1.5" fill="#64748B" />
          <circle cx="20" cy="51" r="2.8" fill="#1E293B" />
          <path d="M15 57C15 54.6 17.2 53.2 20 53.2C22.8 53.2 25 54.6 25 57" fill="#1E293B" />
          <circle cx="32" cy="51" r="2.8" fill="#3553A0" />
          <path d="M27 57C27 54.6 29.2 53.2 32 53.2C34.8 53.2 37 54.6 37 57" fill="#3553A0" />
          <circle cx="44" cy="51" r="2.8" fill="#1E293B" />
          <path d="M39 57C39 54.6 41.2 53.2 44 53.2C46.8 53.2 49 54.6 49 57" fill="#1E293B" />
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <line x1="25" y1="12" x2="25" y2="18" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="25" cy="11" r="2.3" fill="#E64843" />
          <line x1="39" y1="12" x2="39" y2="18" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="39" cy="11" r="2.3" fill="#E64843" />
          <rect x="19" y="17" width="26" height="15" rx="4" fill="#38BDF8" stroke="#1E293B" strokeWidth="2" />
          <circle cx="27" cy="23" r="2.5" fill="#1E293B" />
          <circle cx="37" cy="23" r="2.5" fill="#1E293B" />
          <path d="M27 28C29 30 35 30 37 28" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="20" y="34" width="24" height="14" rx="3" fill="#3553A0" stroke="#1E293B" strokeWidth="2" />
          <rect x="25" y="38" width="14" height="6" rx="1.5" fill="#FDE047" />
          <path d="M20 37L13 42" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <path d="M44 37L51 42" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <rect x="23" y="48" width="6" height="7" rx="2" fill="#334155" />
          <rect x="35" y="48" width="6" height="7" rx="2" fill="#334155" />
        </svg>
      );
    case 5:
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="24" fill="#FACC15" stroke="#EAB308" strokeWidth="1.5" />
          <circle cx="32" cy="32" r="20.5" stroke="#F97316" strokeWidth="1.4" strokeDasharray="5 4" />
          <path d="M18 22C21 17 27 15 34 16" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.75" />
          <text x="29" y="38.5" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="15.5" fill="#DC2626">360</text>
          <circle cx="44" cy="25" r="2.6" fill="none" stroke="#1D4ED8" strokeWidth="2" />
        </svg>
      );
    case 6:
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path d="M13 18C13 14.5 23 13 29 16V30C29 36 24 41 21 41C18 41 13 36 13 30V18Z" fill="#F5B731" stroke="#1E293B" strokeWidth="2" />
          <circle cx="18" cy="24" r="1.7" fill="#1E293B" />
          <circle cx="24" cy="24" r="1.7" fill="#1E293B" />
          <path d="M17.5 31C19.5 33.5 22.5 33.5 24.5 31" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M35 22C35 18.5 45 17 51 20V34C51 40 46 45 43 45C40 45 35 40 35 34V22Z" fill="#E64843" stroke="#1E293B" strokeWidth="2" />
          <circle cx="40" cy="28" r="1.7" fill="#FFFFFF" />
          <circle cx="46" cy="28" r="1.7" fill="#FFFFFF" />
          <path d="M39.5 36.5C41.5 34.5 44.5 34.5 46.5 36.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M27 52V41L36 39V50" stroke="#3553A0" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="24.5" cy="52" r="2.8" fill="#3553A0" />
          <circle cx="33.5" cy="50" r="2.8" fill="#3553A0" />
        </svg>
      );
    case 7:
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path d="M20 13H44V24C44 31 38.5 36.5 32 36.5C25.5 36.5 20 31 20 24V13Z" fill="#F5B731" stroke="#1E293B" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M20 16H14C13.5 22 16 26 20 27" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M44 16H50C50.5 22 48 26 44 27" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="29.5" y="36.5" width="5" height="9" fill="#D97706" stroke="#1E293B" strokeWidth="1.8" />
          <rect x="22" y="45.5" width="20" height="6" rx="2" fill="#002147" stroke="#1E293B" strokeWidth="1.8" />
          <polygon points="32,19 33.8,22.8 38,23.4 35,26.3 35.7,30.5 32,28.5 28.3,30.5 29,26.3 26,23.4 30.2,22.8" fill="#FFFFFF" />
        </svg>
      );
  }
}

export default function USPPillarsSection({ id = 'usp-pillars' }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const [autoEnabled, setAutoEnabled] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(OVERVIEW_DELAY_SEC);
  const [modalOpen, setModalOpen] = useState(false);
  const touchStartX = useRef(null);

  const total = USP_PILLARS.length;
  const pdfUrl = `${import.meta.env.BASE_URL}documents%20website/AHWS-USPs-final.pdf`;
  const logoUrl = `${import.meta.env.BASE_URL}WEBSITE%20GALLERY/other%20images/AHWS%20logo.png`;

  useEffect(() => {
    if (!autoEnabled) return undefined;
    const timer = setInterval(() => {
      if (document.hidden) return;
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [autoEnabled]);

  useEffect(() => {
    if (!autoEnabled || secondsLeft > 0) return;
    const nextIdx = activeIndex === null ? 0 : activeIndex === total - 1 ? null : activeIndex + 1;
    setActiveIndex(nextIdx);
    setSecondsLeft(nextIdx === null ? OVERVIEW_DELAY_SEC : USP_DELAY_SEC);
  }, [autoEnabled, secondsLeft, activeIndex, total]);

  useEffect(() => {
    if (!modalOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  const selectIndex = (idx) => {
    setActiveIndex(idx);
    if (autoEnabled) setSecondsLeft(idx === null ? OVERVIEW_DELAY_SEC : USP_DELAY_SEC);
  };

  const stepUsp = (delta) => {
    const nextIdx =
      activeIndex === null
        ? delta > 0
          ? 0
          : total - 1
        : (activeIndex + delta + total) % total;
    selectIndex(nextIdx);
  };

  const activePillar = activeIndex !== null ? USP_PILLARS[activeIndex] : null;
  const spokeAngle = activeIndex !== null ? activeIndex * 45 : 0;
  const arcOffset = activeIndex !== null ? ARC_CIRC * (1 - (activeIndex + 1) / total) : ARC_CIRC;
  const nextNum = activeIndex !== null ? ((activeIndex + 1) % total) + 1 : 1;

  return (
    <section className="usp-pillars-section" id={id} aria-label="AHWS 8 Pillars of Excellence">
      <div className="usp-sec-container">
        <div className="usp-sec-grid">
          {/* Left Panel */}
          <div
            className="usp-sec-left-panel"
            aria-live="polite"
            onTouchStart={(e) => {
              touchStartX.current = e.changedTouches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchStartX.current;
              if (Math.abs(dx) > 48) stepUsp(dx < 0 ? 1 : -1);
              touchStartX.current = null;
            }}
          >
            {activePillar === null ? (
              <div>
                <div className="usp-sec-quote-row">
                  <span className="usp-sec-quote-line" aria-hidden="true" />
                  <p className="usp-sec-quote-text">
                    “At AHWS, our purpose is to nurture learners who are academically grounded, curious and confident in an ever-changing world.” - Rachna Anand, Principal
                  </p>
                </div>
                <h2 className="usp-sec-hero-title">
                  What Sets AHWS Apart: Helping Every Child{' '}
                  <span className="accent">Learn, Explore, Lead, and Thrive.</span>
                </h2>
                <div className="usp-sec-narrative">
                  <p>
                    At <strong>Academic Heights World School (AHWS), Pitampura</strong>, we nurture curious, confident, and grounded learners through conceptual, experiential, and competency-based <strong>CBSE education (#2730105)</strong> aligned with <strong>NEP-2020</strong> and <strong>NCF-2023</strong>.
                  </p>
                  <p>
                    Part of the <strong>120+ Academic Heights K-12 chain</strong>, <strong>1,200+ Bachpan Play Schools</strong>, and <strong>Rishihood University</strong> family, AHWS combines our exclusive <strong>SPROUT Curriculum</strong>, <strong>AI-Powered Smart Classrooms</strong>, <strong>Robotics Lab</strong>, and the <strong>360° Mobile App</strong>.
                  </p>
                  <p>
                    Click any of the <strong>8 pillar icons on the right</strong> or press <strong>Start USPs</strong> to explore each pillar in detail.
                  </p>
                </div>
                <div className="usp-sec-stats-strip">
                  {STATS.map((stat) => (
                    <span className="usp-sec-stat-chip" key={stat}>
                      {stat}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <div className="usp-sec-detail-card" key={activePillar.id}>
                <div className="usp-sec-pillar-header">
                  <div className="usp-sec-icon-badge" aria-hidden="true">
                    <PillarIcon index={activePillar.id} />
                  </div>
                  <div>
                    <span className="usp-sec-pill">
                      Pillar 0{activePillar.id + 1} of 0{total} • {activePillar.tag}
                    </span>
                    <h3 className="usp-sec-pillar-title">{activePillar.title}</h3>
                  </div>
                </div>
                <p className="usp-sec-pillar-subtitle">{activePillar.subtitle}</p>
                <div className="usp-sec-pillar-bar" aria-hidden="true" />
                <p className="usp-sec-pillar-desc">{activePillar.description}</p>
                <div className="usp-sec-highlights">
                  <h4>Key Highlights at AHWS</h4>
                  <ul>
                    {activePillar.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Right Interactive Wheel */}
          <div className="usp-sec-wheel-col">
            <div className="usp-sec-wheel-stage" role="region" aria-label="AHWS 8 Pillars Interactive Wheel">
              <svg className="usp-sec-wheel-svg" viewBox="0 0 500 500" aria-hidden="true">
                <defs>
                  <marker id="uspArrowMuted" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
                    <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#cbd5e1" />
                  </marker>
                  <marker id="uspArrowDone" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
                    <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#254694" />
                  </marker>
                  <marker id="uspArrowNext" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
                    <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#f59e0b" />
                  </marker>
                </defs>

                <g>
                  {USP_PILLARS.map((_, i) => {
                    const base = -90 + i * 45;
                    const a1 = ((base + 14.5) * Math.PI) / 180;
                    const a2 = ((base + 28.5) * Math.PI) / 180;
                    const d = `M ${(250 + 205 * Math.cos(a1)).toFixed(1)} ${(250 + 205 * Math.sin(a1)).toFixed(1)} A 205 205 0 0 1 ${(250 + 205 * Math.cos(a2)).toFixed(1)} ${(250 + 205 * Math.sin(a2)).toFixed(1)}`;
                    const isDone = activeIndex !== null && i < activeIndex;
                    const isNext = activeIndex !== null && i === activeIndex;
                    const marker = isDone
                      ? 'url(#uspArrowDone)'
                      : isNext
                        ? 'url(#uspArrowNext)'
                        : 'url(#uspArrowMuted)';
                    return (
                      <path
                        key={i}
                        d={d}
                        className={`usp-sec-orbit-arrow ${isDone ? 'is-done' : ''} ${isNext ? 'is-next' : ''}`}
                        markerEnd={marker}
                      />
                    );
                  })}
                </g>

                <g
                  className={`usp-sec-spoke-group ${activeIndex !== null ? 'is-visible' : ''}`}
                  style={{ transform: `rotate(${spokeAngle}deg)` }}
                >
                  <line className="usp-sec-spoke-line" x1="250" y1="116" x2="250" y2="46" />
                  <circle className="usp-sec-spoke-dot" cx="250" cy="116" r="5" />
                </g>

                <circle
                  className={`usp-sec-progress-arc ${activeIndex !== null ? 'is-visible' : ''}`}
                  cx="250"
                  cy="250"
                  r="134"
                  style={{ strokeDasharray: `${ARC_CIRC}`, strokeDashoffset: `${arcOffset}` }}
                />
              </svg>

              <button
                type="button"
                className="usp-sec-hub-btn"
                onClick={() => selectIndex(null)}
                title="Return to Overview"
              >
                <img src={logoUrl} alt="Academic Heights World School Logo" />
              </button>

              {USP_PILLARS.map((usp, i) => {
                const angle = -Math.PI / 2 + (i * 2 * Math.PI) / total;
                const leftPct = `${(50 + 41.2 * Math.cos(angle)).toFixed(2)}%`;
                const topPct = `${(50 + 41.2 * Math.sin(angle)).toFixed(2)}%`;
                const isActive = activeIndex === i;
                return (
                  <button
                    key={usp.id}
                    type="button"
                    className={`usp-sec-node ${isActive ? 'is-active' : ''}`}
                    style={{ left: leftPct, top: topPct }}
                    aria-label={`${i + 1}. ${usp.title}`}
                    onClick={() => selectIndex(isActive ? null : i)}
                  >
                    <PillarIcon index={i} />
                    <span className="usp-sec-node-badge">{i + 1}</span>
                  </button>
                );
              })}
            </div>

            <div className="usp-sec-start-wrap">
              <button
                type="button"
                className="usp-sec-start-btn"
                onClick={() => selectIndex(activeIndex === null ? 0 : (activeIndex + 1) % total)}
              >
                {activeIndex === null
                  ? 'Start USPs →'
                  : activeIndex === total - 1
                    ? 'Restart USPs →'
                    : `Next: USP 0${nextNum} →`}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Controls */}
        <div className="usp-sec-controls" role="navigation" aria-label="USP Navigation">
          <div className="usp-sec-action-group">
            <button
              type="button"
              className={`usp-sec-btn ${activeIndex === null ? 'is-active' : ''}`}
              onClick={() => selectIndex(null)}
            >
              Overview
            </button>
            <button type="button" className="usp-sec-btn" onClick={() => stepUsp(-1)}>
              ← Prev
            </button>
            <span className="usp-sec-status">
              {activeIndex === null ? 'Intro' : `0${activeIndex + 1} / 0${total}`}
            </span>
            <button type="button" className="usp-sec-btn" onClick={() => stepUsp(1)}>
              Next →
            </button>
          </div>

          <div className="usp-sec-action-group">
            <button
              type="button"
              className={`usp-sec-btn ${autoEnabled ? 'is-playing' : ''}`}
              onClick={() => {
                if (autoEnabled) {
                  setAutoEnabled(false);
                } else {
                  setSecondsLeft(activeIndex === null ? OVERVIEW_DELAY_SEC : USP_DELAY_SEC);
                  setAutoEnabled(true);
                }
              }}
            >
              <span className="usp-sec-play-dot" />
              <span>{autoEnabled ? `Auto (${secondsLeft}s)` : 'Auto: Paused'}</span>
            </button>
            <button type="button" className="usp-sec-btn" onClick={() => setModalOpen(true)}>
              All 8
            </button>
            <a
              className="usp-sec-btn usp-sec-btn-pdf"
              href={pdfUrl}
              download="AHWS-8-Pillars-of-Excellence.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download USP PDF
            </a>
          </div>
        </div>
      </div>

      {/* All 8 Modal */}
      {modalOpen && (
        <div
          className="usp-sec-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="uspModalTitle"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <div className="usp-sec-modal-dialog">
            <div className="usp-sec-modal-head">
              <h3 id="uspModalTitle">AHWS Uniqueness Defined: All 8 Pillars</h3>
              <button
                type="button"
                className="usp-sec-modal-close"
                aria-label="Close"
                onClick={() => setModalOpen(false)}
              >
                ×
              </button>
            </div>
            <div className="usp-sec-modal-grid">
              {USP_PILLARS.map((usp, i) => (
                <button
                  key={usp.id}
                  type="button"
                  className="usp-sec-modal-card"
                  onClick={() => {
                    setModalOpen(false);
                    selectIndex(i);
                  }}
                >
                  <div className="usp-sec-modal-card-icon">
                    <PillarIcon index={i} />
                  </div>
                  <div>
                    <span>
                      Pillar 0{i + 1} • {usp.tag}
                    </span>
                    <h4>{usp.title}</h4>
                    <p>{usp.subtitle}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
