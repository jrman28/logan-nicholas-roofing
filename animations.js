/**
 * =============================================================================
 * animations.js — Logan Nicholas Construction: Roofing & Exteriors
 * =============================================================================
 *
 * PURPOSE:
 *   Manages all scroll-triggered and entrance animations for the landing page.
 *   Uses the Motion (formerly Framer Motion) library via vanilla IIFE build,
 *   loaded from CDN. This approach requires NO bundler and works with
 *   file:// protocol for local dev.
 *
 * ANIMATION PHILOSOPHY:
 *   - Performance first: animations use transform/opacity only (GPU-composited)
 *   - Accessibility: respects `prefers-reduced-motion` system preference
 *   - Mobile: animations are lighter (shorter distances, faster durations)
 *   - Spring physics used for natural, premium feel on entry elements
 *
 * SECTIONS ANIMATED (in order):
 *   1. Global — Copper scroll progress bar (fixed, top of viewport)
 *   2. Hero — Staggered entrance sequence (location badge → h1 → CTA)
 *   3. Trust Strip — Slide in from left
 *   4. Services Grid — Staggered fade up (per-card on mobile, grouped on desktop)
 *   5. Facebook CTA — Scale in spring
 *   6. CTA Section — Power reveal sequence
 *   7. Accent Dividers — Left-to-right wipe
 *   8. Micro-interactions — Button hover (desktop) and touch (mobile)
 *
 * DEPENDENCIES:
 *   - window.Motion (loaded via CDN in index.html before this script)
 *
 * =============================================================================
 */

