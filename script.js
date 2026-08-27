/* ARCADIA SPECIALITY COFFEE HOUSE - MASTER CINEMATIC ENGINE */

document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  try { initLenis(); } catch(e) { console.warn(e); }
  try { initHeroLoad(); } catch(e) { console.warn(e); }
  try { initHeroScroll(); } catch(e) { console.warn(e); }
  try { initPourScroll(); } catch(e) { console.warn(e); }
  try { initHouseScroll(); } catch(e) { console.warn(e); }
  try { initCtaScroll(); } catch(e) { console.warn(e); }
  try { initLiveStatus(); } catch(e) { console.warn(e); }
  try { initMenuFilters(); } catch(e) { console.warn(e); }
  try { initVibeMatcher(); } catch(e) { console.warn(e); }
  try { initNavOverlay(); } catch(e) { console.warn(e); }
  try { initChapterTracker(); } catch(e) { console.warn(e); }
});

// LOADER CONTROL
function initLoader() {
  const loader = document.getElementById('loaderScreen');
  const progressFill = document.getElementById('loaderProgressFill');
  const percentText = document.getElementById('loaderPercent');

  let count = 0;
  const interval = setInterval(() => {
    count += 20;
    if (count >= 100) {
      count = 100;
      clearInterval(interval);
      setTimeout(() => {
        if (loader) {
          loader.classList.add('hidden');
          loader.style.display = 'none';
        }
      }, 200);
    }
    if (progressFill) progressFill.style.width = count + '%';
    if (percentText) percentText.textContent = count + '%';
  }, 20);
}

// SINGLE AUTHORITATIVE LENIS RAF LOOP
let lenis;
function initLenis() {
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time) {
      if (lenis) lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }
}

// HERO INITIAL LOAD ANIMATION
function initHeroLoad() {
  if (typeof gsap === 'undefined') return;

  const tl = gsap.timeline({ delay: 0.3 });
  tl.from('#heroBgImg', { scale: 1.15, duration: 1.4, ease: 'power2.out' })
    .from('#heroTag', { opacity: 0, y: -20, duration: 0.6, ease: 'power2.out' }, '-=1.0')
    .from('#heroTitle', { opacity: 0, y: 60, duration: 0.8, ease: 'power3.out' }, '-=0.6')
    .from('#heroSub', { opacity: 0, y: 30, duration: 0.6, ease: 'power2.out' }, '-=0.4')
    .from('#heroCue', { opacity: 0, y: 20, duration: 0.6, ease: 'power2.out' }, '-=0.3');
}

// HERO SCROLL ZOOM ANIMATION
function initHeroScroll() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  const heroImg = document.getElementById('heroBgImg');
  if (!heroImg) return;

  gsap.to(heroImg, {
    scale: 1.22,
    y: '8%',
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    }
  });
}

// FIRST POUR PINNED PHOTOGRAPHIC TIMELINE (7 STAGES WITH GSAP PINNING & STACKED CROSSFADE)
function initPourScroll() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  if (lenis) {
    lenis.on('scroll', ScrollTrigger.update);
  }

  const imgLayers = document.querySelectorAll('.pour-img-layer');
  const stageCards = document.querySelectorAll('.pour-stage-card');

  if (imgLayers[0]) {
    imgLayers[0].classList.add('active');
    imgLayers[0].style.zIndex = '3';
  }
  if (stageCards[0]) {
    stageCards[0].classList.add('active');
  }

  let lastActive = 0;

  ScrollTrigger.create({
    trigger: '.section-pour',
    start: 'top top',
    end: '+=2200', // Pinned for 2200px scroll distance
    pin: true,
    pinSpacing: true,
    scrub: 0.5,
    onUpdate: (self) => {
      const p = self.progress; // 0.0 to 1.0
      let activeIndex = Math.min(6, Math.floor(p * 7));

      if (activeIndex !== lastActive) {
        imgLayers.forEach((img, idx) => {
          if (idx === activeIndex) {
            img.classList.add('active');
            img.style.zIndex = '3';
          } else if (idx === lastActive) {
            img.classList.remove('active');
            img.style.zIndex = '2';
          } else {
            img.classList.remove('active');
            img.style.zIndex = '1';
          }
        });

        stageCards.forEach((card, idx) => {
          if (idx === activeIndex) {
            card.classList.add('active');
          } else {
            card.classList.remove('active');
          }
        });

        lastActive = activeIndex;
      }

      // Smooth zoom scaling on active image
      const activeImg = imgLayers[activeIndex];
      if (activeImg) {
        const stageP = (p * 7) - activeIndex;
        const currentScale = 1.0 + (Math.max(0, stageP) * 0.08);
        activeImg.style.transform = `scale(${currentScale})`;
      }
    }
  });
}

