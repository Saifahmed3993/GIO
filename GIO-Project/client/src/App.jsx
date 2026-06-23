import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Menu, X } from 'lucide-react';
import './index.css';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [email, setEmail] = useState('');
  const [subscribeStatus, setSubscribeStatus] = useState('');
  const [openFaq, setOpenFaq] = useState(null);

  // Handle scroll events for navbar and scroll animations
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Active section tracking
      const sections = ['home', 'about', 'meet-gino', 'how-it-works', 'activities', 'products', 'sponsors', 'discounts', 'team', 'faq', 'join'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 150) {
          setActiveSection(section);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer — re-runs on every render so dynamic elements are caught
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    setTimeout(() => {
      document.querySelectorAll('.fade-up:not(.visible)').forEach((el) => observer.observe(el));
    }, 100);
    return () => observer.disconnect();
  });

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;

    try {
      setSubscribeStatus('loading');
      // Replace with actual API endpoint
      const res = await axios.post('http://localhost:5000/api/subscribe', { email });
      setSubscribeStatus('success');
      setEmail('');
      setTimeout(() => setSubscribeStatus(''), 3000);
    } catch (err) {
      console.error(err);
      setSubscribeStatus('error');
      setTimeout(() => setSubscribeStatus(''), 3000);
    }
  };

  const navLinks = [
    { id: 'about', label: 'About' },
    { id: 'meet-gino', label: 'Meet Gino' },
    { id: 'how-it-works', label: 'How It Works' },
    { id: 'activities', label: 'Activities' },
    { id: 'products', label: 'Products' },
    { id: 'sponsors', label: 'Sponsors' },
    { id: 'discounts', label: 'Discounts' },
    { id: 'team', label: 'Team' },
    { id: 'faq', label: 'FAQ' },
  ];

  return (
    <>
      {/* NAVBAR */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`} id="navbar">
        <div className="nav-container">
          {/* Logo */}
          <a href="#home" className="nav-logo">
            <div className="nav-logo-box">
              <img src="/lastlogo.PNG" alt="GIO Logo" className="nav-logo-img" />
            </div>
          </a>

          {/* Desktop Links - centered pill */}
          <div className="nav-pill">
            <ul className="nav-links">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <a href="#join" className="nav-cta-btn" onClick={() => setIsMenuOpen(false)}>
            Get Started
          </a>

          {/* Hamburger */}
          <button className="hamburger" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Menu">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="mobile-menu">
            {navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`} className={`mobile-link ${activeSection === link.id ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>
                {link.label}
              </a>
            ))}
            <a href="#join" className="nav-cta-btn mobile-cta" onClick={() => setIsMenuOpen(false)}>Get Started</a>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-bg-blobs">
          <div className="blob blob-1"></div>
          <div className="blob blob-2"></div>
          <div className="blob blob-3"></div>
        </div>
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge fade-up">
              <span className="badge-dot"></span>
              Think · Feel · Move · Express
            </div>
            <h1 className="hero-title fade-up" style={{ transitionDelay: '100ms' }}>
              <span className="title-get">Get It</span>
              <span className="title-out">Out</span>
              <span className="title-loud">Very Loud</span>
            </h1>
            <p className="hero-subtitle fade-up" style={{ transitionDelay: '200ms' }}>
              Our project transforms <strong>Cognitive Behavioral Therapy (CBT)</strong> from theory into action. We blend scientific guidance with art, acting, and physical movement to help people safely release emotions.
            </p>
            <p className="hero-tagline fade-up" style={{ transitionDelay: '300ms' }}>
              GIO – because your emotions deserve a way out.
            </p>
            <div className="hero-buttons fade-up" style={{ transitionDelay: '400ms' }}>
              <a href="#how-it-works" className="btn btn-primary btn-lg">Start Your Journey</a>
              <a href="#about" className="btn btn-outline btn-lg">Learn More</a>
            </div>
            <div className="hero-stats fade-up" style={{ transitionDelay: '500ms' }}>
              <div className="stat-item">
                <span className="stat-number">3</span>
                <span className="stat-label">Core Methods</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">CBT</span>
                <span className="stat-label">Science Based</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">100%</span>
                <span className="stat-label">Safe Space</span>
              </div>
            </div>
          </div>
          <div className="hero-illustration fade-up" style={{ transitionDelay: '300ms' }}>
            <div className="illustration-wrapper">
              <img src="/lastlogo.PNG" alt="GIO Logo" className="hero-img" />
              <div className="floating-card card-art">
                <div className="card-emoji">🎨</div>
                <div className="card-text">Paint It Out</div>
              </div>
              <div className="floating-card card-move">
                <div className="card-emoji">🤸</div>
                <div className="card-text">Move It Out</div>
              </div>
              <div className="floating-card card-act">
                <div className="card-emoji">🎭</div>
                <div className="card-text">Act It Out</div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-wave">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#ffffff" />
          </svg>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about" id="about">
        <div className="container">
          <div className="section-header fade-up">
            <div className="section-tag">Why GIO?</div>
            <h2 className="section-title">Breaking the Barriers of <span className="highlight-green">Emotional Expression</span></h2>
            <p className="section-desc">Stress, fear of judgment, and social stigma often keep emotions trapped. We remove those barriers, creating a space where you can paint it out, act it out, or move it out.</p>
          </div>
          <div className="about-cards">
            {[
              { id: 'calm', icon: 'bi-peace', title: 'Calm', desc: 'Find your inner peace through guided breathing, mindful movement, and creative expression techniques.', color: 'lavender' },
              { id: 'balance', icon: 'bi-infinity', title: 'Balance', desc: 'Restore emotional equilibrium by channeling feelings into art and body-based therapeutic practices.', color: 'green' },
              { id: 'approachable', icon: 'bi-people-fill', title: 'Approachable', desc: 'No clinical setting required. Our sessions are friendly, welcoming and designed for everyone.', color: 'yellow' },
              { id: 'safe', icon: 'bi-shield-check', title: 'Safe', desc: 'A judgment-free zone where every emotion is valid and every expression is honored with care.', color: 'white' }
            ].map((card, i) => (
              <div key={card.id} className={`about-card card-${card.color} fade-up`} style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="about-icon"><i className={`bi ${card.icon}`}></i></div>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEET GINO SECTION */}
      <section className="meet-gino" id="meet-gino">
        <div className="container">
          <div className="meet-gino-inner">
            <div className="gino-visual-col fade-up">
              <div className="gino-img-wrap">
                <img src="/geno.PNG" alt="Gino Character" className="gino-character-img" />
                <span className="gino-float-tag tag-purple" style={{ top: '8%', left: '-10px' }}><i className="bi bi-emoji-smile"></i> Joy</span>
                <span className="gino-float-tag tag-blue"   style={{ top: '30%', right: '-14px' }}><i className="bi bi-emoji-tear"></i> Sadness</span>
                <span className="gino-float-tag tag-red"    style={{ top: '55%', left: '-14px' }}><i className="bi bi-emoji-angry"></i> Anger</span>
                <span className="gino-float-tag tag-yellow" style={{ bottom: '18%', right: '-10px' }}><i className="bi bi-emoji-expressionless"></i> Fear</span>
                <span className="gino-float-tag tag-green"  style={{ bottom: '4%', left: '20%' }}><i className="bi bi-emoji-neutral"></i> Calm</span>
              </div>
            </div>
            <div className="gino-text-col fade-up">
              <div className="section-tag" style={{ marginBottom: '16px' }}>Meet the Character</div>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '24px' }}>
                Meet <span className="highlight-purple">Gino</span>
              </h2>
              <div className="gino-divider"></div>
              <p className="gino-desc">
                Gino is the <strong>heart of our project</strong>. He represents the thoughts, emotions, and challenges that many of us experience every day.
              </p>
              <p className="gino-desc" style={{ marginTop: '16px' }}>
                The different pieces inside his brain symbolize the emotions that shape how we feel, think, and behave. Through Gino's journey, we aim to help people better <strong>understand their emotions</strong> and discover healthy ways to manage them.
              </p>
              <div className="gino-divider" style={{ marginTop: '32px', marginBottom: '32px' }}></div>
              <div className="section-tag" style={{ marginBottom: '16px' }}>
                <i className="bi bi-mortarboard-fill me-1"></i> About Our Team
              </div>
              <p className="gino-desc">
                We are a <strong>Mass Communication</strong> graduation project team focused on raising awareness about mental health through <strong>Cognitive Behavioral Therapy (CBT)</strong>. Our goal is to make mental health support more accessible by helping people understand their emotions and develop positive coping skills.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-it-works" id="how-it-works">
        <div className="container">
          <div className="section-header fade-up">
            <div className="section-tag">The Process</div>
            <h2 className="section-title">How <span className="highlight-purple">GIO Works</span></h2>
          </div>
          <div className="steps-wrapper">
            <div className="step-connector"></div>
            <div className="steps-grid">
              {[
                { num: '01', icon: 'bi-lightbulb', title: 'Think', desc: 'Understand your emotions through CBT-based cognitive frameworks. Identify patterns and triggers with guided reflection.' },
                { num: '02', icon: 'bi-heart-pulse-fill', title: 'Feel', desc: 'Acknowledge and validate your feelings in a safe, supported environment without judgment or shame.' },
                { num: '03', icon: 'bi-person-walking', title: 'Move', desc: 'Release stored emotional energy through dance, yoga, and expressive physical movement exercises.' },
                { num: '04', icon: 'bi-stars', title: 'Express', desc: 'Give your emotions a voice through art, drama, and creative storytelling techniques.' }
              ].map((step, i) => (
                <div key={step.num} className="step-item fade-up" style={{ transitionDelay: `${i * 100}ms` }}>
                  <div className="step-number">{step.num}</div>
                  <div className="step-card">
                    <div className="step-icon"><i className={`bi ${step.icon}`}></i></div>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ACTIVITIES SECTION */}
      <section className="activities" id="activities">
        <div className="container">
          <div className="section-header fade-up">
            <div className="section-tag">Our Therapies</div>
            <h2 className="section-title">Three Ways to <span className="highlight-green">Let It Out</span></h2>
          </div>
          <div className="activities-grid">
            {[
              { id: 'art', icon: 'bi-palette-fill', title: 'Paint It Out', sub: 'Art Therapy', desc: "Use colors, brushstrokes, and shapes to express what words can't. No artistic skill required — just your emotions on canvas.", items: ['Emotion mapping through color', 'Collage & mixed media', 'Mindful sketching sessions'] },
              { id: 'move', icon: 'bi-activity', title: 'Move It Out', sub: 'Movement Therapy', desc: 'Your body holds emotions. Release them through guided movement, dance, and physical expression exercises.', items: ['Expressive dance sessions', 'Somatic movement therapy', 'Mindful yoga flows'] },
              { id: 'act', icon: 'bi-camera-reels-fill', title: 'Act It Out', sub: 'Drama Therapy', desc: 'Step into stories, roles, and scenes that let you explore emotions safely through the power of performance.', items: ['Psychodrama exercises', 'Role-play therapy', 'Story-based expression'] }
            ].map((act, i) => (
              <div key={act.id} className={`activity-card activity-${act.id} fade-up`} style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="activity-visual">
                  <i className={`bi ${act.icon} activity-icon-main`}></i>
                </div>
                <div className="activity-content">
                  <h3>{act.title}</h3>
                  <p className="activity-subtitle">{act.sub}</p>
                  <p>{act.desc}</p>
                  <ul className="activity-list">
                    {act.items.map((item, j) => <li key={j}><i className="bi bi-check-circle-fill"></i>{item}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section id="products" style={{ padding: '100px 0', backgroundColor: '#FFF9F4' }}>
        <div className="container">
          <div className="section-header fade-up">
            <div className="section-tag">GIO Shop</div>
            <h2 className="section-title">Our <span className="highlight-green">Products</span></h2>
            <p className="section-desc">Express yourself with GIO-branded merchandise crafted with love and purpose.</p>
          </div>
          <div className="row g-4 justify-content-center">
            {[
              { img: 'product1.jpg', name: 'GIO T-Shirt', desc: 'Wear your emotions proudly.' },
              { img: 'product2.jpg', name: 'GIO Tote Bag', desc: 'Carry your feelings, not your stress.' },
              { img: 'product3.jpg', name: 'GIO Notebook', desc: 'Journal your journey to healing.' },
            ].map((p, i) => (
              <div key={i} className="col-12 col-sm-6 col-md-4 fade-up" style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="card h-100 border-0" style={{ borderRadius: '20px', overflow: 'hidden', boxShadow: '0 8px 32px rgba(189,175,216,0.18)' }}>
                  <img src={`/products/${p.img}`} alt={p.name} style={{ height: '280px', objectFit: 'cover', width: '100%' }} />
                  <div className="card-body text-center" style={{ padding: '24px' }}>
                    <h4 style={{ fontFamily: 'Fredoka One, cursive', color: 'var(--dark)', marginBottom: '8px' }}>{p.name}</h4>
                    <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', marginBottom: '16px' }}>{p.desc}</p>
                    <a href="https://www.instagram.com/gio_get_it_out" target="_blank" rel="noreferrer" className="btn btn-primary">Order Now</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPONSORS SECTION */}
      <section id="sponsors" style={{ padding: '100px 0', backgroundColor: '#fff' }}>
        <div className="container">
          <div className="section-header fade-up">
            <div className="section-tag">Partners</div>
            <h2 className="section-title">Sponsors & <span className="highlight-purple">Partners</span></h2>
            <p className="section-desc">Proudly supported by organizations that believe in mental health awareness.</p>
          </div>
          <div className="fade-up" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: '28px' }}>
            {['IMG_5435.PNG', 'IMG_5436.PNG', 'IMG_5437.PNG', 'IMG_5438.PNG', 'IMG_5439.PNG', 'IMG_5440.PNG', 'IMG_5441.PNG', 'IMG_5442.PNG', 'IMG_5443.PNG', 'IMG_5444.PNG', 'IMG_5445.PNG', 'IMG_5446.PNG', 'IMG_5447.PNG', 'IMG_5448.PNG', 'IMG_5449.PNG', 'IMG_5451.PNG', 'IMG_5454.PNG'].map((sponsor, i) => (
              <div key={i} style={{ width: '110px', height: '110px', background: '#f9f9f9', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '10px', boxShadow: '0 4px 16px rgba(0,0,0,0.06)', transition: '0.3s', cursor: 'pointer' }}
                onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(189,175,216,0.32)'; }}
                onMouseOut={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.06)'; }}
              >
                <img src={`/sponsors/${sponsor}`} alt="Sponsor" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DISCOUNTS SECTION */}
      <section id="discounts" className="discounts-section">
        <div className="container">
          <div className="section-header fade-up">
            <div className="section-tag">Exclusive Offers</div>
            <h2 className="section-title">Partner <span className="highlight-purple">Discounts</span></h2>
            <p className="section-desc">Show your GIO ticket and enjoy exclusive discounts from our partners.</p>
          </div>
          <div className="discounts-grid fade-up">
            {[
              { img: '1 (1).png', name: 'White House', pct: '10%', desc: 'Save 10% on your next visit to White House Addiction Treatment Center' },
              { img: '2 (1).png', name: 'Expressive Arts Egypt', pct: '15%', desc: 'Save 15% on any workshop & the upcoming Expressive Arts Egypt festival' },
              { img: '3 (1).png', name: 'Fidelle', pct: '10%', desc: 'Save on your first order — promo code: GIO10' },
              { img: '4 (1).png', name: 'Dr. Sara Habiba', pct: '30%', desc: 'Save 30% on your online sessions at Dr. Sara Habiba' },
              { img: '5 (1).png', name: 'Dr. Sara Habiba', pct: '20%', desc: 'Save 20% on lectures at Dr. Sara Habiba' },
              { img: '6 (1).png', name: 'Team Tennis Academy', pct: '15%', desc: 'Save 15% at Team Tennis Academy' },
              { img: '7 (1).png', name: 'Knights Ethics Academy', pct: '10%', desc: "Save 10% at Knights Ethics Equestrian Center — Valid until 1st of July" },
              { img: '8 (1).png', name: 'My Mental Health EG', pct: '15%', desc: 'Save 15% at My Mental Health EG' },
            ].map((d, i) => (
              <div key={i} className="coupon-ticket fade-up" style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="coupon-logo-side">
                  <img src={`/discounts/${d.img}`} alt={d.name} className="coupon-full-img" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM SECTION */}
      <section id="team" className="team-section">
        <div className="team-inner">
          <div className="team-img-col fade-up">
            <img src="/Team-Member.png" alt="GIO Graduation Project Team" />
          </div>
          <div className="team-text-col fade-up">
            <div className="section-tag" style={{ marginBottom: '16px' }}>🎓 About Our Team</div>
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '24px' }}>The <span className="highlight-purple">GIO Team</span></h2>
            <div className="team-divider"></div>
            <p className="team-desc">
              We are a <strong>Mass Communication</strong> graduation project team focused on raising awareness about mental health through <strong>Cognitive Behavioral Therapy (CBT)</strong>.
            </p>
            <p className="team-desc" style={{ marginTop: '16px' }}>
              Our goal is to make mental health support more accessible — helping people understand their emotions and develop positive coping skills through art, movement, and expression.
            </p>
            <div className="team-badges">
              <span className="team-badge"><i className="bi bi-mortarboard-fill"></i> Graduation Project</span>
              <span className="team-badge"><i className="bi bi-broadcast"></i> Mass Communication</span>
              <span className="team-badge"><i className="bi bi-heart-pulse-fill"></i> Mental Health Awareness</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="faq-section">
        <div className="container">
          <div className="section-header fade-up">
            <div className="section-tag">Got Questions?</div>
            <h2 className="section-title">Frequently Asked <span className="highlight-purple">Questions</span></h2>
            <p className="section-desc">Everything you need to know about CBT and how GIO can help you.</p>
          </div>
          <div className="faq-list fade-up">
            {[
              { q: 'What is CBT?', a: 'CBT (Cognitive Behavioral Therapy) is a type of therapy that helps people understand how their thoughts, feelings, and behaviors are connected. It teaches practical skills to manage challenges and develop healthier thinking patterns.' },
              { q: 'Who can benefit from CBT?', a: 'CBT can help anyone who wants to better understand their emotions, manage stress, improve coping skills, or work through challenges such as anxiety, sadness, or negative thinking.' },
              { q: 'Is CBT only for people with mental health disorders?', a: 'No. CBT techniques can be useful for anyone looking to improve their emotional well-being, build healthy habits, or handle everyday stress more effectively.' },
              { q: 'Can CBT help with anxiety?', a: 'Yes. CBT helps people identify anxious thoughts, challenge unhelpful thinking patterns, and develop healthier ways of responding to stressful situations.' },
              { q: 'Can CBT help with sadness or low mood?', a: 'Yes. CBT encourages people to recognize negative thought patterns and engage in positive activities that can improve mood and emotional well-being.' },
              { q: 'Are the activities on this website a replacement for therapy?', a: 'No. The activities and information provided on this website are designed for awareness and self-help purposes. They are not a substitute for professional mental health care.' },
              { q: 'How do I know which activity is right for me?', a: "You can explore the mood section and choose the activity that matches how you're feeling. Different activities may help different people, so it's okay to try more than one." },
              { q: 'Why is understanding emotions important?', a: 'Recognizing and understanding emotions is the first step toward managing them effectively. When we understand what we\'re feeling, we can choose healthier ways to respond.' },
            ].map((item, i) => (
              <div
                key={i}
                className={`faq-item ${openFaq === i ? 'open' : ''}`}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <div className="faq-question">
                  <span className="faq-icon"><i className="bi bi-question-circle-fill"></i></span>
                  <span>{item.q}</span>
                  <span className="faq-arrow"><i className={`bi ${openFaq === i ? 'bi-chevron-up' : 'bi-chevron-down'}`}></i></span>
                </div>
                {openFaq === i && (
                  <div className="faq-answer">
                    <p>{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / JOIN SECTION */}
      <section className="join-section" id="join">
        <div className="container">
          <div className="join-card fade-up">
            <div className="join-blobs">
              <div className="join-blob-1"></div>
              <div className="join-blob-2"></div>
            </div>
            <div className="join-content">
              <h2>Ready to <span className="highlight-yellow">Get It Out?</span></h2>
              <p>Take the first step towards emotional freedom. Join the GIO community and start your journey of expressive healing today.</p>
              <div className="join-buttons">
                <a href="https://www.instagram.com/gio_get_it_out" target="_blank" rel="noreferrer" className="btn btn-dark btn-lg"><i className="bi bi-instagram me-2"></i>Follow Us</a>
                <a href="https://www.facebook.com/profile.php?id=61587568306714" target="_blank" rel="noreferrer" className="btn btn-outline-dark btn-lg"><i className="bi bi-facebook me-2"></i>Join Community</a>
              </div>
            </div>
            <div className="join-icon-row">
              <div className="join-icon-item"><i className="bi bi-palette-fill"></i></div>
              <div className="join-icon-item"><i className="bi bi-heart-fill"></i></div>
              <div className="join-icon-item"><i className="bi bi-activity"></i></div>
              <div className="join-icon-item"><i className="bi bi-camera-reels-fill"></i></div>
              <div className="join-icon-item"><i className="bi bi-stars"></i></div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="footer-logo">
                <div className="footer-logo-box">
                  <img src="/lastlogo.PNG" alt="GIO Logo" style={{ height: '56px', width: 'auto', objectFit: 'contain' }} />
                </div>
              </div>
              <p>Get It Out Very Loud. Because your emotions deserve a way out.</p>
              <div className="footer-socials">
                <a href="https://www.instagram.com/gio_get_it_out" target="_blank" rel="noreferrer" className="social-link" aria-label="Instagram" title="Instagram"><i className="bi bi-instagram" style={{ fontSize: '1.3rem' }}></i></a>
                <a href="https://www.facebook.com/profile.php?id=61587568306714" target="_blank" rel="noreferrer" className="social-link" aria-label="Facebook" title="Facebook"><i className="bi bi-facebook" style={{ fontSize: '1.3rem' }}></i></a>
                <a href="https://www.tiktok.com/@gio__2026_" target="_blank" rel="noreferrer" className="social-link" aria-label="TikTok" title="TikTok"><i className="bi bi-tiktok" style={{ fontSize: '1.3rem' }}></i></a>
                <a href="https://youtube.com/@gio-getitout" target="_blank" rel="noreferrer" className="social-link" aria-label="YouTube" title="YouTube"><i className="bi bi-youtube" style={{ fontSize: '1.3rem' }}></i></a>
              </div>
            </div>
            <div className="footer-links">
              <h5>Explore</h5>
              <a href="#about">About GIO</a>
              <a href="#how-it-works">How It Works</a>
              <a href="#activities">Activities</a>
              <a href="#team">Our Team</a>
            </div>
            <div className="footer-links">
              <h5>Support</h5>
              <a href="#resources">Find a Therapist</a>
              <a href="#">FAQ</a>
              <a href="#">Crisis Helpline</a>
              <a href="#">Community Forum</a>
            </div>
            <div className="footer-newsletter">
              <h5>Stay Connected</h5>
              <p>Get weekly emotional wellness tips delivered to your inbox.</p>
              <form onSubmit={handleSubscribe} className="newsletter-form">
                <input
                  type="email"
                  placeholder={subscribeStatus === 'success' ? 'Thanks for subscribing!' : 'your@email.com'}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ borderColor: subscribeStatus === 'error' ? '#e57373' : 'transparent', borderWidth: '2px' }}
                />
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ background: subscribeStatus === 'success' ? '#7fb374' : '' }}
                >
                  {subscribeStatus === 'loading' ? '...' : subscribeStatus === 'success' ? '✓' : '→'}
                </button>
              </form>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2024 GIO – Get It Out. All rights reserved. Made with <i className="bi bi-heart-fill" style={{ color: 'var(--lavender)' }}></i> for emotional wellness.</p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
