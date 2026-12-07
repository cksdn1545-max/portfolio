
const CODE = { guide:'Work<br>guide', pipeline:'Review<br>tool', exam:'Exam<br>prep', opic:'Speaking<br>drill', fc:'Training<br>log', jobs:'Job<br>picks' };
const $ = s => document.querySelector(s);
const shot = id => (typeof SHOTS !== 'undefined' ? SHOTS[id] : `img/shots/${id}.webp`);
const md = t => t.replace(/\*\*(.+?)\*\*/g, '<b class="em">$1</b>');
const num = i => String(i + 1).padStart(2, '0');

$('#tabs').innerHTML = Object.keys(GROUPS).map(g => `<div class="slab lbl">${g}</div>` +
  P.map((p, i) => p.grp === g ? `<a class="tab" data-go="${p.id}"><span class="no">${num(i)}</span><span class="nm">${p.name}</span></a>` : '').join('')).join('');
$('#cards').innerHTML = P.map((p, i) => `<div class="pc" data-go="${p.id}"><div class="im"><img src="${shot(p.id)}" alt="${p.name}" loading="lazy"></div>
  <div class="meta"><span class="lbl">${num(i)}</span><span class="lbl">${p.grp}</span></div><b>${p.name}</b><p>${p.one}</p></div>`).join('');

function proj(i) {
  const p = P[i], pv = P[(i + P.length - 1) % P.length], nx = P[(i + 1) % P.length];
  const plain = D[p.id] && D[p.id].plain;
  return `
  <div class="ph2">
    <div class="top"><span class="lbl">${num(i)} / ${String(P.length).padStart(2, '0')} — ${p.area}</span><span class="lbl">${p.chips.join(' · ')}</span></div>
    <div class="code disp">${CODE[p.id]}<b>.</b></div>
    <div class="grid">
      <h1>${p.title.replace('\n', '<br>')}</h1>
      <div><span class="lbl">What it is · 이게 무엇인가</span><p class="what">${p.what}</p>
        <a class="cta" data-to="live">실제 화면 보기 ↓</a></div>
    </div>
  </div>
  <div class="blk"><div class="lab"><span class="lbl">Why</span><b>왜 만들었나</b></div><p class="t">${md(p.why)}</p></div>
  <div class="live" id="live">
    <div class="livehead"><div><span class="lbl">Live</span><b>실제 화면</b></div><p>${plain ? '실제로 쓰는 화면 그대로예요. 직접 눌러보세요.' : '오른쪽 번호를 누르면 화면에서 해당 부분이 강조돼요.'}</p></div>
    <div class="livegrid"><div class="stage" id="stage"></div><aside class="guide" id="notes"></aside></div>
  </div>
  <div class="blk"><div class="lab"><span class="lbl">Difference</span><b>이미 있는 것과 다른 점</b></div><p class="t">${md(p.diff)}</p></div>
  <div class="blk"><div class="lab"><span class="lbl">Thinking</span><b>만들면서 고민한 것</b></div><div class="trace2"><div class="hd"><span class="lbl">고민</span><span class="lbl">이렇게 정했어요</span></div>${p.trace.map(t => `<div class="rw"><b class="q">${t[0]}</b><div><p>${t[2]}</p><span class="ft">${t[1]}</span></div></div>`).join('')}</div></div>
  <div class="blk"><div class="lab"><span class="lbl">Log</span><b>써보고 고친 기록</b></div><ol class="log">${p.log.map(l => `<li><span>${l[0]}</span><p>${l[1]}</p></li>`).join('')}</ol></div>
  <div class="pn"><a data-go="${pv.id}"><span class="lbl">Prev</span>${pv.name}</a><a data-go="${nx.id}"><span class="lbl">Next</span>${nx.name}</a></div>`;
}
function go(id) {
  const i = P.findIndex(p => p.id === id);
  clearAll();
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('on', t.dataset.go === (i < 0 ? 'home' : id)));
  $('#v-home').classList.toggle('on', i < 0); $('#v-proj').classList.toggle('on', i >= 0);
  if (i >= 0) { $('#v-proj').innerHTML = proj(i); mount(id, $('#stage'), $('#notes')); document.body.classList.add('mini'); bind($('#v-proj')); }
  else { $('#v-proj').innerHTML = ''; document.body.classList.remove('mini'); }
  window.scrollTo({ top: 0 }); try { history.replaceState(null, '', '#' + (i < 0 ? 'home' : id)); } catch (e) {}
}
function bind(root) {
  root.querySelectorAll('[data-go]').forEach(e => e.onclick = () => go(e.dataset.go));
  root.querySelectorAll('[data-to]').forEach(e => e.onclick = () => document.getElementById(e.dataset.to).scrollIntoView({ behavior: 'smooth' }));
}
bind(document);
document.querySelectorAll('[data-scroll]').forEach(e => e.onclick = () => document.getElementById(e.dataset.scroll).scrollIntoView({ behavior: 'smooth' }));
$('#toggle').onclick = e => { e.stopPropagation(); document.body.classList.toggle('mini'); };

// custom cursor
(() => {
  const c = $('.cur'), r = $('.ring'); if (!c || !matchMedia('(hover:hover) and (pointer:fine)').matches) { document.body.classList.remove('cc'); return; }
  let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;
  addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; c.style.left = x + 'px'; c.style.top = y + 'px'; c.classList.remove('hide'); r.classList.remove('hide'); });
  document.addEventListener('mouseleave', () => { c.classList.add('hide'); r.classList.add('hide'); });
  addEventListener('blur', () => { c.classList.add('hide'); r.classList.add('hide'); });
  document.addEventListener('mouseover', e => {
    const t = e.target; if (t.tagName === 'IFRAME') { c.classList.add('hide'); r.classList.add('hide'); return; }
    r.classList.toggle('on', !!t.closest('a,button,[data-go],[data-to],[data-scroll],.gitem:not(.plain),.gvb,.t3,label'));
  });
  (function loop() { rx += (x - rx) * .18; ry += (y - ry) * .18; r.style.left = rx + 'px'; r.style.top = ry + 'px'; requestAnimationFrame(loop); })();
})();
go(location.hash.slice(1) || 'home');
