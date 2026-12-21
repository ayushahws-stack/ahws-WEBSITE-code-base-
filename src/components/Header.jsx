import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { CampusVisitModal } from './CampusVisitCTA'
import './CampusVisitCTA.css'
import './Header.css'

const navItems = [
  { 
    label: 'HOME', 
    to: '/',
    children: [
      { label: 'WORLD-CLASS FACILITIES', to: '/#facilities' },
      { label: 'WHY JOIN AHWS?', to: '/#why-join' },
      { label: 'UNIQUENESS DEFINED', to: '/#uniqueness' },
      { label: 'A DAY AT AHWS', to: '/#day-at-ahws' },
      { label: 'CAMPUS GALLERY', to: '/#gallery-preview' },
    ]
  },
  { 
    label: 'ABOUT US', 
    to: '/about',
    children: [
      { label: 'VISION & LEADERSHIP', to: '/about#leadership' },
      { label: 'OUR JOURNEY', to: '/about#journey' },
      { label: 'WHY CHOOSE AHWS', to: '/about#why-ahws' },
      { label: '360° APP', to: '/about#app' },
    ]
  },
  { 
    label: 'OUR CAMPUS', 
    to: '/infrastructure',
    children: [
      { label: 'LAUNCH 360° VIRTUAL TOUR ↗', to: 'https://ahwschool.dharamgraphics.in/', external: true },
      { 
        label: 'INFRASTRUCTURE', 
        to: '/infrastructure',
        children: [
          { label: 'LIBRARY', to: '/infrastructure#library' },
          { label: 'LABORATORIES', to: '/infrastructure#laboratories' },
          { label: 'SPORTS', to: '/infrastructure#sports' },
          { label: 'AMENITIES', to: '/infrastructure#amenities' },
          { label: 'SAFETY', to: '/infrastructure#safety' },
        ]
      },
      { 
        label: 'GALLERY', 
        to: '/gallery',
        children: [
          { label: 'PHOTO GALLERY', to: '/gallery#photos' },
          { label: 'VIDEO GALLERY', to: '/gallery#videos' },
          { label: 'OUR ACHIEVERS', to: '/gallery#achievers' },
        ]
      },
      { 
        label: 'SCHOOL BLOGS', 
        to: '/blog',
        children: [
          { label: 'ARTICLES', to: '/blog#articles' }
        ]
      },
    ]
  },
  { 
    label: 'ACADEMICS', 
    to: '/curriculum',
    children: [
      { 
        label: 'CURRICULUM', 
        to: '/curriculum',
        children: [
          { label: 'SPROUT CURRICULUM', to: '/curriculum#sprout-curriculum' },
          { label: 'ACADEMIC STAGES', to: '/curriculum#academic-stages' },
          { label: 'LEARNING & PEDAGOGY', to: '/curriculum#pedagogy' },
          { label: 'EXAMINATIONS', to: '/curriculum#examination' },
          { label: 'TEXTBOOKS', to: '/curriculum#textbooks' },
        ]
      },
      { 
        label: 'BEYOND CURRICULUM', 
        to: '/beyond-curriculum',
        children: [
          { label: 'SPROUT PILLARS', to: '/beyond-curriculum#sprout-pillars' },
          { label: 'SPECIAL PROGRAMMES', to: '/beyond-curriculum#programs' },
          { label: 'SPORTS', to: '/beyond-curriculum#sports' },
        ]
      },
      { 
        label: 'WE TEACH LIFE', 
        to: '/we-teach-life',
        children: [
          { label: 'COMMUNITY', to: '/we-teach-life#community' },
          { label: 'PARENTS', to: '/we-teach-life#parents' },
          { label: 'EDUCATORS', to: '/we-teach-life#educators' },
          { label: 'SUPPORTING STAFF', to: '/we-teach-life#helpers' },
          { label: 'ENVIRONMENT', to: '/we-teach-life#environment' },
          { label: 'LIFE SKILLS', to: '/we-teach-life#skills' },
          { label: 'EXTRA-CURRICULAR', to: '/we-teach-life#extra-curricular' },
          { label: 'MOTIVATION', to: '/we-teach-life#motivation' },
          { label: 'GRATITUDE', to: '/we-teach-life#gratitude' },
        ]
      },
    ]
  },
  {
    label: 'WELL-BEING',
    to: '/well-being',
    children: [
      { 
        label: 'WELL-BEING', 
        to: '/well-being',
        children: [
          { label: 'OVERVIEW', to: '/well-being#overview' },
          { label: 'MENTOR-MENTEE', to: '/well-being#mentor-mentee' },
          { label: 'LIFE SKILLS', to: '/well-being#life-skills' },
          { label: 'COUNSELLING TEAM', to: '/well-being#counselling-team' },
        ]
      },
      { 
        label: 'MANDATORY DISCLOSURE', 
        to: '/mandatory-disclosure',
        children: [
          { label: 'DISCLOSURE', to: '/mandatory-disclosure#disclosure' },
          { label: 'BOOK VENDORS LIST', to: 'https://ahws.edu.in/newsite/wp-content/uploads/2026/12/book-vendors-list-2026.pdf', external: true }
        ]
      },
      { 
        label: 'ALUMNI', 
        to: '/alumni',
        children: [
          { label: 'OUR ALUMNI', to: '/alumni#alumni' }
        ]
      },
      { 
        label: 'SAFETY & COMMITTEES', 
        to: '/committees',
        children: [
          { label: 'OVERVIEW', to: '/committees#overview' },
          { label: 'COMMITTEES LIST', to: '/committees#committees-list' }
        ]
      },
    ]
  },
  {
    label: 'ADMISSION',
    to: '/admission-criteria',
    children: [
      { label: 'ADMISSION CRITERIA', to: '/admission-criteria' },
      { 
        label: 'ADMISSION PROCESS', 
        to: '/admission',
        children: [
          { label: 'REGISTRATION FORM', to: '/admission#registration-form' },
          { label: 'AGE CRITERIA', to: '/admission#age-criteria' },
          { label: '6-STEP PROCESS', to: '/admission#admission-process' },
          { label: 'TRANSPORT', to: '/admission#transport' },
          { label: 'FAQS', to: '/admission#faq' },
        ]
      },
      { 
        label: 'FEE STRUCTURE', 
        to: '/fee-structure',
        children: [
          { label: 'ACADEMIC SESSION', to: '/fee-structure#academic-session' }
        ]
      },
      { label: 'AGE CRITERIA', to: '/admission#age-criteria' },
      { label: 'REGISTRATION FORM', to: '/admission#registration-form' },
    ]
  },
  { 
    label: 'CONTACT US', 
    to: '/contact',
    children: [
      { label: 'CONTACT DETAILS', to: '/contact#contact-details' },
      { label: 'LOCATION MAP', to: '/contact#location-map' },
    ]
  },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [showVisitModal, setShowVisitModal] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setOpenDropdown(null)
    const params = new window.URLSearchParams(window.location.search)
    if (
      params.get('tour') === 'open' ||
      params.get('schedule-tour') === '1' ||
      window.location.hash === '#schedule-tour'
    ) {
      setShowVisitModal(true)
    }
  }, [location])

  return (
    <header className={`ahws-header ${scrolled ? 'scrolled' : ''}`}>
      {/* Top Bar */}
      <div className="header-topbar">
        <div className="container topbar-inner">
          <div className="topbar-contact">
            <a href="tel:+918860455000">
              <i className="icon-phone">📞</i> +91 8860455000
            </a>
            <a href="mailto:info@ahws.edu.in">
              <i className="icon-mail">✉</i> info@ahws.edu.in
            </a>
          </div>
          <div className="topbar-center">
            <button
              type="button"
              className="topbar-tour-btn"
              onClick={() => setShowVisitModal(true)}
            >
              📅 Schedule Your Tour
            </button>
            <Link
              to="/admission-criteria"
              className="blink-badge"
            >
              🔴 REGISTRATION OPEN
            </Link>
          </div>
          <div className="topbar-right">
            <div className="topbar-portals">
              <a href="https://ah5000.skeducations.com/" target="_blank" rel="noopener noreferrer" className="portal-link">360° App Login</a>
            </div>
            <div className="topbar-social">
              <a href="https://www.facebook.com/profile.php?id=61555732875904" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="https://www.instagram.com/ahws.official/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
              </a>
              <a href="https://www.youtube.com/@AcademicHeightsWorldSchool" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-1.96C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.4 19.54C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75,15.02 15.5,12 9.75,8.98 9.75,15.02" fill="white"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="header-main">
        <div className="container nav-inner">
          <Link to="/" className="logo-link">
            <img
              src={`${import.meta.env.BASE_URL}WEBSITE%20GALLERY/other%20images/AHWS%20logo.png`}
              alt="Academic Heights World School Logo"
              className="logo-img"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="desktop-nav">
            <ul className="nav-list">
              {navItems.map((item) => (
                <li
                  key={item.label}
                  className={`nav-item ${item.children ? 'has-dropdown' : ''}`}
                  onMouseEnter={() => item.children && setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                  onFocus={() => item.children && setOpenDropdown(item.label)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) {
                      setOpenDropdown(null)
                    }
                  }}
                >
                  {item.to ? (
                    <NavLink
                      to={item.to}
                      className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                      aria-haspopup={item.children ? "true" : undefined}
                      aria-expanded={item.children ? (openDropdown === item.label) : undefined}
                    >
                      {item.label} {item.children && <span className="chevron">▾</span>}
                    </NavLink>
                  ) : (
                    <button 
                      className="nav-link nav-btn"
                      aria-haspopup={item.children ? "true" : undefined}
                      aria-expanded={item.children ? (openDropdown === item.label) : undefined}
                    >
                      {item.label} <span className="chevron">▾</span>
                    </button>
                  )}
                    {item.children && (
                      <ul className={`dropdown-menu ${openDropdown === item.label ? 'is-open' : ''}`}>
                        {item.children.map((child) => (
                          <li key={child.label} className={child.children ? 'has-sub-dropdown' : ''}>
                            {child.external ? (
                              <a href={child.to} target="_blank" rel="noopener noreferrer" className="dropdown-item" onClick={() => setOpenDropdown(null)}>
                                {child.label} {child.children && <span style={{float:'right'}}>›</span>}
                              </a>
                            ) : (
                              <NavLink to={child.to} className="dropdown-item" onClick={() => {
                                if (!child.children) setOpenDropdown(null);
                                const targetPath = child.to.split('#')[0] || '/';
                                  const currentPath = window.location.hash.replace('#', '').split('?')[0] || '/';
                                  if (child.to.includes('#') && currentPath === targetPath) {
                                  const id = child.to.split('#')[1];
                                  const elem = document.getElementById(id);
                                  if (elem) elem.scrollIntoView({ behavior: 'smooth' });
                                }
                              }}>
                                {child.label} {child.children && <span style={{float:'right'}}>›</span>}
                              </NavLink>
                            )}
                            
                            {child.children && (
                              <ul className="sub-dropdown-menu">
                                {child.children.map(sub => (
                                  <li key={sub.label}>
                                    {sub.external ? (
                                      <a href={sub.to} target="_blank" rel="noopener noreferrer" className="sub-dropdown-item" onClick={() => setOpenDropdown(null)}>
                                        {sub.label}
                                      </a>
                                    ) : (
                                      <NavLink to={sub.to} className="sub-dropdown-item" onClick={() => {
                                        setOpenDropdown(null);
                                        const targetPath = sub.to.split('#')[0] || '/';
                                          const currentPath = window.location.hash.replace('#', '').split('?')[0] || '/';
                                          if (sub.to.includes('#') && currentPath === targetPath) {
                                          const id = sub.to.split('#')[1];
                                          const elem = document.getElementById(id);
                                          if (elem) elem.scrollIntoView({ behavior: 'smooth' });
                                        }
                                      }}>{sub.label}</NavLink>
                                    )}
                                  </li>
                                ))}
                              </ul>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                </li>
              ))}
              <li className="nav-item nav-item-cta">
                <button
                  type="button"
                  className="nav-book-visit-btn"
                  onClick={() => setShowVisitModal(true)}
                  aria-label="Book a Campus Visit"
                >
                  📅 Book a Campus Visit
                </button>
              </li>
            </ul>
          </nav>

          {/* Mobile Hamburger */}
          <button
            className={`hamburger ${mobileOpen ? 'open' : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {/* Mobile Menu Backdrop */}
      <div className={`menu-backdrop ${mobileOpen ? 'open' : ''}`} onClick={() => setMobileOpen(false)} />

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        <div className="mobile-inner">
          <div className="mobile-cta-wrap">
            <button
              type="button"
              className="mobile-book-visit-btn"
              onClick={() => {
                setMobileOpen(false)
                setShowVisitModal(true)
              }}
              aria-label="Book a Campus Visit"
            >
              📅 Book a Campus Visit
            </button>
          </div>
          {navItems.map((item) => (
            <div key={item.label} className="mobile-item">
              {item.children ? (
                <>
                  <button
                    className="mobile-link mobile-parent"
                    onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                  >
                    {item.label}
                    <span className={`chevron-mobile ${openDropdown === item.label ? 'up' : ''}`}>▾</span>
                  </button>
                  {openDropdown === item.label && (
                    <div className="mobile-sub">
                      {item.children.map((child) => (
                        child.external ? (
                          <a key={child.label} href={child.to} target="_blank" rel="noopener noreferrer" className="mobile-sub-link" onClick={() => setMobileOpen(false)}>
                            {child.label}
                          </a>
                        ) : (
                          <NavLink key={child.label} to={child.to} className="mobile-sub-link" onClick={() => setMobileOpen(false)}>
                            {child.label}
                          </NavLink>
                        )
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <NavLink to={item.to} className="mobile-link" onClick={() => setMobileOpen(false)}>{item.label}</NavLink>
              )}
            </div>
          ))}
          <div className="mobile-social">
            <a href="https://www.facebook.com/profile.php?id=61555732875904" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="https://www.instagram.com/ahws.official/" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://www.youtube.com/@AcademicHeightsWorldSchool" target="_blank" rel="noopener noreferrer">YouTube</a>
          </div>
        </div>
      </div>

      <CampusVisitModal isOpen={showVisitModal} onClose={() => setShowVisitModal(false)} />
    </header>
  )
}
