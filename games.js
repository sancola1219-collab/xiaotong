// 画出来的小东西，影子游戏和数灯笼共用
const S = 'stroke="#4a1512" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const ART = {
  lantern: `<path d="M50 4v14M42 80v14M50 80v18M58 80v14" ${S} fill="none"/><ellipse cx="50" cy="49" rx="38" ry="28" fill="#e23d28" ${S}/><path d="M50 21v56M33 24q-14 25 0 50M67 24q14 25 0 50" stroke="#f7b84b" stroke-width="2.5" fill="none"/><rect x="34" y="16" width="32" height="8" rx="3" fill="#f7b84b" ${S}/><rect x="34" y="74" width="32" height="8" rx="3" fill="#f7b84b" ${S}/>`,
  rabbit: `<ellipse cx="38" cy="24" rx="8" ry="21" fill="#fff" ${S}/><ellipse cx="62" cy="24" rx="8" ry="21" fill="#fff" ${S}/><ellipse cx="50" cy="78" rx="27" ry="18" fill="#fff" ${S}/><circle cx="50" cy="54" r="24" fill="#fff" ${S}/><circle cx="41" cy="52" r="3" fill="#4a1512"/><circle cx="59" cy="52" r="3" fill="#4a1512"/><path d="M46 61q4 4 8 0" ${S} fill="none"/><circle cx="34" cy="60" r="4" fill="#f5a3a0"/><circle cx="66" cy="60" r="4" fill="#f5a3a0"/>`,
  fish: `<path d="M66 50L94 26q-6 24 0 48z" fill="#f7b84b" ${S}/><path d="M36 30q14-18 26-8l-4 14zM38 70q8 16 20 12l-2-14z" fill="#f7b84b" ${S}/><ellipse cx="42" cy="50" rx="35" ry="22" fill="#f0562f" ${S}/><circle cx="23" cy="45" r="4" fill="#4a1512"/><path d="M36 36q8 14 0 28M50 38q7 12 0 24" stroke="#f7b84b" stroke-width="3" fill="none"/>`,
  fan: `<path d="M50 62v30" stroke="#4a1512" stroke-width="8" stroke-linecap="round"/><circle cx="50" cy="38" r="32" fill="#fff3d6" ${S}/><path d="M28 52q18-4 34-26" ${S} fill="none"/><g fill="#e8657a"><circle cx="46" cy="41" r="5"/><circle cx="58" cy="30" r="5"/><circle cx="38" cy="50" r="4"/></g>`,
  umbrella: `<path d="M50 14v72q0 10-11 8" stroke="#4a1512" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M50 12Q88 22 95 54L50 46L5 54Q12 22 50 12z" fill="#d8452f" ${S}/><path d="M50 12L34 49M50 12L66 49" stroke="#f7b84b" stroke-width="2.5"/><path d="M50 12V5" ${S}/>`,
  gourd: `<path d="M50 18q-2-11 11-13" ${S} fill="none"/><path d="M50 16c19 0 23 20 11 31c27 8 27 47-11 47s-38-39-11-47c-12-11-8-31 11-31z" fill="#e9a23b" ${S}/><path d="M38 46q12 7 24 0" stroke="#e23d28" stroke-width="6" stroke-linecap="round" fill="none"/>`,
  peach: `<path d="M50 82q-20 6-42-2q12-18 36-8zM50 82q20 6 42-2q-12-18-36-8z" fill="#7fa650" ${S}/><path d="M50 10c10 12 38 18 38 42c0 22-20 34-38 34s-38-12-38-34c0-24 28-30 38-42z" fill="#f79a8b" ${S}/><path d="M50 12q-14 26 0 56" ${S} fill="none"/>`,
  kite: `<path d="M44 58L28 94l16-12zM56 58l16 36l-16-12z" fill="#3f7f8c" ${S}/><path d="M50 34Q22 8 3 32q22 2 40 24l7 8l7-8q18-22 40-24Q78 8 50 34z" fill="#3f9aa8" ${S}/><ellipse cx="50" cy="42" rx="11" ry="22" fill="#fff3d6" ${S}/><circle cx="46" cy="32" r="2.6" fill="#4a1512"/><circle cx="54" cy="32" r="2.6" fill="#4a1512"/><path d="M47 38l3 4l3-4z" fill="#f0562f"/>`,
};
const NAME = { rabbit: '小兔子', fish: '小鲤鱼', lantern: '红灯笼', fan: '圆团扇', umbrella: '油纸伞', gourd: '大葫芦', peach: '甜桃子', kite: '燕子风筝' };
const art = k => `<svg viewBox="0 0 100 100" aria-hidden="true">${ART[k]}</svg>`;