(function () {

  /**
   * Guard: Exit immediately if the Motion library failed to load.
   * This prevents JS errors from breaking the page if CDN is unavailable.
   */
  if (typeof window.Motion === 'undefined') {
    console.warn('Motion library not loaded — animations skipped');
    return;
  }

  const { animate, scroll, inView, stagger } = window.Motion;

  /**
   * Detect user preferences and device context.
   * These flags control animation behavior throughout the file.
   */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.innerWidth < 768;

  /**
   * timeScale: Multiplied against all duration/delay values.
   * Mobile animations run at 60% speed for a snappier, phone-native feel.
   */
  const timeScale = isMobile ? 0.6 : 1;


  // ─── GLOBAL: Copper Scroll Progress Bar ────────────────────────────────────
  /**
   * An ultra-thin copper bar at the top of the fixed viewport.
   * It scales from 0 → 1 on the X axis as the user scrolls down the page.
   * Color: #B87333 (Copper) — matches the brand accent token.
   */
  const progressBar = document.createElement('div');
  Object.assign(progressBar.style, {
    position: 'fixed',
    top: '0',
    left: '0',
    right: '0',
    height: '4px',
    backgroundColor: '#B87333', // --color-accent: Copper
    transformOrigin: '0%',
    zIndex: '9999',
    transform: 'scaleX(0)',
    pointerEvents: 'none'
  });
  document.body.appendChild(progressBar);

  // Drive the scaleX from Motion's scroll progress utility (0 → 1)
  scroll(function (progress) {
    progressBar.style.transform = 'scaleX(' + progress + ')';
  });


  // ─── ACCESSIBILITY: Skip all animations if prefers-reduced-motion ──────────
  /**
   * If the user has requested reduced motion at the OS level, 
   * immediately reveal all elements without any animation.
   */
  if (prefersReducedMotion) {
    document.querySelectorAll(
      '.hero-location, .hero-subheadline, .hero h1, .hero-desc, .hero .btn, ' +
      '.hero-trust-line span, .trust-item, .service-card, .reviews-box, ' +
      '.cta-section h2, .cta-section p, .cta-section .huge-phone, .cta-section .btn, .accent-divider'
    ).forEach(function (el) { el.style.opacity = '1'; });
    return; // Stop — no further animation setup needed
  }


  // ─── INITIAL HIDDEN STATES ─────────────────────────────────────────────────
  /**
   * Before any animation fires, hide all animated elements.
   * This prevents a brief "flash of unstyled content" where elements
   * appear at full opacity before their entrance animation runs.
   * Service cards also get a downward translateY offset for their fade-up entrance.
   */
  var toHide = [
    '.hero-location', '.hero-subheadline', '.hero h1', '.hero-desc',
    '.hero .btn', '.hero-trust-line span', '.trust-item', '.service-card',
    '.reviews-box', '.cta-section h2', '.cta-section p',
    '.cta-section .huge-phone', '.cta-section .btn', '.accent-divider'
  ];
  toHide.forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (el) {
      el.style.opacity = '0';
      if (el.classList.contains('service-card')) {
        el.style.transform = 'translateY(40px)'; // Offset for fade-up entrance
      }
    });
  });


  // ─── SECTION 1: Nav Phone Pulse (Mobile only) ──────────────────────────────
  /**
   * On mobile, the nav CTA collapses to a circular icon button.
   * A subtle scale pulse draws attention to the "call" action without
   * being distracting. This only runs on mobile (< 768px).
   */
  if (isMobile) {
    var navCta = document.querySelector('.nav-cta');
    if (navCta) {
      animate(navCta, { scale: [1, 1.04, 1] }, { duration: 2, repeat: Infinity, ease: 'easeInOut' });
    }
  }


  // ─── SECTION 2: Hero Staggered Entrance Sequence ───────────────────────────
  /**
   * The hero loads with a top-to-bottom stagger:
   *   Location badge → Subheadline → H1 (spring scale) → Descriptor → CTA Button → Trust spans
   *
   * Each element's delay is offset slightly to create a flowing reveal.
   * The H1 uses spring physics for a natural "landing" feel.
   *
   * This runs on page load — either immediately (if already loaded) or
   * after the window 'load' event fires.
   */
  function runHeroAnimations() {
    var loc = document.querySelector('.hero-location');
    var sub = document.querySelector('.hero-subheadline');
    var h1  = document.querySelector('.hero h1');
    var desc = document.querySelector('.hero-desc');
    var btn  = document.querySelector('.hero .btn');
    var trustSpans = document.querySelectorAll('.hero-trust-line span');

    if (loc)  animate(loc,  { opacity: [0, 1], y: [-20, 0] }, { duration: 0.5 * timeScale, delay: 0.1 * timeScale });
    if (sub)  animate(sub,  { opacity: [0, 1], y: [20, 0] },  { duration: 0.5 * timeScale, delay: 0.25 * timeScale });
    if (h1)   animate(h1,   { opacity: [0, 1], scale: [0.95, 1] }, { type: 'spring', stiffness: 300, damping: 24, delay: 0.4 * timeScale });
    if (desc) animate(desc, { opacity: [0, 1] }, { duration: 0.5, delay: 0.6 * timeScale });
    if (btn)  animate(btn,  { opacity: [0, 1], scale: [0.9, 1] }, { type: 'spring', stiffness: 300, damping: 24, delay: 0.75 * timeScale });
    if (trustSpans.length) {
      animate(trustSpans, { opacity: [0, 1] }, {
        delay: stagger(0.1 * timeScale, { startDelay: 0.9 * timeScale })
      });
    }
  }

  if (document.readyState === 'complete') {
    runHeroAnimations();
  } else {
    window.addEventListener('load', runHeroAnimations);
  }


  // ─── SECTION 3: Trust Strip — Slide In From Left ───────────────────────────
  /**
   * The copper trust strip (Free Inspection / Licensed / Storm Damage)
   * slides its 3 items in from the left when scrolled into view.
   * The -50px margin means the animation fires slightly before the element
   * is fully in view — feels more natural on scroll.
   */
  inView('.trust-strip', function () {
    var items = document.querySelectorAll('.trust-item');
    if (items.length) {
      animate(items, { opacity: [0, 1], x: [isMobile ? -20 : -40, 0] }, {
        type: 'spring', stiffness: 300, damping: 24,
        delay: stagger(0.12 * timeScale)
      });
    }
  }, { margin: '-50px 0px' });


  // ─── SECTION 4: Services Grid — Staggered Fade Up ─────────────────────────
  /**
   * MOBILE: Each card triggers individually as it scrolls into view.
   *   - Prevents the stagger from firing too early before cards are visible.
   *   - The -15% margin means each card animates when 85% of it is in frame.
   *
   * DESKTOP: All 6 cards animate together in a stagger when the grid enters view.
   *   - Creates a more dramatic "reveal" effect at wider viewport widths.
   */
  if (isMobile) {
    document.querySelectorAll('.service-card').forEach(function (card) {
      inView(card, function () {
        animate(card, { opacity: [0, 1], y: [40, 0] }, {
          type: 'spring', stiffness: 150, damping: 25
        });
      }, { margin: '-15% 0px' });
    });
  } else {
    inView('.services-grid', function () {
      var cards = document.querySelectorAll('.service-card');
      if (cards.length) {
        animate(cards, { opacity: [0, 1], y: [40, 0] }, {
          type: 'spring', stiffness: 150, damping: 25,
          delay: stagger(0.15) // 150ms between each card
        });
      }
    }, { margin: '-100px 0px' });
  }


  // ─── SECTION 5: Facebook CTA — Scale In ───────────────────────────────────
  /**
   * The reviews/facebook box scales in from 92% to 100% with spring physics.
   * This "pop" effect draws the eye without being aggressive.
   */
  inView('.reviews-section', function () {
    var box = document.querySelector('.reviews-box');
    if (box) {
      animate(box, { opacity: [0, 1], scale: [0.92, 1] }, {
        type: 'spring', stiffness: 350, damping: 30
      });
    }
    // Animate star icons if present (legacy — kept for compatibility)
    var stars = document.querySelectorAll('.reviews-box i.ph-star-fill');
    if (stars.length) {
      stars.forEach(function (s) { s.style.opacity = '0'; });
      animate(stars, { opacity: [0, 1], scale: [0.5, 1] }, {
        delay: stagger(0.08, { startDelay: 0.2 })
      });
    }
  }, { margin: '-100px 0px' });


  // ─── SECTION 6: CTA Section — Power Reveal ─────────────────────────────────
  /**
   * The final CTA section uses a top-to-bottom sequence:
   *   Heading → Paragraph → Phone number (spring scale) → Call button
   *
   * The phone number springs in aggressively (high stiffness/low damping)
   * to emphasize its importance as a conversion element.
   */
  inView('.cta-section', function () {
    var h2     = document.querySelector('.cta-section h2');
    var p      = document.querySelector('.cta-section p');
    var ph     = document.querySelector('.cta-section .huge-phone');
    var ctaBtn = document.querySelector('.cta-section .btn');

    if (h2)     animate(h2,     { opacity: [0, 1], y: [20, 0] }, { duration: 0.5 });
    if (p)      animate(p,      { opacity: [0, 1] },             { duration: 0.5, delay: 0.2 });
    if (ph)     animate(ph,     { opacity: [0, 1], scale: [0.8, 1] }, { type: 'spring', stiffness: 500, damping: 18, delay: 0.35 });
    if (ctaBtn) animate(ctaBtn, { opacity: [0, 1], scale: [0.9, 1] }, { type: 'spring', stiffness: 300, damping: 20, delay: 0.55 });
  }, { margin: '-100px 0px' });


  // ─── ACCENT DIVIDERS — Left-to-Right Wipe ──────────────────────────────────
  /**
   * The copper divider bars (1 used between sections) wipe in from left to right.
   * Uses scaleX from 0 → 1 with transform-origin set to 'left' in CSS.
   */
  document.querySelectorAll('.accent-divider').forEach(function (divider) {
    inView(divider, function () {
      animate(divider, { opacity: [0, 1], scaleX: [0, 1] }, { duration: 0.6, ease: 'easeOut' });
    }, { margin: '-50px 0px' });
  });


  // ─── MICRO-INTERACTIONS: Desktop Hover & Mobile Touch ─────────────────────
  /**
   * All .btn and .nav-cta elements get:
   *
   *   DESKTOP: mouseenter/leave scale spring (slight grow on hover)
   *     - Uses high stiffness spring for a snappy, confident feel
   *     - Skipped entirely on mobile to avoid conflicts with touch events
   *
   *   MOBILE: touchstart instant scale-down (0.96) → spring-back on touchend
   *     - Gives physical "press" feedback since hover states don't exist on touch
   *     - passive: true on touchstart for scroll performance
   */
  document.querySelectorAll('.btn, .nav-cta').forEach(function (btn) {
    // Desktop hover
    btn.addEventListener('mouseenter', function () {
      if (!isMobile && !prefersReducedMotion) animate(btn, { scale: 1.03 }, { type: 'spring', stiffness: 400, damping: 17 });
    });
    btn.addEventListener('mouseleave', function () {
      if (!isMobile && !prefersReducedMotion) animate(btn, { scale: 1 }, { type: 'spring', stiffness: 400, damping: 17 });
    });

    // Mobile touch press feedback
    btn.addEventListener('touchstart', function () {
      btn.style.transform = 'scale(0.96)';
    }, { passive: true });

    btn.addEventListener('touchend', function () {
      if (!prefersReducedMotion) animate(btn, { scale: [0.96, 1] }, { type: 'spring', stiffness: 600, damping: 20 });
    });
  });

})();
