import { useEffect } from 'react';
import './motion.css';

// Individual translate / scale / rotate properties stack with Framer Motion's `transform`.
type Effect = Keyframe;
const rise: Effect = { opacity: 0, translate: '0 32px' };
const left: Effect = { opacity: 0, translate: '-40px 0' };
const right: Effect = { opacity: 0, translate: '40px 0' };
const pop: Effect = { opacity: 0, scale: '0.94' };
const tilt: Effect = { opacity: 0, translate: '0 40px', rotate: '-2deg' };
const grow: Effect = { opacity: 0, scale: '0.96' };
const zoom: Effect = { opacity: 0, scale: '1.08' };

const END: Effect = { opacity: 1, translate: '0 0', scale: '1', rotate: '0deg' };

// Each section takes the next style, so neighbours never move the same way.
const STYLES: { image: Effect; card: Effect[] }[] = [
  { image: grow, card: [left, right] },
  { image: rise, card: [pop] },
  { image: zoom, card: [tilt] },
  { image: grow, card: [rise] },
];

export function useReplayOnScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const plan = new Map<Element, { from: Effect; delay: number }>();
    const playing = new Map<Element, Animation>();

    document.querySelectorAll('.al section, .al .title, .al footer').forEach((section, s) => {
      const style = STYLES[s % STYLES.length];
      const add = (selector: string, pick: (i: number) => Effect, step: number) =>
        section.querySelectorAll(selector).forEach((el, i) => {
          if (el.closest('.num-wrap, .about-hero-split, [data-no-replay], [style*="transform"]') || plan.has(el)) return;
          plan.set(el, { from: pick(i), delay: Math.min(i, 4) * step });
        });

      add('h1, h2', () => rise, 70);
      add('img, iframe', () => style.image, 60);
      add('.why-card, .item, .four > div, .icons > *, article, li, input, textarea', (i) => style.card[i % style.card.length], 70);
      add('h3, p, button, a', () => rise, 50);
    });

    const enter = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        const item = plan.get(target);
        if (!isIntersecting || !item || playing.has(target)) return;
        const keys = Object.keys(item.from);
        const to = Object.fromEntries(keys.map((k) => [k, END[k]]));
        playing.set(
          target,
          target.animate([item.from, to], {
            duration: 900,
            delay: item.delay,
            easing: 'cubic-bezier(.16,1,.3,1)',
            fill: 'backwards',
          }),
        );
      });
    });

    // Reset only once well off screen, so movement at the edge cannot cause flicker.
    const leave = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) return;
          playing.get(target)?.cancel();
          playing.delete(target);
        });
      },
      { rootMargin: '150px' },
    );

    plan.forEach((_, el) => {
      enter.observe(el);
      leave.observe(el);
    });

    return () => {
      enter.disconnect();
      leave.disconnect();
      playing.forEach((a) => a.cancel());
    };
  }, []);
}