// THE HOUSE ENTRANCE ANIMATION
function initHouseScroll() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.from('#housePhotos', {
    scrollTrigger: {
      trigger: '#house',
      start: 'top 75%',
    },
    opacity: 0,
    y: 50,
    duration: 1.0,
    ease: 'power3.out'
  });
}

// FINAL CTA SCROLL ZOOM
function initCtaScroll() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  const ctaImg = document.getElementById('ctaBgImg');
  if (!ctaImg) return;

  gsap.to(ctaImg, {
    scale: 1.18,
    ease: 'none',
    scrollTrigger: {
      trigger: '#cta',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    }
  });
}

// REAL-TIME JS OPEN/CLOSED STATUS INDICATOR
function initLiveStatus() {
  const dot = document.getElementById('statusDot');
  const text = document.getElementById('statusText');
  if (!dot || !text) return;

  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  const openTime = 10 * 60; // 10:00 AM
  const closeTime = 22 * 60; // 10:00 PM

  if (currentMinutes >= openTime && currentMinutes < closeTime) {
    dot.className = 'status-dot open';
    text.textContent = 'OPEN NOW (10 AM – 10 PM)';
  } else {
    dot.className = 'status-dot closed';
    text.textContent = 'CLOSED — OPENS AT 10 AM';
  }
}

// FULLSCREEN NAV OVERLAY WITH LIVE HOVER PREVIEWS
function initNavOverlay() {
  const toggleBtn = document.getElementById('navToggleBtn');
  const closeBtn = document.getElementById('menuCloseBtn');
  const overlay = document.getElementById('menuOverlay');
  const navLinks = document.querySelectorAll('.menu-nav-link');
  const previewImg = document.getElementById('menuPreviewImg');

  if (toggleBtn && overlay) {
    toggleBtn.addEventListener('click', () => {
      overlay.classList.add('active');
      overlay.style.display = 'flex';

      if (typeof gsap !== 'undefined') {
        gsap.from('.menu-nav-item', {
          y: 40,
          opacity: 0,
          stagger: 0.08,
          duration: 0.6,
          ease: 'power3.out'
        });
      }
    });
  }

  if (closeBtn && overlay) {
    closeBtn.addEventListener('click', () => {
      overlay.classList.remove('active');
      overlay.style.display = 'none';
    });
  }

  // Live Hover Preview Swap
  navLinks.forEach(link => {
    link.addEventListener('mouseenter', () => {
      const src = link.getAttribute('data-preview');
      if (src && previewImg) {
        previewImg.classList.remove('active');
        setTimeout(() => {
          previewImg.src = src;
          previewImg.classList.add('active');
        }, 150);
      }
    });

    link.addEventListener('click', () => {
      overlay.classList.remove('active');
      overlay.style.display = 'none';
    });
  });
}

// EDITORIAL MENU CATEGORY FILTER TABS WITH GSAP ANIMATION
function initMenuFilters() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const menuCards = document.querySelectorAll('.editorial-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.getAttribute('data-cat');

      if (typeof gsap !== 'undefined') {
        gsap.to('.editorial-card', {
          opacity: 0,
          y: 20,
          duration: 0.25,
          onComplete: () => {
            menuCards.forEach(card => {
              if (cat === 'all' || card.getAttribute('data-cat') === cat) {
                card.style.display = 'flex';
              } else {
                card.style.display = 'none';
              }
            });

            gsap.to('.editorial-card[style*="display: flex"]', {
              opacity: 1,
              y: 0,
              stagger: 0.08,
              duration: 0.4,
              ease: 'power2.out'
            });
          }
        });
      }
    });
  });
}

// YOUR MOMENT (MOOD MATCH QUIZ)
function initVibeMatcher() {
  const panels = document.querySelectorAll('.vibe-card-panel');
  const cards = document.querySelectorAll('.vibe-match-card');

  panels.forEach(panel => {
    panel.addEventListener('click', () => {
      panels.forEach(p => p.classList.remove('active'));
      panel.classList.add('active');

      const vibe = panel.getAttribute('data-vibe');
      cards.forEach(card => {
        if (card.id === `match-${vibe}`) {
          card.classList.add('active');
        } else {
          card.classList.remove('active');
        }
      });
    });
  });
}

// CHAPTER PROGRESS INDICATOR (01 — 08)
function initChapterTracker() {
  const numSpan = document.getElementById('chapterNum');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    let current = '01';
    sections.forEach((sec, i) => {
      const top = sec.offsetTop - 300;
      if (window.scrollY >= top) {
        current = String(i + 1).padStart(2, '0');
      }
    });
    if (numSpan) numSpan.textContent = current;
  });
}

// COPY ADDRESS HELPER
function copyAddress() {
  const addr = "No. 152, Rajaram Building, Chennai Salai, near VIT, Old Katpadi, Bharathi Nagar, Katpadi, Vellore, Tamil Nadu 632014";
  navigator.clipboard.writeText(addr).then(() => {
    alert("Address copied to clipboard!");
  }).catch(() => {
    alert(addr);
  });
}
