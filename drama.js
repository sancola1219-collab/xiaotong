// ===== 一日四时：点「解」看白话 =====
document.querySelectorAll('.jie').forEach(b => {
  b.onclick = () => { const on = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', on); b.parentNode.classList.toggle('open', on); chime([on ? 740 : 587], .08, .3); };
});

// ===== 灯下观剧：三出竖屏小漫剧，画面和故事都是自己画、自己写的 =====
const W = 270, HH = 480;
const rnd = i => { const v = Math.sin((i + 1) * 127.1) * 43758.5453; return v - Math.floor(v); };
const bg = (a, b) => `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect x="-20" y="-20" width="310" height="620" fill="url(#g)"/>`;
const at = (x, y, s, body, cls = '') => `<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls}">${body}</g></g>`;
const moon = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r * 1.7}" fill="#fff0d8" opacity=".12"/><circle cx="${x}" cy="${y}" r="${r}" fill="#ffe9bd"/>`;
const hill = (y, c, d = 0) => `<path d="M-20 ${y + 40}Q${40 + d} ${y - 30} ${110 + d} ${y + 16}T290 ${y - 6}V580H-20z" fill="${c}"/>`;
const dots = (n, cls, c, r) => `<g class="${cls}">` + Array.from({ length: n }, (_, i) => `<circle cx="${rnd(i) * 290 - 10}" cy="${rnd(i + 50) * 480 + 44}" r="${r + i % 3 * .7}" fill="${c}"/><circle cx="${rnd(i) * 290 - 10}" cy="${rnd(i + 50) * 480 - 436}" r="${r + i % 3 * .7}" fill="${c}"/>`).join('') + '</g>';
const stars = n => Array.from({ length: n }, (_, i) => `<circle class="tw" style="animation-delay:${i % 7 * .4}s" cx="${rnd(i + 9) * 270}" cy="${rnd(i + 70) * 260 + 48}" r="${1 + i % 3 * .6}" fill="#fff0d8"/>`).join('');
const house = (x, y, s, lit = '#ffc766') => at(x, y, s, `<rect x="-70" y="-74" width="140" height="74" fill="#5a2a20"/><rect x="-46" y="-58" width="38" height="36" fill="${lit}"/><path d="M-27-58v36M-46-40h38" stroke="#3a1a16" stroke-width="3"/><rect x="14" y="-58" width="34" height="58" fill="#3a1a16"/><path d="M-100-66q34-8 44-44h112q10 36 44 44z" fill="#2c1a22"/><path d="M-56-110h112" stroke="#f0c070" stroke-width="4"/>`);
const lamp = (x, y, s = 1) => at(x, y, s, `<circle r="34" fill="#ffb74d" opacity=".22"/><ellipse rx="12" ry="10" fill="#f0562f"/><path d="M-6-11H6M-6 11H6" stroke="#f0c070" stroke-width="3"/><path d="M0-12v-12M0 12v12" stroke="#f0c070" stroke-width="2"/>`, 'sway');
const person = (robe, dark, girl) => `${girl ? '<path d="M-17-134Q-30-100-27-58Q0-48 27-58Q30-100 17-134z" fill="#241419"/>' : ''}<path d="M-13-112Q-30-60-42 0H42Q30-60 13-112z" fill="${robe}"/><path d="M-12-108Q-44-84-48-42L-26-38Q-20-70-6-84zM12-108Q44-84 48-42L26-38Q20-70 6-84z" fill="${robe}" stroke="${dark}" stroke-width="2"/><path d="M-9-112L2-86L11-112z" fill="#fff0d8"/><rect x="-19" y="-82" width="38" height="9" fill="#f0c070"/>
  <circle cy="-128" r="15" fill="#f9d9bb"/><path d="M-16-126Q-18-148 0-148T16-126Q8-138 0-139T-16-126z" fill="#241419"/><circle cy="-150" r="${girl ? 7 : 6}" fill="#241419"/><path d="M-8-127q3 3 6 0M2-127q3 3 6 0" stroke="#4a1512" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M-3-119q3 2 6 0" stroke="#c0392b" stroke-width="2" fill="none" stroke-linecap="round"/>${girl ? '<path d="M7-151l13-5M18-156v9" stroke="#f0c070" stroke-width="2.5" stroke-linecap="round"/>' : '<path d="M-9-150h18" stroke="#f0c070" stroke-width="2.5"/>'}`;
