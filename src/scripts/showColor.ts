import { gsap } from 'gsap';

export async function showColor(stack: Element, index: number) {
  const layers = [...stack.querySelectorAll<HTMLImageElement>('[data-layer]')];
  const next = layers[index];
  const current = layers.find((layer) => layer.hasAttribute('data-active'));
  if (!next || next === current) return;

  gsap.killTweensOf(layers);
  gsap.set(layers, { clearProps: 'opacity,filter' });
  layers.forEach((layer) => {
    layer.toggleAttribute('data-previous', layer === current);
    layer.toggleAttribute('data-active', layer === next);
    layer.setAttribute('aria-hidden', String(layer !== next));
  });

  gsap.set(next, { opacity: 0 });
  next.loading = 'eager';
  await next.decode().catch(() => {});
  if (!next.hasAttribute('data-active')) return;

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.fromTo(
    next,
    { opacity: 0, filter: still ? 'none' : 'blur(6px)' },
    {
      opacity: 1,
      filter: still ? 'none' : 'blur(0px)',
      duration: still ? 0.2 : 0.55,
      ease: 'power2.out',
      onComplete: () => {
        current?.removeAttribute('data-previous');
        gsap.set(layers, { clearProps: 'opacity,filter' });
      },
    },
  );
}
