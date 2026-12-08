import { whileVisible } from '@scripts/whileVisible';

export function playWhileVisible(video: HTMLVideoElement) {
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  if (video.readyState === HTMLMediaElement.HAVE_NOTHING) video.load();

  return whileVisible(video, (active) => {
    if (active) video.play().catch(() => {});
    else video.pause();
  });
}
