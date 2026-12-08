document.addEventListener(
  'click',
  (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null;
    if (!link) return;

    const url = new URL(link.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search) return;
    const section = url.hash ? document.getElementById(url.hash.slice(1)) : null;
    if (!section) return;

    event.preventDefault();
    const jump = () => section.scrollIntoView({ behavior: 'instant' });
    if (document.startViewTransition) document.startViewTransition(jump);
    else jump();
    history.replaceState(history.state, '', url.pathname + url.search);
  },
  true,
);
