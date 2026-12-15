import { useState } from 'react'
import { useInView } from 'react-intersection-observer'
import './Curriculum.css'
import PageBanner from '../components/PageBanner'

export default function Curriculum() {
  const [openAccordion, setOpenAccordion] = useState(null)
  const [flippedCards, setFlippedCards] = useState({})

  const toggleAccordion = (index) => {
    setOpenAccordion(openAccordion === index ? null : index)
  }

  const toggleCardFlip = (index) => {
    setFlippedCards(prev => ({ ...prev, [index]: !prev[index] }))
  }

  // Reveal animation hooks
  const { ref: curriculumRef, inView: curriculumInView } = useInView({ triggerOnce: true, threshold: 0.01, rootMargin: '100px 0px' })
  const { ref: pedagogyRef, inView: pedagogyInView } = useInView({ triggerOnce: true, threshold: 0.01, rootMargin: '100px 0px' })
  const { ref: sproutLayersRef } = useInView({ triggerOnce: true, threshold: 0.01, rootMargin: '100px 0px' })
  const { ref: hallmarkRef } = useInView({ triggerOnce: true, threshold: 0.01, rootMargin: '100px 0px' })

  // 5 Hallmark Items (Matching Bachpan / SPROUT exact infographic design)
  const hallmarkItems = [
    {
      circleText: "Aligns with NEP 2020",
      arrowText: "Our curriculum focuses on 5 domains of development for the child.",
      isReverse: false
    },
    {
      circleText: "Tech and Value Based",
      arrowText: "We understand the needs of digital age learners and equip them with value-based education.",
      isReverse: true
    },
    {
      circleText: "Fosters Multiple Intelligences",
      arrowText: "We are equipped to cater to the needs of various learners.",
      isReverse: false
    },
    {
      circleText: "Designed by Distinguished Experts",
      arrowText: "SPROUT Curriculum has been carefully crafted by understanding child psychology and needs.",
      isReverse: true
    },
    {
      circleText: "Promotes STEAM Education",
      arrowText: "We facilitate STEAM (Science, Technology, Engineering, Arts, Mathematics) Education.",
      isReverse: false
    }
  ]

  // 7 Layers of SPROUT (Exact items & flip card descriptions from official website)
  const sprout7Layers = [
    {
      num: 1,
      code: 'S-BOOKS',
      icon: '📚',
      title: 'Developmentally Appropriate Books',
      desc: 'Designed for lasting impact, our developmentally appropriate books guide learners through a structured progression in literacy and numeracy.'
    },
    {
      num: 2,
      code: 'S-SPEAK-O-PEN',
      icon: '🖊️',
      title: 'Interactive Audio Pen',
      desc: 'Our Speak-O-Pen uses advanced audio technology to enhance learning, offering 6 lakh+ files for improved pronunciation and comprehension.'
    },
    {
      num: 3,
      code: 'S-PRISMART',
      icon: '💻',
      title: 'Smart Class Content',
      desc: 'Our Smart Class content makes learning fun, using interactive tools and HD visuals to simplify concepts and align with global standards.'
    },
    {
      num: 4,
      code: 'S-360 APP',
      icon: '📱',
      title: '360° Support App',
      desc: 'Our 360° Support App is a user-friendly automation platform that streamlines all school needs for learners, parents, educators and management.'
    },
    {
      num: 5,
      code: 'SILK',
      icon: '🧩',
      title: 'Learning At-Home Kit',
      desc: 'SILK enhances parental involvement while supporting continued learning at home for children with fun, curriculum-based DIY activities.'
    },
    {
      num: 6,
      code: 'STAR',
      icon: '📋',
      title: 'Teacher Assistive Reckoner',
      desc: 'STAR is an all-in-one guide for educators, simplifying lesson planning, assessments and curriculum alignment for efficient teaching.'
    },
    {
      num: 7,
      code: 'STORE',
      icon: '🎒',
      title: 'Resource Essentials',
      desc: 'STORE is a suite of teaching aids with customisable tools and interactive resources like puppets, masks and concept cards to engage learners effectively.'
    }
  ]

  // 5+3+3+4 Stage-Wise Academic Structure
  const curriculumCards = [
    {
      icon: '🌱',
      title: 'Foundational Stage',
      classes: '5 Years (Age 3-8)',
      image: './new images/kids class/20260406_092503.jpg',
      fallback: './new images/outside Kids Play area/20260703_135811.jpg',
      desc: 'Play-based & joyful learning. Focuses on holistic child development, building curiosity, motor skills, social habits and foundational literature & numeracy.',
    },
    {
      icon: '🔍',
      title: 'Preparatory Stage',
      classes: '3 Years (Age 8-11)',
      image: './new images/kids class/20260415_110807 (1).jpg',
      fallback: './new images/outside Kids Play area/20260703_135811.jpg',
      desc: 'Discovery and Interactive Learning. Building a strong base in foundational literacy, numeracy and cognitive skills through thematic and inquiry based approaches.',
    },
    {
      icon: '🧪',
      title: 'Middle Stage',
      classes: '3 Years (Age 11-14)',
      image: './new images/composit lab/Composit Lab 1.JPG',
      fallback: './new images/composit lab/Science.JPG',
      desc: 'Learning by experience and analysis. Emphasis on conceptual understanding across sciences, mathematics, social sciences and languages with project-based learning.',
    },
    {
      icon: '🧠',
      title: 'Secondary Stage',
      classes: '4 Years (Age 14-18)',
      image: './new images/composit lab/Stage4_Secondary_Senior_12MP.jpeg',
      fallback: './new images/composit lab/Science.JPG',
      desc: 'Multidisciplinary learning & critical thinking. Rigorous preparation complemented by career counselling, competitive exam guidance and specialised stream options.',
    },
  ]

  const pedagogyApproaches = [
    { icon: '🤝', title: 'Thematic Approach (8 Themes)', desc: 'Eight unifying themes designed to help learners become sensitive, compassionate, confident and globally responsible citizens.' },
    { icon: '🎯', title: 'Project & Inquiry Based Learning', desc: 'Encouraging exploration, discovery and critical thinking through curiosity-driven projects and real-world problem solving.' },
    { icon: '🧩', title: 'Multiple Intelligences Framework', desc: 'Responding to different learning styles based on Howard Gardner\'s theory of Multiple Intelligences.' },
    { icon: '🎨', title: 'Art Integrated Education', desc: 'Combining visual & performing art to make academic concepts meaningful and memorable.' },
    { icon: '💻', title: 'Education 4.0 & Smart Tech', desc: <>Rethinking education for the 21<sup>st</sup> century with technology, digital interactive tools &amp; experiential learning.</> },
  ]

  const balvatikaThemes = [
    { num: 'Theme 1', title: 'This is Me' },
    { num: 'Theme 2', title: 'Summer Sunshine' },
    { num: 'Theme 3', title: 'Wonder Wheels' },
    { num: 'Theme 4', title: 'Downpour with Rain' },
    { num: 'Theme 5', title: 'Healthy Eating Habits' },
    { num: 'Theme 6', title: 'Delhi (Balvatika 1) & Our Country (Balvatika 2)' },
    { num: 'Theme 7', title: 'Winter Season' },
    { num: 'Theme 8', title: 'Animals and their Habitats (Balvatika 1) & Animals and Plants (Balvatika 2)' },
  ]

  const examSchedule = [
    { term: 'Term I', type: 'Periodic Assessment I', dates: 'July 2027' },
    { term: 'Term I', type: 'Mid-Term Examination', dates: 'September 2027' },
    { term: 'Term I', type: 'Periodic Assessment II', dates: 'November 2027' },
    { term: 'Term II', type: 'Periodic Assessment III', dates: 'January 2028' },
    { term: 'Term II', type: 'Annual Examination', dates: 'March 2028' },
  ]

  const textbookSections = [
    {
      title: 'Balvatika 1 (Pre-Primary)',
      icon: '🧒',
      books: [
        'Foundational Rhymes and Stories',
        'Foundational Literacy Skill and WorkBook',
        'Foundational General Awareness Skill Book',
        'Foundational Hindi ज्ञान पुस्तिका',
        'Foundational Numeracy Skill Book',
        'Foundational Art Skill Book',
        'Foundational Phonics Skill Book',
        'Foundational Pattern Skill Book',
        'Theme Book 1: This is Me',
        'Theme Book 2: Summer Sunshine',
        'Theme Book 3: Wonder Wheels',
        'Theme Book 4: Downpour with Rain',
        'Theme Book 5: Healthy Eating Habits',
        'Theme Book 6: Delhi',
        'Theme Book 7: Winter Season',
        'Theme Book 8: Animals and their Habitats',
      ],
    },
    {
      title: 'Balvatika 2 (Pre-Primary)',
      icon: '🧒',
      books: [
        'Foundational Rhymes and Stories',
        'Foundational Literacy Skill Book',
        'Foundational Literacy Writing Book',
        'Foundational General Awareness Skill Book',
        'Foundational Hindi ज्ञान पुस्तिका',
        'Foundational Hindi सुलेख माला',
        'Foundational Numeracy Skill Book',
        'Foundational Art Skill Book',
        'Foundational Phonics Skill Book',
        'Theme Book 1: This is Me',
        'Theme Book 2: Summer Sunshine',
        'Theme Book 3: Wonder Wheels',
        'Theme Book 4: Downpour with Rain',
        'Theme Book 5: Healthy Eating Habits',
        'Theme Book 6: Our Country',
        'Theme Book 7: Winter Season',
        'Theme Book 8: Animals and Plants',
      ],
    },
    {
      title: 'Balvatika 3 (Pre-Primary)',
      icon: '🧒',
      books: [
        'Foundational Rhymes and Stories',
        'Foundational Literacy Skill Book',
        'Foundational Literacy Writing Book',
        'Foundational General Awareness Skill Book',
        'Foundational Hindi सुलेख माला',
        'Foundational Hindi ज्ञान पुस्तिका',
        'Foundational Numeracy Skill Book',
        'Foundational Art Skill Book',
        'Foundational Phonics Skill Book',
      ],
    },
    {
      title: 'Class 1 (Primary)',
      icon: '📗',
      books: [
        'Sparkles (English – Term I & II)',
        'Maths Maxima (Mathematics – Term I & II)',
        'Nimbus (Term I & II)',
        'Hindi: Spriha (स्पृहा – Term I & II)',
        'GenKnow (G.K.)',
        'Virtual Era (Computer)',
        'Art & Activity',
        'Art File',
      ],
    },
    {
      title: 'Class 2 (Primary)',
      icon: '📗',
      books: [
        'Sparkles (English – Term I & II)',
        'Maths Maxima (Mathematics – Term I & II)',
        'Nimbus (Term I & II)',
        'Hindi: Spriha (स्पृहा – Term I & II)',
        'GenKnow (G.K.)',
        'Virtual Era (Computer)',
        'Art & Activity',
      ],
    },
    {
      title: 'Class 3 (Primary)',
      icon: '📗',
      books: [
        'Sparkles (English – Term I & II)',
        'Maths Maxima (Mathematics – Term I & II)',
        'Nimbus (General, Social & Environmental Sciences – Term I & II)',
        'Hindi: Spriha (स्पृहा – Term I & II)',
        'GenKnow (G.K.)',
        'Virtual Era (Computer)',
        'Art & Activity',
        'Robotics Science (STEM Education)',
      ],
    },
    {
      title: 'Class 4 (Primary)',
      icon: '📗',
      books: [
        'Sparkles (English – Term I & II)',
        'Maths Maxima (Mathematics – Term I & II)',
        'Nimbus (General, Social & Environmental Sciences – Term I & II)',
        'Hindi: Spriha (स्पृहा – Term I & II)',
        'GenKnow (G.K.)',
        'Virtual Era (Computer)',
        'Art & Activity',
        'Robotics Science (STEM Education)',
      ],
    },
    {
      title: 'Class 5 (Primary)',
      icon: '📗',
      books: [
        'Sparkles (English – Term I & II)',
        'Maths Maxima (Mathematics – Term I & II)',
        'Nimbus (General, Social & Environmental Sciences – Term I & II)',
        'Hindi: Spriha (हिंदी – स्पृहा)',
        'Sanskrit: Anandam (संस्कृत – आनन्दम्)',
        'GenKnow (G.K.)',
        'Virtual Era (Computer)',
        'Art & Activity',
        'Robotics Science (STEM Education)',
      ],
    },
    {
      title: 'Class 6 (Middle)',
      icon: '📘',
      books: [
        'Sparkles (English)',
        'Petals (English Grammar)',
        'Maths Maxima (Maths)',
        'Nimbus (Science)',
        'Sapphire (Social Sciences)',
        'Hindi: Spriha (हिंदी – स्पृहा)',
        'Sanskrit: Anandam (संस्कृत – आनन्दम्)',
        'Virtual Era (Computer)',
        'GenKnow (G.K.)',
        'Safety Troop (Life Skills)',
        'My Map Book',
      ],
    },
    {
      title: 'Class 7 (Middle)',
      icon: '📘',
      books: [
        'Sparkles (English)',
        'Petals (English Grammar)',
        'Maths Maxima (Maths)',
        'Nimbus (Science)',
        'Sapphire (Social Sciences)',
        'Hindi: Spriha (हिंदी – स्पृहा)',
        'Sanskrit: Anandam (संस्कृत – आनन्दम्)',
        'Virtual Era (Computer)',
        'GenKnow (G.K.)',
        'Safety Troop (Life Skills)',
        'My Map Book',
      ],
    },
    {
      title: 'Class 8 (Middle)',
      icon: '📘',
      books: [
        'Sparkles (English)',
        'Petals (English Grammar)',
        'Maths Maxima (Maths)',
        'Nimbus (Science)',
        'Sapphire (Social Sciences)',
        'Hindi: Spriha (हिंदी – स्पृहा)',
        'Sanskrit: Anandam (संस्कृत – आनन्दम्)',
        'Virtual Era (Computer)',
        'GenKnow (G.K.)',
        'Safety Troop (Life Skills)',
        'My Map Book',
      ],
    },
    {
      title: 'Class 9 (Secondary)',
      icon: '📕',
      books: [
        'NCERT English: Beehive & Moments (Supplementary Reader)',
        'NCERT Hindi (Course A): Kshitij – Part 1 & Kritika – Part 1',
        'NCERT Hindi (Course B): Sparsh – Part 1 & Sanchayan – Part 1',
        'NCERT Mathematics (Class IX)',
        'NCERT Science (Class IX)',
        'NCERT Social Science – History: India and the Contemporary World – I',
        'NCERT Social Science – Geography: Contemporary India – I',
        'NCERT Social Science – Political Science: Democratic Politics – I',
        'NCERT Social Science – Economics',
        'Information Technology',
      ],
    },
    {
      title: 'Class 10 (Secondary)',
      icon: '📕',
      books: [
        'NCERT English: First Flight & Footprints Without Feet (Supplementary Reader)',
        'NCERT Hindi (Course A): Kshitij – Part 2 & Kritika – Part 2',
        'NCERT Hindi (Course B): Sparsh – Part 2 & Sanchayan – Part 2',
        'NCERT Mathematics (Class X)',
        'NCERT Science (Class X)',
        'NCERT Social Science – History: India and the Contemporary World – II',
        'NCERT Social Science – Geography: Contemporary India – II',
        'NCERT Social Science – Political Science: Democratic Politics – II',
        'NCERT Social Science – Economics: Understanding Economic Development',
        'Information Technology',
      ],
    },
    { title: 'Classes 11–12 (Senior Secondary)', icon: '📙', books: ['Stream-specific NCERT Textbooks', 'Physics / Accounts / History', 'Chemistry / Business Studies / Political Science', 'Mathematics / Economics / Geography', 'English Core / Hindi Core', 'Computer Science / Physical Education'] },
  ]

  return (
    <main className="curriculum-page">
      <PageBanner title="Curriculum" image="./new images/Smart class/Stage3_Middle_Years_24MP.jpg" />

      {/* ── Section 1: SPROUT Curriculum Overview & Hallmark Banners ── */}
      <section className="acad-curriculum" id="sprout-curriculum">
        <div className="container">
          <h2 className="section-title">The SPROUT Curriculum</h2>
          <div className="divider-line" />
          <p className="acad-subtitle">
            <strong>SPROUT is our exclusively in-house designed curriculum.</strong> Aligned with <strong>NEP-2020</strong>, <strong>NCF-2023</strong> and the <strong>NIPUN Bharat Mission</strong>, our SPROUT curriculum holistically develops every learner 360°, integrating scholastic pedagogies, life skills, value education, critical thinking and future-ready abilities into practical real-life experiences.
          </p>

          {/* 🌟 Visual Hallmark of Our SPROUT Curriculum (Arrow & Circle Rows) */}
          <div ref={hallmarkRef} className="sprout-hallmark-container">
            <p className="hallmark-header-tag">Curiosity takes root through project-based learning</p>
            <h3 className="hallmark-main-title">
              Hallmark of Our <span>SPROUT</span> Curriculum
            </h3>

            <div className="hallmark-list">
              {hallmarkItems.map((item, idx) => (
                <div key={idx} className={`hallmark-row ${item.isReverse ? 'reverse' : ''}`}>
                  {!item.isReverse ? (
                    <>
                      <div className="hallmark-circle">
                        <span>{item.circleText}</span>
                      </div>
                      <div className="hallmark-arrow-box">
                        {item.arrowText}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="hallmark-arrow-box">
                        {item.arrowText}
                      </div>
                      <div className="hallmark-circle">
                        <span>{item.circleText}</span>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* SPROUT Infographic Card */}
          <div className="acad-infographic-card" style={{ marginTop: '40px' }}>
            <div className="infographic-header">
              <span className="infographic-badge">In-House Pedagogical Framework</span>
              <h3 className="infographic-title">What SPROUT Stands For</h3>
            </div>
            <div className="infographic-img-wrap">
              <img src="./WEBSITE GALLERY/other images/Sprout infographic.png" alt="What SPROUT Stands For Infographic" />
            </div>
          </div>

          {/* 🌟 7 Layers of SPROUT (Interactive 3D Flip Cards with Numbers) */}
          <div ref={sproutLayersRef} className="sprout-layers-section" style={{ marginTop: '56px' }}>
            <div className="sprout-layers-header">
              <h3 className="sub-section-title">7 Layers of SPROUT Curriculum</h3>
              <p className="sub-section-desc">Designed for lasting impact. Tap any card below to explore each layer's specialised learning tools and technology.</p>
            </div>

            <div className="sprout-7layers-grid">
              {sprout7Layers.map((layer, idx) => (
                <div key={idx} className="layer-item-wrapper">
                  <div className="layer-big-number">{layer.num}</div>
                  <div
                    className={`sprout-flip-card ${flippedCards[idx] ? 'flipped' : ''}`}
                  >
                    <div className="sprout-flip-inner">
                      {/* Front Side */}
                      <div className="sprout-flip-front">
                        <span className="sprout-capsule-badge">🌱 {layer.code}</span>
                        <div className="sprout-card-icon">{layer.icon}</div>
                        <h4 className="sprout-card-title">{layer.title}</h4>
                        <button
                          className="sprout-flip-hint flip-btn"
                          onClick={() => toggleCardFlip(idx)}
                          aria-label={`Flip to see details of ${layer.title}`}
                        >
                          📋 Tap to See Details 🔄
                        </button>
                      </div>

                      {/* Back Side */}
                      <div className="sprout-flip-back">
                        <h5>{layer.code}</h5>
                        <p>{layer.desc}</p>
                        <button
                          className="sprout-flip-hint-back flip-btn"
                          onClick={() => toggleCardFlip(idx)}
                          aria-label="Flip back"
                          style={{ marginTop: '12px', color: '#aed581', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase' }}
                        >
                          ↩️ Flip Back
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Child Growth Through SPROUT SVG Infographic Card */}
          <div className="acad-infographic-card" style={{ marginTop: '48px' }}>
            <div className="infographic-header">
              <span className="infographic-badge">Holistic Learner Progression</span>
              <h3 className="infographic-title">Growth Through SPROUT</h3>
              <p style={{ color: 'var(--text-muted)', marginTop: '8px', fontSize: '0.98rem' }}>
                Demonstrating how our learners grow in intellect, creativity, social responsibility and character through our integrated SPROUT curriculum.
              </p>
            </div>
            <div className="infographic-img-wrap" style={{ background: '#ffffff', padding: '16px', borderRadius: '16px' }}>
              <img 
                src="./WEBSITE GALLERY/other images/Child growth through Sprout.svg" 
                alt="Child Growth Through SPROUT Curriculum" 
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
          </div>

        </div>
      </section>

      {/* ── Section: AHWS Learning Journey (3x2 Grid) ── */}
      <section className="learning-journey-section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">The AHWS Learning Journey</h2>
            <div className="divider-line" />
            <p className="section-desc" style={{ marginTop: '15px' }}>
              A continuous 6-step cycle empowering learners from foundational concepts to future-ready success.
            </p>
          </div>
          
          <div className="learning-journey-grid">
            {[
              { num: '01', title: 'LEARN', desc: 'Absorbing core concepts through engaging, developmentally appropriate foundational pedagogy.' },
              { num: '02', title: 'EXPLORE', desc: 'Investigating ideas deeply through project-based discovery and curiosity-driven inquiry.' },
              { num: '03', title: 'CREATE', desc: 'Applying integrated knowledge to construct original thoughts, prototypes and real-world solutions.' },
              { num: '04', title: 'COLLABORATE', desc: 'Working dynamically alongside peers to develop teamwork, empathy and social intelligence.' },
              { num: '05', title: 'LEAD', desc: 'Taking initiative, communicating confidently and owning personal educational milestones.' },
              { num: '06', title: 'THRIVE', desc: 'Achieving holistic academic success and building the resilience required for a dynamic future.' }
            ].map((item, idx) => (
              <div key={idx} className="learning-journey-card">
                <div className="journey-card-header">
                  <span className="journey-step-num">{item.num}</span>
                  <h3 className="journey-card-title">{item.title}</h3>
                </div>
                <p className="journey-card-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="acad-stages-section bg-light" id="academic-stages">
        <div className="container">
          <h2 className="section-title">Academic Stages (NEP 5+3+3+4 Structure)</h2>
          <div className="divider-line" />
          <p className="acad-subtitle">Tailored learning stages designed to nurture age-appropriate developmental milestones based on Howard Gardner's Theory of Multiple Intelligences.</p>

          <div ref={curriculumRef} className={`acad-curriculum-grid ${curriculumInView ? 'in-view' : ''}`}>
            {curriculumCards.map((card, i) => (
              <div key={i} className="acad-curriculum-card" style={{ animationDelay: `${i * 0.15}s` }}>
                {card.image && (
                  <div className="acad-card-img-wrap" style={{ height: '160px', borderRadius: '10px', overflow: 'hidden', marginBottom: '14px' }}>
                    <img 
                      src={card.image} 
                      alt={card.title} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                      loading="lazy" 
                      onError={(e) => {
                        if (card.fallback && e.currentTarget.src !== card.fallback) {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = card.fallback;
                        }
                      }}
                    />
                  </div>
                )}
                <div className="acad-curriculum-icon">{card.icon}</div>
                <span className="acad-curriculum-badge">{card.classes}</span>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Section 3: Pedagogical Approach ── */}
      <section className="acad-pedagogy" id="pedagogy">
        <div className="container">
          <h2 className="section-title">Our Pedagogical Approach</h2>
          <div className="divider-line" />
          <p className="acad-subtitle">We strongly believe in Howard Gardner's Theory of Multiple Intelligences, ensuring that the needs of each learner are met uniquely through our diverse pedagogical toolkit.</p>
          
          <div ref={pedagogyRef} className={`acad-pedagogy-grid-6 ${pedagogyInView ? 'in-view' : ''}`}>
            {pedagogyApproaches.map((feat, i) => (
              <div key={i} className="acad-pedagogy-card" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="acad-pedagogy-card-icon">{feat.icon}</div>
                <div>
                  <h4>{feat.title}</h4>
                  <p>{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '48px', background: '#f8fafc', borderRadius: '16px', padding: '32px 28px', border: '1px solid #e2e8f0' }}>
            <h3 style={{ color: 'var(--primary)', fontSize: '1.35rem', fontWeight: 800, textAlign: 'center', marginBottom: '8px' }}>
              Themes for Classes Balvatika 1 &amp; 2
            </h3>
            <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '24px', fontSize: '0.95rem' }}>
              Eight foundational themes guiding joyful, experiential learning across Balvatika 1 and Balvatika 2.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px' }}>
              {balvatikaThemes.map((t, idx) => (
                <div key={idx} style={{ background: '#ffffff', borderRadius: '12px', padding: '16px 18px', border: '1px solid #e2e8f0', borderLeft: '4px solid var(--secondary)', boxShadow: '0 2px 8px rgba(0,33,71,0.04)' }}>
                  <span style={{ display: 'inline-block', fontSize: '0.75rem', fontWeight: 800, color: 'var(--primary)', background: 'rgba(255,199,0,0.22)', padding: '3px 10px', borderRadius: '999px', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    {t.num}
                  </span>
                  <h4 style={{ margin: 0, color: 'var(--primary)', fontSize: '0.98rem', fontWeight: 700, lineHeight: 1.4 }}>
                    {t.title}
                  </h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 4: Examination Schedule ── */}
      <section className="acad-exams bg-light" id="examination">
        <div className="container">
          <h2 className="section-title">Examination Schedule 2027-28</h2>
          <div className="divider-line" />
          <div className="acad-table-wrap">
            <table className="acad-exam-table">
              <thead>
                <tr>
                  <th>Term</th>
                  <th>Examination Type</th>
                  <th>Tentative Dates</th>
                </tr>
              </thead>
              <tbody>
                {examSchedule.map((row, i) => (
                  <tr key={i}>
                    <td>{row.term}</td>
                    <td>{row.type}</td>
                    <td><span className="acad-date-badge">{row.dates}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="acad-exam-note">
            📌 <em>Detailed date sheets will be shared via circulars and the 360° App well in advance. Parents are requested to ensure regular attendance during examination weeks.</em>
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '24px' }}>
            <a href="./documents website/Academic Planner (2026-27).pdf" target="_blank" rel="noopener noreferrer" className="acad-download-btn">
              📅 Download Academic Planner (2027-28)
            </a>
          </div>
        </div>
      </section>

      {/* ── Section 5: Prescribed Textbooks ── */}
      <section className="acad-textbooks" id="textbooks">
        <div className="container">
          <h2 className="section-title">List of Textbooks</h2>
          <div className="divider-line" />
          <p className="acad-textbooks-intro">
            Below is the list of prescribed NCERT and CBSE textbooks for each grade group.
          </p>
          <div className="acad-accordion">
            {textbookSections.map((section, i) => (
              <div key={i} className={`acad-accordion-item ${openAccordion === i ? 'open' : ''}`}>
                <button
                  className="acad-accordion-header"
                  onClick={() => toggleAccordion(i)}
                  aria-expanded={openAccordion === i}
                >
                  <span className="acad-accordion-icon">{section.icon}</span>
                  <span className="acad-accordion-title">{section.title}</span>
                  <span className="acad-accordion-chevron">{openAccordion === i ? '−' : '+'}</span>
                </button>
                <div className="acad-accordion-body">
                  <ul>
                    {section.books.map((book, j) => (
                      <li key={j}>📖 {book}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  )
}






