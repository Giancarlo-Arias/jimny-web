interface Options {
  threshold?: number;
}

export function whileVisible(element: Element, onChange: (active: boolean) => void, { threshold = 0.25 }: Options = {}) {
  const events = new AbortController();
  let visible = false;

  const sync = () => onChange(visible && !document.hidden);

  const observer = new IntersectionObserver(
    (entries) => {
      visible = entries.at(-1)?.isIntersecting ?? false;
      sync();
    },
    { threshold },
  );

  observer.observe(element);
  document.addEventListener('visibilitychange', sync, { signal: events.signal });

  return () => {
    observer.disconnect();
    events.abort();
    onChange(false);
  };
}
