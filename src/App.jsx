import { useEffect, useRef } from 'react';
import { initSiteAnimations } from './siteAnimations.js';

export default function App() {
  const rootRef = useRef(null);

  useEffect(() => {
    const cleanup = initSiteAnimations();
    return cleanup;
  }, []);

  return (
    <div ref={rootRef}>

      {/* ═══════════════════════════════════════
           HEADER NAV
      ═══════════════════════════════════════ */}
      <nav id="hh-main-nav" className="hh-header-nav" role="navigation" aria-label="Main navigation">
        <a href="#hero" className="hh-header-logo" aria-label="Hamptons Hair Co">
          <img
            src="https://darkslategray-salamander-420996.hostingersite.com/wp-content/uploads/2026/06/Hamptons-Hair-Co.png"
            alt="Hamptons Hair Co"
          />
        </a>

        <div className="hh-header-links">
          <ul>
            <li><a href="#hero">Home</a></li>
            <li><a href="#experience">About</a></li>
            <li><a href="#services-outer">Services</a></li>
            <li><a href="#reviews">Contact</a></li>
          </ul>
        </div>

        <a
          href="http://hamptonshair.booksy.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="hh-header-book-btn"
          id="hh-book-btn"
        >
          Book Now
        </a>
      </nav>

      <div className="grain" aria-hidden="true"></div>
      <div id="cursor" aria-hidden="true"></div>
      <div id="cursor-ring" aria-hidden="true"></div>

      <svg id="tool-scissors-1" className="float-tool" viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <circle cx="28" cy="28" r="18" stroke="var(--gold)" strokeWidth="1.5" />
        <circle cx="92" cy="28" r="18" stroke="var(--gold)" strokeWidth="1.5" />
        <circle cx="28" cy="28" r="8" fill="rgba(201,168,76,0.15)" />
        <circle cx="92" cy="28" r="8" fill="rgba(201,168,76,0.15)" />
        <line x1="38" y1="38" x2="100" y2="100" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" />
        <line x1="82" y1="38" x2="20" y2="100" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="60" cy="69" r="5" fill="var(--gold)" opacity="0.6" />
      </svg>

      <svg id="tool-scissors-2" className="float-tool" viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <circle cx="28" cy="28" r="18" stroke="var(--gold)" strokeWidth="1.2" />
        <circle cx="92" cy="28" r="18" stroke="var(--gold)" strokeWidth="1.2" />
        <circle cx="28" cy="28" r="8" fill="rgba(201,168,76,0.1)" />
        <circle cx="92" cy="28" r="8" fill="rgba(201,168,76,0.1)" />
        <line x1="38" y1="38" x2="100" y2="100" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="82" y1="38" x2="20" y2="100" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="60" cy="69" r="4" fill="var(--gold)" opacity="0.5" />
      </svg>

      <svg id="tool-comb-1" className="float-tool" viewBox="0 0 40 140" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="36" height="30" rx="4" stroke="var(--gold)" strokeWidth="1.2" />
        <line x1="8" y1="32" x2="8" y2="138" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="15" y1="32" x2="15" y2="138" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="22" y1="32" x2="22" y2="130" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="29" y1="32" x2="29" y2="122" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" />
      </svg>

      <svg id="tool-comb-2" className="float-tool" viewBox="0 0 40 140" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="36" height="28" rx="3" stroke="var(--gold)" strokeWidth="1" />
        <line x1="8" y1="30" x2="8" y2="128" stroke="var(--gold)" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="15" y1="30" x2="15" y2="128" stroke="var(--gold)" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="22" y1="30" x2="22" y2="120" stroke="var(--gold)" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="29" y1="30" x2="29" y2="112" stroke="var(--gold)" strokeWidth="1.2" strokeLinecap="round" />
      </svg>

      {/* ═══════════════════════════════════════
           HERO
      ═══════════════════════════════════════ */}
      <section id="hero" aria-label="Hero">
        <div className="hero-bg" aria-hidden="true"></div>
        <div className="hero-img-layer" aria-hidden="true"></div>
        <div className="hero-grid" aria-hidden="true"></div>

        <div className="hero-content">
          <p className="hero-eyebrow">Southampton, New York — Est. Premium Grooming</p>
          <h1 className="hero-title" aria-label="Hamptons Hair Co">
            <span className="char-wrap" id="hero-line-1"></span>
            <span className="accent char-wrap" id="hero-line-2"></span>
          </h1>
          <p className="hero-sub">Precision cuts. Timeless style. Elevated craft.</p>
          <div className="hero-cta-wrap">
            <a href="http://hamptonshair.booksy.com/" target="_blank" rel="noopener noreferrer" className="btn-primary">
              <span>Book Appointment</span>
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                <path d="M0 5h13M9 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </a>
            <a href="#experience" className="btn-ghost">Discover More</a>
          </div>
        </div>

        <div className="scroll-hint" aria-hidden="true">
          <span>Scroll</span>
          <div className="scroll-line"></div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
           EXPERIENCE / ABOUT
      ═══════════════════════════════════════ */}
      <section id="experience" aria-label="About the experience">
        <div className="exp-inner">
          <div className="exp-left">
            <div className="exp-image-wrap">
              <div className="exp-image-bg">
                <img
                  src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=800&auto=format&fit=crop&q=70"
                  alt="Master barber at work"
                  loading="lazy"
                />
              </div>
              <div className="exp-stat-pill" aria-label="4.9 stars">
                4.9
                <small>★ Rating</small>
              </div>
              <div className="barber-deco" aria-hidden="true">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <rect x="16" y="4" width="16" height="40" rx="2" stroke="var(--gold)" strokeWidth=".8" />
                  <path d="M16 10 L32 18 M16 18 L32 26 M16 26 L32 34 M16 34 L32 42" stroke="var(--gold)" strokeWidth=".6" opacity=".4" />
                  <rect x="14" y="2" width="20" height="5" rx="1" stroke="var(--gold)" strokeWidth=".8" />
                  <rect x="14" y="41" width="20" height="5" rx="1" stroke="var(--gold)" strokeWidth=".8" />
                </svg>
              </div>
            </div>
          </div>

          <div className="exp-right">
            <p className="section-eyebrow fade-up">The Hamptons Standard</p>
            <h2 className="section-title fade-up">CRAFT MEETS<br /><em>Precision</em></h2>
            <p className="exp-body fade-up">
              Nestled in Southampton, Hamptons Hair Co. delivers a grooming ritual
              reserved for those who demand the finest. Our master barbers combine
              classical technique with a contemporary edge — every visit leaves you
              looking sharper than when you arrived.
            </p>
            <div className="exp-pillars fade-up">
              <div className="exp-pillar">
                <div className="exp-pillar-num">135+</div>
                <div className="exp-pillar-label">Google Reviews</div>
              </div>
              <div className="exp-pillar">
                <div className="exp-pillar-num">156+</div>
                <div className="exp-pillar-label">Booksy Reviews</div>
              </div>
              <div className="exp-pillar">
                <div className="exp-pillar-num">4.9</div>
                <div className="exp-pillar-label">Avg. Star Rating</div>
              </div>
              <div className="exp-pillar">
                <div className="exp-pillar-num">∞</div>
                <div className="exp-pillar-label">Standards Kept</div>
              </div>
            </div>
            <div style={{ marginTop: '3rem' }} className="fade-up">
              <a href="http://hamptonshair.booksy.com/" target="_blank" rel="noopener noreferrer" className="btn-primary">
                <span>Reserve Your Chair</span>
                <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                  <path d="M0 5h13M9 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
           SCISSORS JOURNEY (flyover → showcase, one canvas)
      ═══════════════════════════════════════ */}
      <section id="scissors-journey" aria-label="Precision Tools">
        <div id="scissors-journey-pin">
          <canvas id="scissors-journey-canvas" aria-hidden="true"></canvas>
          <div className="tool-label" id="sj-label-fly">
            <p className="eye">Precision Tools</p>
            <p className="ttl">Every detail, <em>sharpened</em></p>
          </div>
          <div className="tool-label" id="sj-label-show">
            <p className="eye">The Instrument</p>
            <p className="ttl">Honed to <em>perfection</em></p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
           CHAIR SCROLL JOURNEY
      ═══════════════════════════════════════ */}
      <section id="chair-scroll-journey" aria-label="Signature Services">
        <div id="chair-pin">
          <canvas id="chair-canvas"></canvas>
          <div id="chair-entry-veil"></div>
          <div id="chair-exit-veil"></div>

          <div className="chair-scene" id="chair-s1" style={{ opacity: 1, pointerEvents: 'all' }}>
            <p id="cs1-eye" className="section-eyebrow" style={{ opacity: 0, transform: 'translateY(18px)' }}>Signature Experience</p>
            <h2 id="cs1-h" className="section-title" style={{ fontSize: 'clamp(4rem, 8vw, 8rem)', opacity: 0, transform: 'translateY(24px)' }}>
              PRECISION.<br /><em>Style.</em><br />CONFIDENCE.
            </h2>
            <div id="cs1-cta" style={{ marginTop: '2rem', opacity: 0, transform: 'translateY(18px)' }}>
              <p style={{ fontFamily: 'var(--ff-serif)', fontSize: '1.1rem', fontStyle: 'italic', color: 'rgba(245,240,232,.5)' }}>Explore the craftsmanship.</p>
            </div>
          </div>

          <div className="chair-scene" id="chair-s2">
            <p id="cs2-lbl" className="section-eyebrow" style={{ transform: 'translateX(-28px)', opacity: 0 }}>Our Core</p>
            <h2 id="cs2-h" className="section-title" style={{ fontSize: 'clamp(3rem, 5vw, 5rem)', transform: 'translateX(-28px)', opacity: 0 }}>THE ART<br />OF THE<br /><em>Craft</em></h2>
            <div className="chair-svc-cards">
              <div className="chair-svc"><div className="chair-svc-ico">✂️</div><div className="chair-svc-name">Haircuts</div><div className="chair-svc-desc">Precision cuts tailored to your face shape and lifestyle.</div></div>
              <div className="chair-svc"><div className="chair-svc-ico">🪒</div><div className="chair-svc-name">Beard Trim</div><div className="chair-svc-desc">Sculpted lines, sharp edges, impeccable finish.</div></div>
              <div className="chair-svc"><div className="chair-svc-ico">🧖</div><div className="chair-svc-name">Hot Towel Shave</div><div className="chair-svc-desc">The classic ritual of a straight-razor luxury shave.</div></div>
              <div className="chair-svc"><div className="chair-svc-ico">💈</div><div className="chair-svc-name">Hair Styling</div><div className="chair-svc-desc">Premium products, expert hands, lasting impression.</div></div>
            </div>
          </div>

          <div className="chair-scene" id="chair-s3">
            <p id="cs3-eye" className="section-eyebrow" style={{ opacity: 0, transform: 'translateY(18px)' }}>The Throne</p>
            <h2 id="cs3-h" className="section-title" style={{ fontSize: 'clamp(3.5rem, 6vw, 6.5rem)', opacity: 0, transform: 'translateY(24px)' }}>
              MADE FOR<br /><em>The Craft.</em>
            </h2>
            <p id="cs3-body" style={{ marginTop: '1.5rem', fontFamily: 'var(--ff-serif)', fontStyle: 'italic', fontSize: '1.05rem', color: 'rgba(245,240,232,.35)', opacity: 0, transform: 'translateY(16px)' }}>
              Every great cut begins here.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
           GALLERY — HORIZONTAL
      ═══════════════════════════════════════ */}
      <div id="gallery-outer" aria-label="Gallery">
        <div id="gallery-pin">
          <div id="gallery-track">
            <div className="gallery-intro-panel">
              <p className="section-eyebrow">The Atmosphere</p>
              <h2 className="section-title">THE<br />HAMPTONS<br /><em>Experience</em></h2>
              <p style={{ marginTop: '1.6rem', fontSize: '.9rem', lineHeight: 1.75, color: 'rgba(245,240,232,.4)', maxWidth: '30ch' }}>A space where precision meets atmosphere. Drag through our world.</p>
            </div>
            <div className="gallery-divider"></div>
            <div className="gallery-panel">
              <img src="https://images.unsplash.com/photo-1512690459411-b9245aed614b?w=1200&auto=format&fit=crop&q=65" alt="Barbershop interior" />
              <div className="gallery-panel-overlay"></div>
              <div className="gallery-panel-num" aria-hidden="true">01</div>
              <div className="gallery-panel-label">THE SPACE<em>Where craft lives</em></div>
            </div>
            <div className="gallery-divider"></div>
            <div className="gallery-panel">
              <img src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=900&auto=format&fit=crop&q=65" alt="Precision haircut" />
              <div className="gallery-panel-overlay"></div>
              <div className="gallery-panel-num" aria-hidden="true">02</div>
              <div className="gallery-panel-label">THE CUT<em>Sculpted to perfection</em></div>
            </div>
            <div className="gallery-divider"></div>
            <div className="gallery-panel">
              <img src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1100&auto=format&fit=crop&q=65" alt="Beard grooming" />
              <div className="gallery-panel-overlay"></div>
              <div className="gallery-panel-num" aria-hidden="true">03</div>
              <div className="gallery-panel-label">THE BEARD<em>Defined with authority</em></div>
            </div>
            <div className="gallery-divider"></div>
            <div className="gallery-panel">
              <img src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=1000&auto=format&fit=crop&q=65" alt="Hot towel shave ritual" />
              <div className="gallery-panel-overlay"></div>
              <div className="gallery-panel-num" aria-hidden="true">04</div>
              <div className="gallery-panel-label">THE RITUAL<em>Hot towel, straight razor</em></div>
            </div>
            <div className="gallery-divider"></div>
            <div className="gallery-panel">
              <img src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1200&auto=format&fit=crop&q=65" alt="Premium barbershop atmosphere" />
              <div className="gallery-panel-overlay"></div>
              <div className="gallery-panel-num" aria-hidden="true">05</div>
              <div className="gallery-panel-label">THE DETAIL<em>Nothing left to chance</em></div>
            </div>
            <div className="gallery-divider"></div>
            <div className="gallery-panel">
              <img src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=1200&auto=format&fit=crop&q=65" alt="Barber at work" />
              <div className="gallery-panel-overlay"></div>
              <div className="gallery-panel-num" aria-hidden="true">06</div>
              <div className="gallery-panel-label">THE CRAFT<em>Every cut, a signature</em></div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile gallery */}
      <section className="mobile-gallery" aria-label="Gallery mobile">
        <p className="section-eyebrow" style={{ textAlign: 'center' }}>The Atmosphere</p>
        <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>THE<br />HAMPTONS<br /><em>Experience</em></h2>
        <div className="mobile-gallery-grid">
          <div className="mobile-gallery-item"><img src="https://images.unsplash.com/photo-1512690459411-b9245aed614b?w=800&auto=format&fit=crop&q=65" alt="Barbershop interior" loading="lazy" /><div className="mobile-gallery-label">THE SPACE<em>Where craft lives</em></div></div>
          <div className="mobile-gallery-item"><img src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=800&auto=format&fit=crop&q=65" alt="Precision haircut" loading="lazy" /><div className="mobile-gallery-label">THE CUT<em>Sculpted to perfection</em></div></div>
          <div className="mobile-gallery-item"><img src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800&auto=format&fit=crop&q=65" alt="Beard grooming" loading="lazy" /><div className="mobile-gallery-label">THE BEARD<em>Defined with authority</em></div></div>
          <div className="mobile-gallery-item"><img src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800&auto=format&fit=crop&q=65" alt="Hot towel shave ritual" loading="lazy" /><div className="mobile-gallery-label">THE RITUAL<em>Hot towel, straight razor</em></div></div>
          <div className="mobile-gallery-item"><img src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&auto=format&fit=crop&q=65" alt="Premium barbershop atmosphere" loading="lazy" /><div className="mobile-gallery-label">THE DETAIL<em>Nothing left to chance</em></div></div>
          <div className="mobile-gallery-item"><img src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800&auto=format&fit=crop&q=65" alt="Barber at work" loading="lazy" /><div className="mobile-gallery-label">THE CRAFT<em>Every cut, a signature</em></div></div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
           TOOLS SHOWCASE (Razor right→left, Trimmer left→right)
      ═══════════════════════════════════════ */}
      <section id="tools-showcase" aria-label="Classic Craft">
        <div id="tools-showcase-pin">
          <canvas id="tools-showcase-canvas" aria-hidden="true"></canvas>
          <div className="tool-label" id="tools-label-razor">
            <p className="eye">Classic Craft</p>
            <p className="ttl">Hand-honed <em>steel</em></p>
          </div>
          <div className="tool-label" id="tools-label-trimmer">
            <p className="eye">The Edge Definer</p>
            <p className="ttl">Cordless <em>power</em></p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
           SERVICES
      ═══════════════════════════════════════ */}
      <section id="services-outer" aria-label="Our services">
        <div className="services-wrap">

          <div className="services-hd">
            <div>
              <p className="section-eyebrow fade-up">The Menu</p>
              <h2 className="section-title fade-up">THE<br />ART OF<br /><em>the Cut</em></h2>
            </div>
            <p className="services-hd-right-text fade-up">
              From precision fades and straight-razor shaves to women's cuts and mobile house calls —
              every service at Hamptons Hair Co. is delivered with the same unwavering standard of craft.
            </p>
          </div>

          <div className="svc-category">
            <div className="cat-label-row fade-up">
              <span className="cat-label-tag">Men's Services</span>
              <div className="cat-label-line"></div>
            </div>
            <div className="svc-list">
              <div className="svc-item fade-up">
                <span className="svc-num">01</span>
                <div className="svc-content">
                  <h3 className="svc-name">MEN'S HAIRCUT</h3>
                  <p className="svc-desc-text">Classic precision haircut tailored to your structure and style. Neck clean up included.</p>
                </div>
                <div className="svc-meta">
                  <span className="svc-price-tag">$50+</span>
                  <span className="svc-duration-tag">30 min</span>
                  <a href="http://hamptonshair.booksy.com/" target="_blank" rel="noopener noreferrer" className="svc-book-link">Book <svg width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="M0 4h11M7.5 1l3 3-3 3" stroke="var(--gold)" strokeWidth="1.2" /></svg></a>
                </div>
              </div>
              <div className="svc-item fade-up">
                <span className="svc-num">02</span>
                <div className="svc-content">
                  <h3 className="svc-name">HAIRCUT <em>&amp; Beard</em></h3>
                  <p className="svc-desc-text">Full haircut plus beard trim and line up with trimmers and straight razor — the complete treatment.</p>
                </div>
                <div className="svc-meta">
                  <span className="svc-price-tag">$70+</span>
                  <span className="svc-duration-tag">45 min</span>
                  <a href="http://hamptonshair.booksy.com/" target="_blank" rel="noopener noreferrer" className="svc-book-link">Book <svg width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="M0 4h11M7.5 1l3 3-3 3" stroke="var(--gold)" strokeWidth="1.2" /></svg></a>
                </div>
              </div>
              <div className="svc-item fade-up">
                <span className="svc-num">03</span>
                <div className="svc-content">
                  <h3 className="svc-name">BALDIE <em>Buzz Cut</em></h3>
                  <p className="svc-desc-text">Clipper cut, one length — no fades, no tapers. Neck clean up and eyebrow trim included.</p>
                </div>
                <div className="svc-meta">
                  <span className="svc-price-tag">$40</span>
                  <span className="svc-duration-tag">20 min</span>
                  <a href="http://hamptonshair.booksy.com/" target="_blank" rel="noopener noreferrer" className="svc-book-link">Book <svg width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="M0 4h11M7.5 1l3 3-3 3" stroke="var(--gold)" strokeWidth="1.2" /></svg></a>
                </div>
              </div>
              <div className="svc-item fade-up">
                <span className="svc-num">04</span>
                <div className="svc-content">
                  <h3 className="svc-name">HOT TOWEL <em>Shave</em></h3>
                  <p className="svc-desc-text">Hot towel prep, premium oils and shaving gel — executed with a precision straight razor.</p>
                </div>
                <div className="svc-meta">
                  <span className="svc-price-tag">$45+</span>
                  <span className="svc-duration-tag">30 min</span>
                  <a href="http://hamptonshair.booksy.com/" target="_blank" rel="noopener noreferrer" className="svc-book-link">Book <svg width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="M0 4h11M7.5 1l3 3-3 3" stroke="var(--gold)" strokeWidth="1.2" /></svg></a>
                </div>
              </div>
              <div className="svc-item fade-up">
                <span className="svc-num">05</span>
                <div className="svc-content">
                  <h3 className="svc-name">BEARD TRIM <em>&amp; Shape Out</em></h3>
                  <p className="svc-desc-text">Precision beard sculpting using trimmers and razor for clean, defined lines.</p>
                </div>
                <div className="svc-meta">
                  <span className="svc-price-tag">$25</span>
                  <span className="svc-duration-tag">20 min</span>
                  <a href="http://hamptonshair.booksy.com/" target="_blank" rel="noopener noreferrer" className="svc-book-link">Book <svg width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="M0 4h11M7.5 1l3 3-3 3" stroke="var(--gold)" strokeWidth="1.2" /></svg></a>
                </div>
              </div>
            </div>
          </div>

          <div className="svc-category">
            <div className="cat-label-row fade-up">
              <span className="cat-label-tag">Women's Services</span>
              <div className="cat-label-line"></div>
            </div>
            <div className="svc-list">
              <div className="svc-item fade-up">
                <span className="svc-num">06</span>
                <div className="svc-content">
                  <h3 className="svc-name">WOMEN'S HAIRCUT</h3>
                  <p className="svc-desc-text">Scissors-only precision cut — trim, texture, and layers crafted with an expert hand.</p>
                </div>
                <div className="svc-meta">
                  <span className="svc-price-tag">$60</span>
                  <span className="svc-duration-tag">45 min</span>
                  <a href="http://hamptonshair.booksy.com/" target="_blank" rel="noopener noreferrer" className="svc-book-link">Book <svg width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="M0 4h11M7.5 1l3 3-3 3" stroke="var(--gold)" strokeWidth="1.2" /></svg></a>
                </div>
              </div>
              <div className="svc-item fade-up">
                <span className="svc-num">07</span>
                <div className="svc-content">
                  <h3 className="svc-name">BLOW DRY</h3>
                  <p className="svc-desc-text">A professional blow dry for a smooth, polished, salon-quality finish.</p>
                </div>
                <div className="svc-meta">
                  <span className="svc-price-tag">$75</span>
                  <span className="svc-duration-tag">30 min</span>
                  <a href="http://hamptonshair.booksy.com/" target="_blank" rel="noopener noreferrer" className="svc-book-link">Book <svg width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="M0 4h11M7.5 1l3 3-3 3" stroke="var(--gold)" strokeWidth="1.2" /></svg></a>
                </div>
              </div>
            </div>
          </div>

          <div className="svc-category">
            <div className="cat-label-row fade-up">
              <span className="cat-label-tag">Other Services</span>
              <div className="cat-label-line"></div>
            </div>
            <div className="svc-list">
              <div className="svc-item svc-featured fade-up">
                <span className="svc-num">08</span>
                <div className="svc-content">
                  <h3 className="svc-name">HOUSE CALL <em>Mobile Service</em></h3>
                  <p className="svc-desc-text">Get your haircut, blow dry, or color done at your home. We bring the Hamptons experience to you — service starts at $200.</p>
                </div>
                <div className="svc-meta">
                  <span className="svc-price-tag">$200+</span>
                  <span className="svc-duration-tag">2 hours</span>
                  <a href="http://hamptonshair.booksy.com/" target="_blank" rel="noopener noreferrer" className="svc-book-link">Book <svg width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="M0 4h11M7.5 1l3 3-3 3" stroke="var(--gold)" strokeWidth="1.2" /></svg></a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>


      {/* ═══════════════════════════════════════
           PRODUCTS
      ═══════════════════════════════════════ */}
      <section id="products" aria-label="Premium products">
        <div id="pj-pin">
          <div className="pj-glow-a" aria-hidden="true"></div>
          <div className="pj-glow-b" aria-hidden="true"></div>

          <div className="pj-section-header" id="pj-a-head">
            <p className="pj-a-eyebrow">The Lineup</p>
            <h2 className="pj-a-title">PREMIUM<br /><em>Essentials</em></h2>
            <p className="pj-a-body">Curated grooming products trusted by our barbers — take the Hamptons experience home.</p>
          </div>

          <div className="pj-flagship-wrap" id="pj-flagship">
            <img
              className="pj-flagship-img"
              src="https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=800&auto=format&fit=crop&q=70"
              alt="Premium Hydrating Shampoo"
              loading="lazy"
            />
            <span className="pj-flagship-tag">No. 01</span>
          </div>

          <div className="pj-support-thumbs" id="pj-support">
            <div className="pj-thumb-item">
              <img src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=200&auto=format&fit=crop&q=70" alt="Hair Cream Gel" loading="lazy" />
              <span className="pj-thumb-label">Hair Cream Gel</span>
            </div>
            <div className="pj-thumb-item">
              <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=200&auto=format&fit=crop&q=70" alt="Artisan Soap" loading="lazy" />
              <span className="pj-thumb-label">Artisan Soap</span>
            </div>
          </div>

          <div className="pj-detail-left" id="pj-detail-left">
            <p className="pj-detail-eyebrow">Flagship Product</p>
            <h3 className="pj-detail-name">PREMIUM<em>Hydrating Shampoo</em></h3>
            <p className="pj-detail-body">Sulfate-free, infused with argan oil and cold-pressed botanicals. Cleanses without stripping — leaving hair soft, manageable, and scented with a refined cedar and vetiver accord.</p>
          </div>

          <div className="pj-detail-right" id="pj-detail-right">
            <ul className="pj-attrs">
              <li><span className="pj-attr-key">Base</span><span className="pj-attr-val">Argan Oil &amp; Botanicals</span></li>
              <li><span className="pj-attr-key">Formula</span><span className="pj-attr-val">Sulfate &amp; Paraben Free</span></li>
              <li><span className="pj-attr-key">Scent</span><span className="pj-attr-val">Cedar &amp; Vetiver</span></li>
              <li><span className="pj-attr-key">Effect</span><span className="pj-attr-val">Strengthens &amp; Conditions</span></li>
            </ul>
            <a href="http://hamptonshair.booksy.com/" target="_blank" rel="noopener noreferrer" className="product-cta">
              Ask In-Shop
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none"><path d="M0 5h13M9 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" /></svg>
            </a>
          </div>

          <div className="pj-watermark" aria-hidden="true">01</div>

          <div className="pj-progress-wrap" aria-hidden="true">
            <span className="pj-progress-label">The Lineup</span>
            <div className="pj-progress-bar"><div className="pj-progress-fill" id="pj-progress-fill"></div></div>
            <span className="pj-progress-label">Flagship</span>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
           REVIEWS
      ═══════════════════════════════════════ */}
      <section id="reviews" aria-label="Customer reviews">
        <div className="reviews-inner">
          <div className="reviews-header">
            <div>
              <p className="section-eyebrow fade-up">The Verdict</p>
              <div className="rating-giant fade-up" aria-label="4.8 out of 5 stars">4.8<sub>/5.0</sub></div>
              <div className="stars-row fade-up" aria-label="Five stars">
                <span className="star" aria-hidden="true">★</span><span className="star" aria-hidden="true">★</span>
                <span className="star" aria-hidden="true">★</span><span className="star" aria-hidden="true">★</span>
                <span className="star" aria-hidden="true" style={{ opacity: .5 }}>★</span>
              </div>
              <p className="rating-meta fade-up">135+ Google · 156+ Booksy</p>
            </div>
            <div>
              <p className="reviews-right-text fade-up">
                Consistency is the rarest luxury. Over two hundred verified
                reviews and thousands of appointments — our clients speak
                for us better than we ever could.
              </p>
              <div style={{ marginTop: '2rem' }} className="fade-up">
                <a href="http://hamptonshair.booksy.com/" target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <span>Join Them — Book Now</span>
                  <svg width="14" height="10" viewBox="0 0 14 10" fill="none"><path d="M0 5h13M9 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" /></svg>
                </a>
              </div>
            </div>
          </div>

          <div className="reviews-grid">
            <div className="review-card featured">
              <span className="platform-badge">★ Google Review</span>
              <div className="review-stars"><span className="star">★</span><span className="star">★</span><span className="star">★</span><span className="star">★</span><span className="star">★</span></div>
              <p className="review-text">"Great job, great staff. I came in without an appointment and was seated right away. The fade was clean and the atmosphere was exactly what I'd expect from a premium Hamptons shop — refined, professional, and completely at ease."</p>
              <p className="review-author">Michael T. — Southampton</p>
            </div>
            <div className="review-card">
              <span className="platform-badge">★ Booksy Review</span>
              <div className="review-stars"><span className="star">★</span><span className="star">★</span><span className="star">★</span><span className="star">★</span><span className="star">★</span></div>
              <p className="review-text">"The hot towel shave was an experience on its own. Hands down the best barbershop on the East End. I will not go anywhere else."</p>
              <p className="review-author">James R. — East Hampton</p>
            </div>
            <div className="review-card">
              <span className="platform-badge">★ Google Review</span>
              <div className="review-stars"><span className="star">★</span><span className="star">★</span><span className="star">★</span><span className="star">★</span><span className="star">★</span></div>
              <p className="review-text">"Walked in for a quick fade and left looking like a new man. The attention to detail here is unmatched. Highly recommend."</p>
              <p className="review-author">Carlos M. — Bridgehampton</p>
            </div>
            <div className="review-card">
              <span className="platform-badge">★ Booksy Review</span>
              <div className="review-stars"><span className="star">★</span><span className="star">★</span><span className="star">★</span><span className="star">★</span><span className="star">★</span></div>
              <p className="review-text">"Clean shop, incredible results. My barber took his time and the beard trim was absolutely precise. Worth every penny."</p>
              <p className="review-author">David K. — Southampton</p>
            </div>
            <div className="review-card">
              <span className="platform-badge">★ Google Review</span>
              <div className="review-stars"><span className="star">★</span><span className="star">★</span><span className="star">★</span><span className="star">★</span><span className="star">★</span></div>
              <p className="review-text">"Booked online — super easy. The shop has a genuinely elevated vibe. Staff is welcoming, knowledgeable, and clearly passionate about their craft."</p>
              <p className="review-author">Tom W. — Water Mill</p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
           FOOTER
      ═══════════════════════════════════════ */}
      <footer id="footer" aria-label="Footer">
        <div className="footer-inner">

          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              <img
                src="https://darkslategray-salamander-420996.hostingersite.com/wp-content/uploads/2026/06/Hamptons-Hair-Co.png"
                alt="Hamptons Hair Co"
                className="footer-logo-img"
              />
            </div>
            <p className="footer-tagline">Southampton's Premier Men's Grooming Studio</p>
            <div className="footer-social" aria-label="Social media">
              <a href="https://www.instagram.com/Hampton_Hair/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5A4.25 4.25 0 0 0 20.5 16.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5Zm8.7 2.2a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Zm-4.45 1.05a5.25 5.25 0 1 1 0 10.5 5.25 5.25 0 0 1 0-10.5Zm0 1.5a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5Z"/></svg>
              </a>
              <a href="https://www.facebook.com/giorgiobarbershop/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M22 12a10 10 0 1 0-11.5 9.9v-7h-2.9v-2.9h2.9V9.2c0-2.9 1.7-4.5 4.3-4.5 1.2 0 2.4.2 2.4.2v2.7h-1.4c-1.4 0-1.9.9-1.9 1.9v2.2h3.2l-.5 2.9h-2.7v7A10 10 0 0 0 22 12Z"/></svg>
              </a>
              <a href="http://hamptonshair.booksy.com/" target="_blank" rel="noopener noreferrer" aria-label="Booksy">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M4 4h16v16H4V4Zm1.5 1.5v13h13v-13h-13Zm7.2 4.45h2.3l-.05 1.25h-2.25V16h-1.5v-4.8H8.7V9.95h3.5V8.1c0-1.05.6-1.8 1.85-1.8h1.9v1.55h-1.25c-.4 0-.45.15-.45.45v1.15Z"/></svg>
              </a>
            </div>
          </div>

          {/* Hours */}
          <div>
            <p className="footer-col-title">Hours</p>
            <ul className="footer-hours">
              <li><span className="day">Mon – Fri</span><br /><span>8:30 AM – 7:00 PM</span></li>
              <li><span className="day">Saturday</span><br /><span>8:30 AM – 6:00 PM</span></li>
              <li><span className="day">Sunday</span><br /><span>9:00 AM – 4:00 PM</span></li>
            </ul>
          </div>

          {/* Find Us */}
          <div>
            <p className="footer-col-title">Find Us</p>
            <p className="footer-contact-item">801 County Rd 39, Unit 9<br />Southampton, NY 11968</p>
            <p className="footer-contact-item"><a href="tel:+16312871473">+1 (631) 287-1473</a></p>
            <p className="footer-contact-item"><a href="http://hamptonshair.booksy.com/" target="_blank" rel="noopener noreferrer">Book on Booksy →</a></p>
            <p className="footer-contact-item"><a href="https://share.google/2fg5ljjEHJcyX2K4g" target="_blank" rel="noopener noreferrer">Get Directions →</a></p>
          </div>

        </div>

        <div className="footer-bottom">
          <p className="footer-bottom-text">© 2025 Hamptons Hair Co. All rights reserved.</p>
          <p className="footer-bottom-text">Southampton, New York</p>
        </div>
      </footer>

      <a href="http://hamptonshair.booksy.com/" target="_blank" rel="noopener noreferrer" className="floating-book" id="floating-book" aria-label="Book appointment">
        Book Now
        <svg width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="M0 4h11M7.5 1l3 3-3 3" stroke="currentColor" strokeWidth="1.2" /></svg>
      </a>
    </div>
  );
}