const girl = (x, y, s, cls) => at(x, y, s, person('#c9301f', '#8f1d14', true), cls);
const man = (x, y, s) => at(x, y, s, person('#3f6f88', '#274a5c', false));
const umb = (x, y, s, r = 0) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(${r})"><path d="M0-60V62" stroke="#4a1512" stroke-width="4" stroke-linecap="round"/><path d="M0-66Q60-54 72-6L0-18L-72-6Q-60-54 0-66z" fill="#e23d28" stroke="#4a1512" stroke-width="3" stroke-linejoin="round"/><path d="M0-66L-26-14M0-66L26-14" stroke="#f0c070" stroke-width="2"/></g>`;
const fox = (x, y, s, robe) => at(x, y, s, `<path class="tail" d="M16-14Q62-10 58-58Q44-44 34-46Q32-24 12-22z" fill="#f08a3c" stroke="#4a1512" stroke-width="2.5"/><path d="M50-50q8-4 8-8q-8 4-14 10z" fill="#fff0d8"/><path d="M-20 0Q-22-44 0-48T22 0z" fill="${robe || '#f08a3c'}" stroke="#4a1512" stroke-width="2.5"/><path d="M-26-84L-20-58M-28-88L-8-76H8L28-88L24-58Q12-40 0-38T-24-58z" fill="#f08a3c" stroke="#4a1512" stroke-width="2.5" stroke-linejoin="round"/><path d="M-20-58Q-8-60 0-46Q8-60 20-58Q10-40 0-38T-20-58z" fill="#fff0d8"/><path d="M-13-64q3 3 6 0M7-64q3 3 6 0" stroke="#4a1512" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cy="-47" r="3" fill="#4a1512"/>`);
const boat = (x, y, s, body) => at(x, y, s, `${body || ''}<path d="M-92-18Q-60 2-40 4H44Q70 2 96-20Q78 26 50 28H-46Q-76 26-92-18z" fill="#6b3524" stroke="#2c1a22" stroke-width="3"/>`, 'bob');
const river = (y, c) => `<rect x="-20" y="${y}" width="310" height="300" fill="${c}"/>` + [0, 1, 2, 3, 4, 5].map(i => `<path class="wave" style="animation-delay:${-i * .7}s" d="M${i * 47 - 10} ${y + 24 + i * 22}h${46 + i * 6}" stroke="#fff0d8" stroke-width="2" opacity=".3" stroke-linecap="round"/>`).join('');
const star5 = (x, y, r) => `<g class="tw"><circle cx="${x}" cy="${y}" r="${r * 2}" fill="#ffd98a" opacity=".25"/><path transform="translate(${x} ${y}) scale(${r / 10})" d="M0-11L3-3.5L11-3L5 2L7 10L0 5.500L-7 10L-5 2L-11-3L-3-3.500z" fill="#ffd98a"/></g>`;
const desk = (x, y, s) => at(x, y, s, '<path d="M-50-34H50V-26H-50zM-42-26h7V0h-7zM35-26h7V0h-7z" fill="#8a4a2c" stroke="#3a1a16" stroke-width="2"/>');
const peach = (x, y, s, r) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(${r})"><path d="M0 40Q6 0 0-44M2 6L22-14M1 20L-20 4" stroke="#4a2a1c" stroke-width="4" fill="none" stroke-linecap="round"/>${[[0, -44], [22, -14], [-20, 4], [3, -18], [-4, -30]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="8" fill="#f7a8b0"/><circle cx="${a}" cy="${b}" r="2.600" fill="#c9301f"/>`).join('')}</g>`;
const bridge = `<path d="M-20 372Q135 290 290 372V420H230Q135 330 40 420H-20z" fill="#8c7f86"/><path d="M-20 356Q135 274 290 356" stroke="#6b5f68" stroke-width="7" fill="none"/>`;

