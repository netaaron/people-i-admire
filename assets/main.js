(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Year slider: who was alive, and how old
  const year = $('#year'), out = $('#yr'), msg = $('#msg'), cur = $('.cursor i');
  const rows = $$('.chart li').map(li => ({ li, n: li.dataset.n, b: +li.dataset.b, d: +li.dataset.d || Infinity, age: $('.age', li) }));
  const num = ['', '一', '兩', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二'];
  const names = f => rows.filter(f).map(r => r.n).join('、');
  const draw = () => {
    const y = +year.value;
    let n = 0;
    rows.forEach(r => {
      const on = y >= r.b && y <= r.d;
      n += on;
      r.li.classList.toggle('off', !on);
      r.age.textContent = on ? `${y - r.b} 歲` : y < r.b ? '未出生' : '已辭世';
    });
    const born = names(r => r.b === y), died = names(r => r.d === y);
    const count = n ? `${num[n]}人在世` : '都還沒出生';
    const event = [born && `${born}出生`, died && `${died}辭世`].filter(Boolean).join('，');
    out.textContent = y;
    $('b', msg).textContent = count;
    $('i', msg).textContent = event;
    year.setAttribute('aria-valuetext', `${y} 年，${count}${event && '，' + event}`);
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
