// Before/after compare: the range input drives --pos. Builds the shared parts
// so each page only writes <div class="ba" data-before data-after data-alt>.
(() => {
  const knob = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6"/></svg>';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.ba').forEach((fig) => {
    const alt = fig.dataset.alt || 'kitchen cabinets';
    const start = Number(fig.dataset.start || 50);
    fig.insertAdjacentHTML('afterbegin',
      `<img class="ba-before" src="${fig.dataset.before}" alt="Before: ${alt}" loading="lazy" decoding="async">` +
      `<img class="ba-after" src="${fig.dataset.after}" alt="After: ${alt}" loading="lazy" decoding="async">` +
      `<span class="ba-line" aria-hidden="true"><span class="ba-knob">${knob}</span></span>` +
      `<span class="ba-tag b" aria-hidden="true">Before</span><span class="ba-tag a" aria-hidden="true">After</span>` +
      (fig.dataset.sample !== undefined ? '<span class="ba-sample">Sample photo</span>' : '') +
      `<input class="ba-range" type="range" min="0" max="100" value="${start}" aria-label="Compare before and after: ${alt}">`);
    const range = fig.querySelector('.ba-range');
    const set = (v) => fig.style.setProperty('--pos', v + '%');
    set(start);
    range.addEventListener('input', () => { fig.dataset.touched = '1'; set(range.value); });
    // One authored moment: the first time a compare scrolls into view, the
    // fresh paint wipes across from the left edge to the resting position.
    if (reduce || fig.dataset.intro === undefined) return;
    set(100);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now(), dur = 1400;
      const step = (t) => {
        if (fig.dataset.touched) return;
        const k = Math.min(1, (t - t0) / dur), ease = 1 - Math.pow(2, -10 * k);
        set(100 - (100 - start) * ease);
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.45 });
    io.observe(fig);
  });
})();