const DRAMA = [
  { t: '雪夜借伞', f: [
    ['雪满长街静', '红衣一伞归', () => bg('#232b4a', '#6c7391') + house(60, 330, .9) + house(236, 320, .8) + '<path d="M-20 330H290V580H-20z" fill="#dfe3ee"/>' + umb(176, 296, 1.25, 8) + girl(140, 432, 1) + dots(34, 'fall', '#fff', 1.8)],
    ['桥头逢远客', '衣薄雪霏霏', () => bg('#1d2542', '#59618a') + moon(206, 128, 22) + hill(300, '#39426a') + river(380, '#2b3560') + bridge + man(206, 340, .8) + umb(98, 238, 1, 8) + girl(70, 352, .8) + dots(34, 'fall', '#fff', 1.8)],
    ['伞付君行去', '姓名未及知', () => bg('#2b2547', '#7c6a8c') + hill(316, '#4a4066', 40) + '<path d="M-20 350H290V580H-20z" fill="#e6e3ee"/>' + umb(232, 296, .7, 8) + man(212, 372, .55) + girl(84, 452, 1.15) + dots(26, 'fall', '#fff', 1.6)],
    ['春来伞还在', '夹得一桃枝', () => bg('#f9d9a8', '#f3a98f') + '<circle cx="212" cy="130" r="30" fill="#fff0d8"/>' + hill(330, '#b7ba7a') + hill(384, '#8ea05c', 50) + umb(120, 300, 1.35, 64) + peach(176, 214, 1.5, 24) + dots(20, 'fall slow', '#f7a8b0', 2.6)],
  ] },
  { t: '小狐入塾', f: [
    ['月下来狐客', '窗前学念书', () => bg('#1c2a3d', '#3d5a5c') + moon(64, 134, 26) + stars(16) + house(160, 378, 1.45) + '<path d="M-20 376H290V580H-20z" fill="#2c463e"/>' + fox(76, 432, 1)],
    ['尾巴藏不住', '先生笑问渠', () => bg('#f3c98b', '#d98d55') + '<path d="M-20 380H290V580H-20z" fill="#9a5230"/><rect x="24" y="116" width="104" height="130" fill="#fff0d8" stroke="#8a4a2c" stroke-width="7"/><path d="M76 116v130M24 181h104" stroke="#8a4a2c" stroke-width="4"/>' + girl(204, 424, 1.2) + fox(88, 432, 1.1, '#6f8f5a') + desk(88, 440, 1.1)],
    ['明朝添一座', '案上一条鱼', () => bg('#fbe0ae', '#eaa765') + '<path d="M-20 372H290V580H-20z" fill="#a85d35"/>' + lamp(56, 134, 1.2) + lamp(214, 134, 1.2) + fox(135, 400, 1.5, '#c9301f') + desk(135, 430, 1.9) + at(135, 352, .9, '<ellipse rx="34" ry="9" fill="#fff0d8" stroke="#8a4a2c" stroke-width="2"/><path d="M-22-4Q-2-18 16-5L27-13V6L16-2Q-2 8-22-4z" fill="#f0562f" stroke="#4a1512" stroke-width="2"/>')],
    ['夜归谁送汝', '灯火过村墟', () => bg('#17203a', '#3b4a63') + moon(206, 124, 20) + stars(20) + hill(290, '#27334f') + house(226, 318, .5) + house(150, 306, .36) + hill(356, '#1f3a3a', 30) + girl(112, 440, 1.05) + lamp(164, 384, 1) + fox(206, 444, .72)],
  ] },
  { t: '星河摆渡', f: [
    ['夜半天河阔', '孤舟载月行', () => bg('#1a1438', '#4b2f63') + stars(44) + river(320, '#2c2256') + moon(172, 300, 30) + boat(130, 356, .95, girl(-30, 2, .75))],
    ['摇船红袖女', '专寻失路星', () => bg('#22183f', '#63365f') + stars(26) + river(372, '#33265c') + star5(206, 320, 13) + star5(52, 344, 9) + star5(236, 400, 8) + boat(124, 410, 1.15, girl(0, 2, 1) + '<path d="M34-66L92 40" stroke="#d9a066" stroke-width="5" stroke-linecap="round"/>')],
    ['一一还朱雀', '双眸次第明', () => bg('#2a1238', '#8f2c34') + stars(22) + at(135, 232, 1.05, '<path d="M-6 20Q-70-60-118-34Q-84-20-96 8Q-60 10-56 40Q-30 34-8 52zM6 20Q70-60 118-34Q84-20 96 8Q60 10 56 40Q30 34 8 52z" fill="#e2542f" class="flap"/><path d="M0-34Q24-22 16 22Q10 60 34 112Q10 92 0 116Q-10 92-34 112Q-10 60-16 22Q-24-22 0-34z" fill="#f0843c"/><circle cy="-40" r="20" fill="#e2542f"/><path d="M-5-30L0-18L5-30z" fill="#f0c070"/><path d="M-6-60Q-10-76 0-84Q10-76 6-60z" fill="#f0c070"/>') + star5(126.5, 189, 4.5) + star5(143.5, 189, 4.5) + river(420, '#33265c') + boat(70, 440, .5, girl(0, 2, 1))],
    ['人间窗未掩', '听得橹三声', () => bg('#141a38', '#3a3a66') + stars(36) + boat(190, 168, .5, girl(0, 2, 1)) + hill(330, '#20264a') + '<path d="M-20 392H290V580H-20z" fill="#1a2238"/>' + house(112, 420, 1.35) + lamp(222, 372, .9)],
  ] },
];