// ---------- 打小人：领导大人（卡通，不是任何真人） ----------
const TOOL = {
  shoe: { hit: 4, f: 260, art: `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M6 60q0-18 18-16q14 10 30 8q26-2 38 10q6 10-4 14H14q-8-2-8-16z" fill="#e0526a" ${S}/><path d="M10 77h80" stroke="#fff3d6" stroke-width="6" stroke-linecap="round"/><circle cx="74" cy="61" r="6" fill="#f7b84b"/></svg>` },
  fan: { hit: 2, f: 420, art: art('fan') },
  pillow: { hit: 8, f: 150, art: `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M10 26q40-10 80 0q8 24 0 48q-40 10-80 0q-8-24 0-48z" fill="#8fb6c9" ${S}/><path d="M22 34q28-6 56 0M22 66q28 6 56 0" stroke="#fff3d6" stroke-width="4" fill="none"/></svg>` },
};
const BOSS = ['这个需求很简单', '周末来加个班', '年轻人不要计较', '你再想想办法', '我只看结果', '开个短会，两小时', '今晚发我', '别人怎么都可以', '单位就是你的家'];
const OUCH = ['哎哟！', '有话好说！', '别打脸！', '给你调休！', '会不开了！', '我自己加班！', '奖金照发！'];
const FACE = [
  '<path d="M78 84l20 7M142 84l-20 7" stroke-width="6"/><circle cx="90" cy="100" r="5" fill="#4a1512"/><circle cx="130" cy="100" r="5" fill="#4a1512"/><path d="M96 134q14-8 28 0"/>',
  '<path d="M80 92l18-5M140 92l-18-5" stroke-width="6"/><circle cx="90" cy="102" r="6" fill="#4a1512"/><circle cx="130" cy="102" r="6" fill="#4a1512"/><ellipse cx="110" cy="136" rx="9" ry="6" fill="#4a1512"/>',
  '<path d="M80 94l16-5M140 94l-16-5" stroke-width="5"/><path d="M82 106q8-7 16 0M122 106q8-7 16 0"/><ellipse cx="110" cy="138" rx="13" ry="9" fill="#4a1512"/>',
  '<path d="M82 92l14 14m0-14l-14 14M124 92l14 14m0-14l-14 14"/><path d="M92 138q6-7 12 0t12 0t12 0"/>',
];
const K = 'stroke="#4a1512" stroke-width="4" stroke-linejoin="round"';
const boss = { hp: 100, tool: 'shoe', side: 1, last: 0, combo: 0, lock: 0 };
const doll = $('boss-doll'), court = $('court');
$('tools').querySelectorAll('button').forEach(b => { b.firstElementChild.innerHTML = TOOL[b.dataset.t].art; });
doll.innerHTML = `<svg viewBox="0 0 220 250" aria-hidden="true"><path d="M30 250q0-82 80-84q80 2 80 84z" fill="#2f5f7a" ${K}/><path d="M82 168l28 30l28-30" fill="#fff3d6" ${K}/><rect x="82" y="204" width="56" height="40" rx="4" fill="#f0c070" ${K}/><text x="110" y="233" text-anchor="middle" font-size="24" fill="#a3261c" font-family="ZCOOL XiaoWei, serif">领导</text>
  <circle cx="110" cy="50" r="13" fill="#4a1512"/><ellipse cx="110" cy="108" rx="52" ry="54" fill="#f6cfa4" ${K}/><g id="bface" stroke="#4a1512" stroke-width="4" stroke-linecap="round" fill="none"></g>
  <path d="M106 120q-16-4-26 8M114 120q16-4 26 8M110 154v16" stroke="#4a1512" stroke-width="5" stroke-linecap="round" fill="none"/><g id="bump"></g>
  <g class="hat" id="hat"><path d="M56 72H8q-9-9 0-18h48zM164 72h48q9-9 0-18h-48z" fill="#3a2420" ${K}/><path d="M58 82V52q0-12 16-12q4-28 36-28t36 28q16 0 16 12v30q-52-16-104 0z" fill="#3a2420" ${K}/><circle cx="110" cy="56" r="8" fill="#f0c070"/></g></svg>`;
