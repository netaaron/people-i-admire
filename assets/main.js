(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Year slider: who was alive, and how old
  const year = $('#year'), out = $('#yr'), msg = $('#msg'), cur = $('.cursor i');
  const rows = $$('.chart li').map(li => ({ li, b: +li.dataset.b, d: +li.dataset.d || Infinity, age: $('.age', li) }));
  const num = ['', '一', '兩', '三', '四', '五', '六', '七', '八', '九', '十', '十一'];
  const alive = y => rows.filter(r => y >= r.b && y <= r.d).length;
  const most = Math.max(...rows.map(r => alive(r.b)));
  const draw = () => {
    const y = +year.value;
    let n = 0;
    rows.forEach(r => {
      const on = y >= r.b && y <= r.d;
      n += on;
      r.li.classList.toggle('off', !on);
      r.age.textContent = on ? `${y - r.b} 歲` : '';
    });
    out.textContent = y;
    msg.textContent = n === 0 ? '這一年，他們都還沒出生。'
      : n === most ? `${num[n]}人在世，人數最多。`
      : `這一年，${num[n]}人在世。`;
    year.setAttribute('aria-valuetext', `${y} 年，${n} 人在世`);
    cur.style.setProperty('--x', (y - year.min) / (year.max - year.min) * 100 + '%');
  };
  year.addEventListener('input', draw);
  draw();

  // Rail: appears after the cover, marks the person being read
  const rail = $('.rail'), links = $$('.rl');
  new IntersectionObserver(([e]) => rail.classList.toggle('on', !e.isIntersecting), { rootMargin: '-45% 0px 0px 0px' }).observe($('.hero'));
  const seen = new IntersectionObserver(es => es.forEach(e => {
    const a = links.find(l => l.hash === '#' + e.target.id);
    e.isIntersecting ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
  }), { rootMargin: '-50% 0px -50% 0px' });
  $$('.person').forEach(p => seen.observe(p));
})();
