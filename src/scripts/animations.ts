import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

const onEnter = { start: 'top 85%', once: true } as const;
let media: gsap.MatchMedia | undefined;

function headings() {
  document.querySelectorAll<HTMLElement>('[data-split]').forEach((heading) => {
    SplitText.create(heading, {
      type: 'lines',
      autoSplit: true,
      onSplit: ({ lines }) =>
        gsap.from(lines, {
          y: 28,
          autoAlpha: 0,
          filter: 'blur(10px)',
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'filter',
          scrollTrigger: { trigger: heading, ...onEnter },
        }),
    });
  });
}

function intro() {
  gsap.from('[data-fade]', { y: 20, autoAlpha: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out', clearProps: 'all', scrollTrigger: { trigger: '[data-fade]', ...onEnter } });
}

function cards() {
  gsap.set('[data-reveal]', { y: 40, autoAlpha: 0 });
  ScrollTrigger.batch('[data-reveal]', {
    ...onEnter,
    onEnter: (batch) => gsap.to(batch, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out', overwrite: true }),
  });
}

function parallax() {
  if (!matchMedia('(min-width: 768px)').matches) return;
  gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((layer) => {
    gsap.fromTo(layer, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: layer.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

function counters() {
  gsap.utils.toArray<HTMLElement>('[data-count]').forEach((counter) => {
    gsap.from(counter, { textContent: 0, snap: { textContent: 1 }, duration: 1.2, ease: 'power2.out', scrollTrigger: { trigger: counter, ...onEnter } });
  });
}

document.addEventListener('astro:page-load', () => {
  media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', () => {
    headings();
    intro();
    cards();
    counters();
    parallax();
  });
});

document.addEventListener('astro:before-swap', () => media?.revert());
