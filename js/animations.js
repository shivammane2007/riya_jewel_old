/**
 * RIYA Jewellery - GSAP Animations
 */

const hasGsap = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (hasGsap) {
  gsap.registerPlugin(ScrollTrigger);
}

// Initialize animations when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  initNavScroll();

  if (!hasGsap || prefersReducedMotion) {
    return;
  }

  initHeroAnimation();
  initScrollAnimations();
  initHoverEffects();
});

// Recalculate trigger positions once images and fonts finish loading
window.addEventListener('load', () => {
  if (hasGsap && !prefersReducedMotion) {
    ScrollTrigger.refresh();
  }
});

/**
 * Helper: Animate an element or list safely with explicit start & end states.
 * Elements already inside or above the viewport on load stay visible immediately.
 */
function animateOnScroll(targets, fromVars, toVars, triggerEl) {
  const elements = Array.from(targets).filter(Boolean);
  if (!elements.length) return;

  const anchor = triggerEl || elements[0];
  const rect = anchor.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.92) {
    gsap.set(elements, { opacity: 1, x: 0, y: 0, scale: 1 });
    return;
  }

  gsap.fromTo(
    elements,
    fromVars,
    {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      duration: 0.85,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      ...toVars,
      scrollTrigger: {
        trigger: anchor,
        start: 'top 92%',
        once: true
      }
    }
  );
}

/**
 * Hero Section Animation
 */
function initHeroAnimation() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.fromTo(
    '.hero__tagline',
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.9, delay: 0.15, clearProps: 'transform,opacity' }
  )
    .fromTo(
      '.hero__title',
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, clearProps: 'transform,opacity' },
      '-=0.65'
    )
    .fromTo(
      '.hero__description',
      { y: 25, opacity: 0 },
      { y: 0, opacity: 0.7, duration: 0.75, clearProps: 'transform,opacity' },
      '-=0.6'
    )
    .fromTo(
      '.hero__cta',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, clearProps: 'transform,opacity' },
      '-=0.45'
    )
    .fromTo(
      '.hero__scroll',
      { opacity: 0 },
      { opacity: 0.5, duration: 0.8, clearProps: 'opacity' },
      '-=0.3'
    );

  // Parallax effect on hero decorations
  gsap.to('.hero__decor--1', {
    y: -50,
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1
    }
  });

  gsap.to('.hero__decor--2', {
    y: -30,
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1
    }
  });
}

/**
 * Scroll-triggered Animations
 * Uses a Set to guarantee no element ever gets two conflicting opacity tweens.
 */