function bossDraw() {
  const st = boss.hp <= 0 ? 3 : boss.hp <= 50 ? 2 : boss.hp <= 80 ? 1 : 0;
  $('boss-hp').textContent = boss.hp; $('boss-bar').style.width = boss.hp + '%';
  $('bface').innerHTML = FACE[st]; $('hat').classList.toggle('off', st >= 2);
  $('bump').innerHTML = st >= 2 ? `<circle cx="136" cy="62" r="13" fill="#f28b82" ${K}/>` : '';
}
function bossReset() {
  Object.assign(boss, { hp: 100, combo: 0, last: 0 });
  $('edict').hidden = true; bossDraw(); $('boss-say').textContent = pick(BOSS); $('boss-msg').textContent = '他又开口了，动手吧。';
}
function bossHit(x, y) {
  const now = Date.now();
  if (boss.hp <= 0 || now < boss.lock) return;
  const t = TOOL[boss.tool];
  boss.lock = now + (boss.tool === 'pillow' ? 380 : 50);
  boss.combo = now - boss.last < 700 ? boss.combo + 1 : 1; boss.last = now;
  const extra = boss.combo % 5 === 0 ? 3 : 0;
  boss.hp = Math.max(0, boss.hp - t.hit - extra); bossDraw(); thud(t.f);
  const f = document.createElement('div');
  f.className = 'fly'; f.innerHTML = t.art; f.style.left = x + 'px'; f.style.top = y + 'px'; court.appendChild(f); setTimeout(() => f.remove(), 360);
  boss.side = -boss.side; doll.className = 'boss-doll'; void doll.offsetWidth;
  doll.classList.add(boss.tool === 'pillow' ? 'big' : boss.side > 0 ? 'h1' : 'h2');
  $('boss-msg').textContent = extra ? `连击 ${boss.combo} 下，多扣 3！` : `官威减 ${t.hit}`;
  if (boss.hp <= 0) {
    $('boss-say').textContent = '我错了，你快去休息吧。'; $('edict').hidden = false; $('boss-msg').textContent = '领导大人服了，准假三天。';
    chime([587, 740, 880, 1175], .15, .7);
  } else if (Math.random() < .35) $('boss-say').textContent = pick(boss.hp > 80 ? BOSS : OUCH);
}
court.addEventListener('pointerdown', e => { const r = court.getBoundingClientRect(); bossHit(e.clientX - r.left, e.clientY - r.top); });
court.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); bossHit(court.clientWidth / 2, 200); } });
$('tools').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  boss.tool = b.dataset.t; $('tools').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); chime([660], .08, .2);
};
$('boss-reset').onclick = bossReset;
bossReset();

