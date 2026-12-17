// ===== 灯下观剧：随机开演，一出演完自动换下一出，没演完一轮不重复 =====
const N = DRAMA.length, HOLD = 5200, ORD = '一二三四';
const dr = { d: 0, i: 0, on: false, t: 0, deck: [], list: [] };
const dStage = $('d-stage'), dBtn = $('d-play');
let seen = new Set();
try { seen = new Set(JSON.parse(localStorage.getItem('xt-seen') || '[]').filter(t => DRAMA.some(d => d.t === t))); } catch (e) {}
const cnNum = n => n < 10 ? '零一二三四五六七八九'[n] : (n < 20 ? '' : '一二三四五六七八九'[Math.floor(n / 10) - 1]) + '十' + (n % 10 ? '一二三四五六七八九'[n % 10 - 1] : '');
$('d-total').textContent = cnNum(N);

function draw1() {                       // 从洗好的牌堆里抽一出
  if (!dr.deck.length) dr.deck = shuffle(DRAMA.map((_, i) => i).filter(i => i !== dr.d));
  return dr.deck.pop();
}
function dList() {                       // 戏单：正在演的一出，加两出随机的
  const rest = shuffle(DRAMA.map((_, i) => i).filter(i => i !== dr.d)).slice(0, 2);
  dr.list = [dr.d, ...rest];
  $('d-list').innerHTML = dr.list.map(i => `<button type="button" data-i="${i}"><b>${DRAMA[i].t}</b><span>${DRAMA[i].f[0][0]}，${DRAMA[i].f[0][1]}</span></button>`).join('');
}
function dShow(d, i) {
  Object.assign(dr, { d, i }); clearTimeout(dr.t);
  const [a, b, draw] = DRAMA[d].f[i];
  dStage.innerHTML = `<svg viewBox="0 44 ${W} ${HH}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${DRAMA[d].t}，第${ORD[i]}幕">${draw()}</svg>`;
  $('d-cap').innerHTML = `<span>${a}</span><span>${b}</span>`;
  $('d-name').textContent = `${DRAMA[d].t}　第${ORD[i]}幕`;
  if (!dr.list.includes(d)) dList();
  [...$('d-list').children].forEach(x => x.setAttribute('aria-pressed', +x.dataset.i === d));
  [...$('d-segs').children].forEach((x, k) => { x.className = k < i ? 'past' : ''; if (k === i) { void x.offsetWidth; x.className = dr.on ? 'now' : 'here'; } });
  if (i === 3) { seen.add(DRAMA[d].t); try { localStorage.setItem('xt-seen', JSON.stringify([...seen])); } catch (e) {} }
  $('d-seen').textContent = seen.size ? `已看 ${seen.size} 出` : '';
  if (dr.on) dr.t = setTimeout(dNext, HOLD);
}
function dPlay(on) { dr.on = on; dBtn.textContent = on ? '暂停' : '播放'; dShow(dr.d, dr.i); }
function dNext() { if (dr.i < 3) dShow(dr.d, dr.i + 1); else dShow(draw1(), 0); }
dBtn.onclick = () => dPlay(!dr.on);
$('d-rand').onclick = () => { dr.d = draw1(); dr.i = 0; dList(); dPlay(true); chime([659, 880, 988], .09, .4); };
$('d-list').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  dr.d = +b.dataset.i; dr.i = 0; dr.deck = dr.deck.filter(x => x !== dr.d); dPlay(true); chime([659, 880], .09, .4);
};
$('d-next').onclick = dNext;
$('d-prev').onclick = () => dShow(dr.d, Math.max(0, dr.i - 1));
// 滑走了就先停，免得一直空演
new IntersectionObserver(es => { if (!es[0].isIntersecting && dr.on) dPlay(false); }).observe($('drama'));
$('d-segs').innerHTML = '<i><b></b></i>'.repeat(4);
dr.d = Math.floor(Math.random() * N); dList(); dShow(dr.d, 0);
