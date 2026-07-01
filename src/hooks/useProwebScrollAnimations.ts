import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * useProwebScrollAnimations
 *
 * Replicates proweb.gr's main.js motion system:
 * 1. header_ani()        — logo shrinks, menu toggler slides up on scroll
 * 2. fadeInUp()          — .fade-in-up elements reveal on viewport entry
 * 3. proHeaderAni()      — .pro-header-wrapper bottom lines expand on scroll
 *
 * Uses GSAP ScrollTrigger for scrubbed logo/toggler,
 * and IntersectionObserver for the pure-CSS fallbacks.
 */
export function useProwebScrollAnimations() {
  useEffect(() => {
    // Small delay so DOM is fully painted
    const timer = setTimeout(() => {
      initScrollAnimations();
    }, 100);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);
}

function initScrollAnimations() {
  // ── 1. Fade-in-up reveals ──────────────────────────────────
  // Pure IntersectionObserver — CSS handles the transition
  const fadeEls = document.querySelectorAll<HTMLElement>('.fade-in-up');
  if (fadeEls.length) {
    const fadeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            // Stagger by index within visible batch
            const el = entry.target as HTMLElement;
            const delay = parseFloat(el.dataset.fadeDelay || '0');
            setTimeout(() => {
              el.classList.add('revealed');
            }, delay * 1000);
            fadeObserver.unobserve(el);
          }
        });
      },
      { threshold: 0, rootMargin: '0px 0px -50px 0px' }
    );
    fadeEls.forEach(el => fadeObserver.observe(el));
  }

  // ── 2. Pro-header line expand ──────────────────────────────
  const headerWrappers = document.querySelectorAll<HTMLElement>('.pro-header-wrapper');
  if (headerWrappers.length) {
    const lineObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('line-revealed');
            lineObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: '0px 0px -50px 0px' }
    );
    headerWrappers.forEach(el => lineObserver.observe(el));
  }

  // ── 3. Header logo shrink + toggler slide (GSAP scrubbed) ──
  // Logo: full width → narrow on scroll (CSS transition handles smooth)
  const masthead = document.getElementById('pw-masthead');
  const logo = document.querySelector<HTMLElement>('.pw-logo');
  const toggler = document.querySelector<HTMLElement>('.pw-toggler-wrap');

  if (masthead && logo) {
    ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: '+=400',
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        // Logo font-size interpolates from full → 60% size
        const startSize = parseFloat(getComputedStyle(logo).fontSize);
        logo.style.fontSize = `clamp(18px, ${3.5 - p * 1.5}vw, ${60 - p * 24}px)`;
        logo.style.opacity = String(1 - p * 0.3);
        if (toggler) {
          toggler.style.transform = `translateY(${-p * 64}px)`;
        }
      },
    });
  }
}
