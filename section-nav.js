// Leave room between the last two anchor stops even when both sections fit on screen.
(() => {
  function redirectOldInterestsLink() {
    if (location.hash !== '#interests') return false;
    location.replace('interests.html');
    return true;
  }
  if (redirectOldInterestsLink()) return;
  window.addEventListener('hashchange', redirectOldInterestsLink);
  const links = [...document.querySelectorAll('.section-menu a[href^="#"]')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  let stops = [], frame = 0;
  function measure() {
    const max = Math.max(0, document.documentElement.scrollHeight - innerHeight);
    const inset = document.querySelector('.site-header').getBoundingClientRect().height + 12;
    const tops = sections.map(section => section.getBoundingClientRect().top + scrollY);
    stops = tops.map(top => Math.max(0, Math.min(top - inset, max)));
    for (let i = stops.length - 2; i >= 0; i--) {
      const gap = Math.min(100, (tops[i + 1] - tops[i]) / 2);
      stops[i] = Math.max(0, Math.min(stops[i], stops[i + 1] - gap));
    }
    sections.forEach((section, i) => { section.style.scrollMarginTop = (tops[i] - stops[i]) + 'px'; });
    update();
  }
  function update() {
    frame = 0;
    let active = 0;
    stops.forEach((stop, i) => { if (scrollY + 2 >= stop) active = i; });
    links.forEach((link, i) => {
      if (i === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', () => {
    if (!frame) frame = requestAnimationFrame(update);
  }, {passive: true});
  window.addEventListener('resize', measure);
  window.addEventListener('load', measure);
  new ResizeObserver(measure).observe(document.querySelector('main'));
  measure();
})();
