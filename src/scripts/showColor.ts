import { gsap } from 'gsap';

export async function showColor(stack: Element, index: number) {
  const layers = [...stack.querySelectorAll<HTMLImageElement>('[data-layer]')];
  const next = layers[index];
  const current = layers.find((layer) => layer.hasAttribute('data-active'));
  if (!next || next === current) return;

  gsap.killTweensOf(layers);
  gsap.set(layers, { clearProps: 'clipPath,transform' });
  layers.forEach((layer) => {
    layer.toggleAttribute('data-previous', layer === current);
    layer.toggleAttribute('data-active', layer === next);
    layer.setAttribute('aria-hidden', String(layer !== next));
  });

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  gsap.set(next, { clipPath: 'inset(0% 0% 0% 100%)' });
  next.loading = 'eager';
  await next.decode().catch(() => {});
  if (!next.hasAttribute('data-active')) return;

  if (current) gsap.to(current, { scale: 1.08, duration: 0.9, ease: 'power3.inOut' });
  gsap.fromTo(
    next,
    { clipPath: 'inset(0% 0% 0% 100%)', scale: 1.16 },
    {
      clipPath: 'inset(0% 0% 0% 0%)',
      scale: 1,
      duration: 0.9,
      ease: 'power3.inOut',
      onComplete: () => {
        current?.removeAttribute('data-previous');
        gsap.set(layers, { clearProps: 'clipPath,transform' });
      },
    },
  );
}