// ---------- 点灯笼，数一数 ----------
const CN = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九'], SCALE = [0, 587, 659, 740, 880, 988, 1175, 1319, 1480, 1760];
const cnt = { n: 0, lit: 0, done: false };
$('yard').innerHTML = `<div class="lamp lit">${art('lantern')}</div>`.repeat(3);
$('count-go').onclick = () => {
  let n; do { n = 2 + Math.floor(Math.random() * 8); } while (n === cnt.n);
  Object.assign(cnt, { n, lit: 0, done: false });
  $('yard').innerHTML = `<button class="lamp" type="button" aria-label="没点亮的灯笼">${art('lantern')}<b></b></button>`.repeat(n);
  $('nums').innerHTML = ''; $('count-msg').textContent = '点一点，数一数，把灯笼都点亮。'; $('count-go').textContent = '换一组灯笼'; say('count');
};
$('yard').onclick = e => {
  const l = e.target.closest('button.lamp'); if (!l || l.classList.contains('lit')) return;
  cnt.lit++; l.classList.add('lit'); l.querySelector('b').textContent = cnt.lit; l.setAttribute('aria-label', `第${CN[cnt.lit]}盏，亮了`);
  chime([SCALE[cnt.lit]], .12, .6);
  if (cnt.lit < cnt.n) { say('n' + cnt.lit); $('count-msg').textContent = CN[cnt.lit] + '！'; return; }
  say('n' + cnt.lit, 'howmany'); $('count-msg').textContent = '一共有几盏灯笼呀？';
  const near = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== cnt.n && Math.abs(x - cnt.n) <= 2)).slice(0, 2);
  $('nums').innerHTML = [cnt.n, ...near].sort((a, b) => a - b).map(x => `<button type="button" data-n="${x}">${x}</button>`).join('');
};
$('nums').onclick = e => {
  const b = e.target.closest('button'); if (!b || cnt.done) return;
  if (+b.dataset.n === cnt.n) { cnt.done = true; b.classList.add('ok'); $('count-msg').textContent = `答对啦，一共 ${cnt.n} 盏！`; chime([784, 988, 1175], .14, .5); say('right'); }
  else { b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); $('count-msg').textContent = '没关系，再数一数。'; say('again'); }
};

// ---------- 影子找朋友 ----------
const sh = { list: [], i: 0, lock: true, t: 0 }, screenEl = $('screen');
screenEl.innerHTML = `<div class="idle">${art('rabbit')}${art('kite')}</div>`;
function shNext() {
  const k = sh.list[sh.i]; sh.lock = false;
  screenEl.classList.remove('show'); screenEl.innerHTML = art(k); screenEl.dataset.k = k;
  const others = shuffle(Object.keys(ART).filter(x => x !== k)).slice(0, 2);
  $('picks').innerHTML = shuffle([k, ...others]).map(x => `<button type="button" data-k="${x}" aria-label="${NAME[x]}">${art(x)}</button>`).join('');
  $('shadow-msg').textContent = `第 ${sh.i + 1} 个，共 ${sh.list.length} 个。这是谁的影子？`; say('who');
}
$('shadow-go').onclick = () => { clearTimeout(sh.t); sh.list = shuffle(Object.keys(ART)).slice(0, 6); sh.i = 0; $('shadow-go').textContent = '重新开始'; shNext(); };
$('picks').onclick = e => {
  const b = e.target.closest('button'); if (!b || sh.lock) return;
  const k = sh.list[sh.i];
  if (b.dataset.k !== k) { b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); $('shadow-msg').textContent = '不是它哦，再找一找。'; say('retry'); return; }
  sh.lock = true; b.classList.add('ok'); screenEl.classList.add('show'); $('shadow-msg').textContent = `找到啦，是${NAME[k]}！`; chime([784, 1175], .13, .5); sh.i++;
  if (sh.i < sh.list.length) { say(k); sh.t = setTimeout(shNext, 2200); return; }
  say(k, 'done');
  sh.t = setTimeout(() => { $('picks').innerHTML = ''; $('shadow-msg').textContent = '全部找到啦，你真厉害！'; $('shadow-go').textContent = '再玩一次'; chime([587, 740, 880, 1175], .14, .6); }, 1800);
};