const dr = { d: 0, i: 0, on: false, t: 0, seen: false };
const dStage = $('d-stage'), dBtn = $('d-play'), HOLD = 5200;
$('d-list').innerHTML = DRAMA.map((d, i) => `<button type="button" data-i="${i}"><b>${d.t}</b><span>${d.f[0][0]}，${d.f[0][1]}</span></button>`).join('');
$('d-segs').innerHTML = '<i><b></b></i>'.repeat(4);
function dShow(d, i) {
  Object.assign(dr, { d, i }); clearTimeout(dr.t);
  const [a, b, draw] = DRAMA[d].f[i];
  dStage.innerHTML = `<svg viewBox="0 44 ${W} ${HH}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${DRAMA[d].t}，第${'一二三四'[i]}幕">${draw()}</svg>`;
  $('d-cap').innerHTML = `<span>${a}</span><span>${b}</span>`;
  $('d-name').textContent = `${DRAMA[d].t}　第${'一二三四'[i]}幕`;
  [...$('d-list').children].forEach((x, k) => x.setAttribute('aria-pressed', k === d));
  [...$('d-segs').children].forEach((x, k) => { x.className = k < i ? 'past' : ''; if (k === i) { void x.offsetWidth; x.className = dr.on ? 'now' : 'here'; } });
  if (dr.on) dr.t = setTimeout(dNext, HOLD);
}
function dPlay(on) { dr.on = on; dBtn.textContent = on ? '暂停' : '播放'; dShow(dr.d, dr.i); }
function dNext() {
  if (dr.i < 3) return dShow(dr.d, dr.i + 1);
  if (dr.on) { dr.on = false; dBtn.textContent = '重看'; dr.end = true; dShow(dr.d, 3); } else dShow(dr.d, 0);
}
dBtn.onclick = () => { if (dr.end) { dr.end = false; dr.i = 0; } dPlay(!dr.on); };
$('d-list').onclick = e => { const b = e.target.closest('button'); if (!b) return; dr.end = false; dr.d = +b.dataset.i; dr.i = 0; dPlay(true); chime([659, 880], .09, .4); };
$('d-next').onclick = () => { dr.end = false; dNext(); if (!dr.on && !dr.end) dBtn.textContent = '播放'; };
$('d-prev').onclick = () => { dr.end = false; if (!dr.on) dBtn.textContent = '播放'; dShow(dr.d, Math.max(0, dr.i - 1)); };
dShow(0, 0);
