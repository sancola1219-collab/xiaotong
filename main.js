const $ = id => document.getElementById(id);
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .1 });
document.querySelectorAll('.reveal').forEach(e => io.observe(e));

// 小音效（直接合成）
let ac;
const ctx = () => ac || (ac = new (window.AudioContext || window.webkitAudioContext)());
function chime(fs, vol = .13, len = .5, gap = .1) {
  try {
    const a = ctx();
    fs.forEach((f, i) => {
      const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + i * gap;
      o.type = 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + len);
      o.connect(g).connect(a.destination); o.start(t); o.stop(t + len + .05);
    });
  } catch (e) {}
}
function thud(f) {
  try {
    const a = ctx(), t = a.currentTime, o = a.createOscillator(), g = a.createGain();
    o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(50, t + .15);
    g.gain.setValueAtTime(.35, t); g.gain.exponentialRampToValueAtTime(.001, t + .18);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + .2);
  } catch (e) {}
  if (navigator.vibrate) navigator.vibrate(15);
}

// 背景音乐：第一次点画面就开始，右下角可以关
const bgm = $('bgm'), mbtn = $('music'), VOL = .5;
let touched = false;
function setMusic(on) {
  mbtn.classList.toggle('on', on); mbtn.setAttribute('aria-pressed', on);
  if (on) { bgm.volume = VOL; bgm.play().catch(() => { mbtn.classList.remove('on'); mbtn.setAttribute('aria-pressed', false); }); }
  else bgm.pause();
}
mbtn.onclick = () => { touched = true; setMusic(bgm.paused); };
const first = e => { if (touched || (e.target.closest && e.target.closest('#music'))) return; touched = true; setMusic(true); };
addEventListener('click', first); addEventListener('keydown', first);

// 游戏语音：说话时音乐小声一点
const voice = new Audio();
let queue = [];
function nextSay() {
  const k = queue.shift();
  if (!k) { bgm.volume = VOL; return; }
  bgm.volume = .18;
  voice.src = (window.SAY && window.SAY[k]) || `audio/say/${k}.mp3`;
  voice.play().catch(() => { if (voice.paused) bgm.volume = VOL; });
}
voice.onended = nextSay;
function say(...ks) { queue = ks; nextSay(); }

// 星图：按巨蟹座主要恒星的赤经（小时）、赤纬（度）换算位置
const SC = { i: [8.778, 28.76], g: [8.721, 21.47], d: [8.745, 18.15], a: [8.975, 11.86], b: [8.275, 9.19], t: [8.527, 18.09], n: [8.545, 20.44], m: [8.67, 19.67] };
const xy = k => [205 + (8.62 - SC[k][0]) * 14.25 * 23, 40 + (28.76 - SC[k][1]) * 22];
const XIU = {
  gui: { s: 't', name: '鬼宿', where: '朱雀的眼睛', txt: '四颗星围成一个小方框，古人说它是天的眼睛。我也有一双这样的眼睛，哪个小朋友不开心，一眼就看得出来。', dx: 32, dy: 8, at: 'start' },
  tuan: { s: 'm', name: '星团', where: '方框中间那一团光', txt: '看着像一小团柳絮，其实是好多好多星星挤在一起，现在叫蜂巢星团。像极了下课铃响的那一刻。', dx: -50, dy: 2, at: 'end' },
  qian: { s: 'a', name: '蟹钳', where: '巨蟹的钳子', txt: '外面有壳，里面很软。我平常很温柔，可谁要欺负我的小朋友，钳子就举起来了。', dx: -8, dy: 48, at: 'middle' },
};
const path = ks => 'M' + ks.map(k => xy(k).map(v => v.toFixed(1)).join(' ')).join('L');
const sky = $('stars');
const puff = Array.from({ length: 16 }, (_, i) => { const [x, y] = xy('m'), r = 3 + (i * 7 % 10), t = i * 2.4; return `<circle cx="${x + r * Math.cos(t)}" cy="${y + r * Math.sin(t)}" r="${1 + i % 3 * .5}" fill="#fff0d8"/>`; }).join('');
sky.innerHTML = `<path class="line" d="${path(['i', 'g', 'd', 'a'])}"/><path class="line" d="${path(['d', 'b'])}"/><path class="line box" d="${path(['t', 'n', 'g', 'd', 't'])}"/>`
  + Object.keys(SC).filter(k => k !== 'm').map(k => `<circle class="dot" cx="${xy(k)[0]}" cy="${xy(k)[1]}" r="${k === 'b' ? 5.5 : 4}"/>`).join('')
  + Object.entries(XIU).map(([id, c]) => {
    const [x, y] = xy(c.s);
    return `<g class="hot" data-x="${id}" tabindex="0" role="button" aria-label="${c.name}"><circle class="halo" cx="${x}" cy="${y}" r="${id === 'qian' ? 24 : 20}"/>${id === 'tuan' ? puff : `<circle cx="${x}" cy="${y}" r="6.5" fill="#f0c070"/>`}<text x="${x + c.dx}" y="${y + c.dy}" text-anchor="${c.at}">${c.name}</text></g>`;
  }).join('');
function star(id, quiet) {
  const c = XIU[id];
  sky.querySelectorAll('.hot').forEach(g => g.classList.toggle('on', g.dataset.x === id));
  $('star-note').innerHTML = `<b>${c.name}</b><p class="where">${c.where}</p><p>${c.txt}</p>`;
  if (!quiet) chime([{ gui: 587, tuan: 740, qian: 880 }[id]]);
}
sky.onclick = e => { const g = e.target.closest('.hot'); if (g) star(g.dataset.x); };
sky.onkeydown = e => { const g = e.target.closest('.hot'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); star(g.dataset.x); } };
star('gui', true);