function initScrollAnimations() {
  const animated = new Set();

  // Section headers
  gsap.utils.toArray('.section__header').forEach(header => {
    const children = Array.from(header.children);
    children.forEach(el => animated.add(el));
    animateOnScroll(
      children,
      { y: 35, opacity: 0 },
      { duration: 0.75, stagger: 0.12 },
      header
    );
  });

  // Intro section animation
  const intro = document.querySelector('.intro');
  if (intro) {
    const imageWrapper = intro.querySelector('.intro__image-wrapper');
    const introImage = intro.querySelector('.intro__image');
    if (introImage) animated.add(introImage);
    if (imageWrapper) {
      animated.add(imageWrapper);
      animateOnScroll([imageWrapper], { x: -50, opacity: 0 }, { duration: 0.9 }, intro);
    }

    const introContentChildren = Array.from(intro.querySelectorAll('.intro__content > *'));
    introContentChildren.forEach(el => animated.add(el));
    animateOnScroll(
      introContentChildren,
      { x: 35, opacity: 0 },
      { duration: 0.75, stagger: 0.1 },
      intro
    );
  }

  // Featured cards stagger animation
  const featuredGrid = document.querySelector('.featured__grid');
  const featuredCards = Array.from(document.querySelectorAll('.featured__card'));
  if (featuredGrid && featuredCards.length) {
    featuredCards.forEach(el => animated.add(el));
    animateOnScroll(
      featuredCards,
      { y: 50, opacity: 0 },
      { duration: 0.75, stagger: 0.12 },
      featuredGrid
    );
  }

  // Product cards stagger animation (per grid so every category reveals cleanly)
  gsap.utils.toArray('.products__grid').forEach(grid => {
    const cards = Array.from(grid.querySelectorAll('.product-card'));
    cards.forEach(el => animated.add(el));
    animateOnScroll(
      cards,
      { y: 40, opacity: 0 },
      { duration: 0.7, stagger: 0.1 },
      grid
    );
  });

  // Values items animation (grouped per parent container)
  const valuesGrids = new Set();
  document.querySelectorAll('.values__item, .exp-values__item').forEach(item => {
    if (item.parentElement) valuesGrids.add(item.parentElement);
  });
  valuesGrids.forEach(grid => {
    const items = Array.from(grid.querySelectorAll('.values__item, .exp-values__item'));
    items.forEach(el => animated.add(el));
    animateOnScroll(
      items,
      { y: 35, opacity: 0 },
      { duration: 0.7, stagger: 0.1 },
      grid
    );
  });

  // Split sections
  gsap.utils.toArray('.split').forEach(split => {
    const image = split.querySelector('.split__image');
    const content = split.querySelector('.split__content');

    if (image) {
      animated.add(image);
      animateOnScroll([image], { x: -45, opacity: 0 }, { duration: 0.9 }, split);
    }

    if (content) {
      const children = Array.from(content.children);
      children.forEach(el => animated.add(el));
      animateOnScroll(
        children,
        { x: 30, opacity: 0 },
        { duration: 0.75, stagger: 0.1 },
        split
      );
    }
  });

  // Editorial items (lookbook)
  gsap.utils.toArray('.editorial__item').forEach((item, i) => {
    const direction = i % 2 === 0 ? -45 : 45;
    animated.add(item);
    animateOnScroll([item], { x: direction, opacity: 0 }, { duration: 0.9 }, item);
  });

  // Generic reveal animations for any element not already handled above
  document.querySelectorAll('.reveal').forEach(el => {
    if (animated.has(el)) return;

    const fromVars = { opacity: 0 };
    if (el.classList.contains('reveal--left')) {
      fromVars.x = -40;
    } else if (el.classList.contains('reveal--right')) {
      fromVars.x = 40;
    } else if (el.classList.contains('reveal--scale')) {
      fromVars.scale = 0.95;
    } else {
      fromVars.y = 35;
    }

    animateOnScroll([el], fromVars, { duration: 0.8 }, el);
  });
}

/**
 * Navigation Scroll Effect (works with or without GSAP)
 */
function initNavScroll() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  const updateNav = () => {
    if (window.scrollY > 80) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  };

  updateNav();
  window.addEventListener('scroll', updateNav, { passive: true });
}

/**
 * Hover Effects
 */
function initHoverEffects() {
  // Product card hover
  document.querySelectorAll('.product-card').forEach(card => {
    const img = card.querySelector('img');
    if (!img) return;

    card.addEventListener('mouseenter', () => {
      gsap.to(img, {
        scale: 1.08,
        duration: 0.5,
        ease: 'power2.out'
      });
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(img, {
        scale: 1,
        duration: 0.5,
        ease: 'power2.out'
      });
    });
  });

  // Button hover glow
  document.querySelectorAll('.btn--primary').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
      gsap.to(btn, {
        boxShadow: '0 0 30px rgba(212, 175, 138, 0.4)',
        duration: 0.3
      });
    });

    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, {
        boxShadow: 'none',
        duration: 0.3
      });
    });
  });
}

/**
 * Page Transition (optional)
 */
function pageTransition(url) {
  const overlay = document.querySelector('.page-transition');
  if (!overlay || !hasGsap) {
    window.location.href = url;
    return;
  }

  gsap.to(overlay, {
    y: 0,
    duration: 0.5,
    ease: 'power3.inOut',
    onComplete: () => {
      window.location.href = url;
    }
  });
}
