const content = ':is(.docs-container, .docs-spy-section, .landing-main)';
const scrollBlocks = [
  '.reveal-block',
  '.reveal-card',
  '[data-scroll-reveal]',
  `${content} > :is(h2, h3, .t-intro, .t-box, .t-colors, .overflow-auto)`,
  `${content} > :is(.t-cols, .t-cols-3, .t-tiles) > :is(.t-box, .t-tile, article, figure)`,
].join(', ');

export function initSiteMotion(stage: HTMLElement) {
  const body = document.body;
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const seen = new WeakSet<Element>();
  const animations = new Set<Animation>();
  let scrollObserver: IntersectionObserver | undefined;
  let motifObserver: IntersectionObserver | undefined;
  let playIntro = !window.location.hash && window.scrollY < 2;

  function animate(element: Element, keyframes: Keyframe[], duration: number, delay = 0) {
    const animation = element.animate(keyframes, {
      duration,
      delay,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      fill: 'backwards',
    });
    animations.add(animation);
    animation.finished.then(() => animations.delete(animation), () => animations.delete(animation));
  }

  function stop() {
    scrollObserver?.disconnect();
    motifObserver?.disconnect();
    scrollObserver = undefined;
    motifObserver = undefined;
    animations.forEach((animation) => animation.cancel());
    animations.clear();
    stage.querySelectorAll('[data-motion-visible]').forEach((element) => element.removeAttribute('data-motion-visible'));
  }

  function sync() {
    if (preference.matches || body.classList.contains('reduced')) {
      stop();
      playIntro = false;
      return;
    }
    if (scrollObserver) return;

    if (playIntro) {
      stage.querySelectorAll('[data-hero-intro]').forEach((element, index) => {
        animate(element, [
          { opacity: 0.86, translate: '0 7px' },
          { opacity: 1, translate: '0 0' },
        ], 260, index * 24);
      });
      stage.querySelectorAll('[data-hero-art] path').forEach((path, index) => {
        animate(path, [
          { strokeDasharray: '1 1', strokeDashoffset: '0.6' },
          { strokeDasharray: '1 1', strokeDashoffset: '0' },
        ], 460, index * 21);
      });
    }
    playIntro = false;

    const headerHeight = document.querySelector<HTMLElement>('.site-header')?.offsetHeight ?? 0;
    const revealInset = 32;
    let initialEntries = true;

    scrollObserver = new IntersectionObserver((entries, observer) => {
      let index = 0;
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        seen.add(target);
        if (initialEntries || target.contains(document.activeElement)) continue;
        animate(target, [
          { opacity: 0.55, translate: '0 18px' },
          { opacity: 1, translate: '0 0' },
        ], 320, Math.min(index++ * 36, 108));
      }
      initialEntries = false;
    }, { rootMargin: `-${headerHeight}px 0px -${revealInset}px 0px` });

    for (const block of stage.querySelectorAll(scrollBlocks)) {
      if (!seen.has(block)) scrollObserver.observe(block);
    }

    const motifs = stage.querySelectorAll('[data-bear-animated], [data-encuentro-animated]');
    if (motifs.length) {
      motifObserver = new IntersectionObserver((entries) => {
        for (const { target, isIntersecting } of entries) {
          target.toggleAttribute('data-motion-visible', isIntersecting);
        }
      });
      motifs.forEach((motif) => motifObserver?.observe(motif));
    }
  }

  sync();
  preference.addEventListener('change', sync);
  const bodyObserver = new MutationObserver(sync);
  bodyObserver.observe(body, { attributes: true, attributeFilter: ['class'] });

  return () => {
    preference.removeEventListener('change', sync);
    bodyObserver.disconnect();
    stop();
  };
}
