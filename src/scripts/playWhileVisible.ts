interface Options {
  threshold?: number;
}

export function playWhileVisible(video: HTMLVideoElement, { threshold = 0.25 }: Options = {}) {
  const events = new AbortController();
  let visible = false;

  const sync = () => {
    if (visible && !document.hidden) video.play().catch(() => {});
    else video.pause();
  };

  const observer = new IntersectionObserver(
    (entries) => {
      visible = entries.at(-1)?.isIntersecting ?? false;
      sync();
    },
    { threshold },
  );

  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  if (video.readyState === HTMLMediaElement.HAVE_NOTHING) video.load();
  observer.observe(video);
  document.addEventListener('visibilitychange', sync, { signal: events.signal });

  return () => {
    observer.disconnect();
    events.abort();
    video.pause();
  };
}
