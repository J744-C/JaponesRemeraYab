/* ===== Imágenes: carpeta "imagenes" junto a index.html ===== */
const DIR = 'imagenes/';
const FILES = {
  logo: 'LOGO_2_copia_1.png',
  shirts: ['REMERA_UNO.png', 'REMERA_DOS.png', 'REMERA_TRES.png', 'REMERA_CUATRO.png', 'REMERA_CINCO.png'],
  bgs: ['uno.png', 'dos.png', 'tres.png', 'cuatro.png', 'cinco.png', 'seis.png', 'ocho.png', 'nueve.png', 'diez.png', 'once.png', 'doce.png', 'trece.png', 'catorce.png']
};
const IMG = f => encodeURI(DIR + f);

const B = FILES.bgs.map(f => ({ s: IMG(f), w: 1920, h: 1080, px: 50, a: 1 }));
B.push({ s: IMG('2.jpg'), w: 1200, h: 675, px: 78, a: 0, z: 1.06 });
/* =========================================================== */

const bgEl = document.getElementById('bg');
const goEl = document.getElementById('go');
const cat = document.getElementById('cat');
const prod = document.getElementById('prod');
const dw = document.getElementById('dw');
const ppath = document.getElementById('ppath');
const ptitle = document.getElementById('ptitle');
const pprice = document.getElementById('pprice');
const pimg = document.getElementById('pimg');
const sizes = document.getElementById('sizes');
const heart = document.getElementById('heart');
const addb = document.getElementById('addb');
const pclose = document.getElementById('pclose');
const pback = document.getElementById('pback');

let cur;

function setBg() {
  let n;
  do {
    n = B[Math.floor(Math.random() * B.length)];
  } while (n === cur && B.length > 1);
  cur = n;
  bgEl.style.backgroundImage = 'url("' + cur.s + '")';
  bgEl.style.backgroundPosition = cur.px + '% 50%';
  bgEl.style.transform = cur.z ? 'scale(' + cur.z + ')' : '';
  bgEl.classList.toggle('art', !!cur.a);
  layoutGo();
}

function backHome() {
  cat.hidden = true;
  setBg();
}

function layoutGo() {
  const vw = innerWidth,
    vh = innerHeight,
    s = Math.max(vw / cur.w, vh / cur.h),
    rw = cur.w * s,
    rh = cur.h * s,
    ox = (vw - rw) * cur.px / 100,
    oy = (vh - rh) / 2;
  const bw = rw * 287 / 1920,
    bh = rh * 97 / 1080,
    bx = ox + rw * 1529 / 1920,
    by = oy + rh * 874 / 1080,
    e = 3,
    st = goEl.style;

  if (bx >= e && by >= e && bx + bw <= vw - e && by + bh <= vh - e) {
    st.left = bx - e + 'px';
    st.top = by - e + 'px';
    st.width = bw + 2 * e + 'px';
    st.height = bh + 2 * e + 'px';
    st.right = 'auto';
    st.bottom = 'auto';
    st.fontSize = bh * .62 + 'px';
  } else {
    st.left = 'auto';
    st.top = 'auto';
    st.right = '16px';
    st.bottom = 'calc(env(safe-area-inset-bottom,0px) + 16px)';
    st.width = '170px';
    st.height = '58px';
    st.fontSize = '26px';
  }
}

setBg();
layoutGo();
addEventListener('resize', layoutGo);

const S = FILES.shirts.map(IMG);
const N = ['赤い靴', '灰色の午後', '黒い影', 'きつねの夢', '夢の星'];
const D = [[.01, .10], [.73, .08], [.01, .54], [.73, .52], [.24, .03], [.47, .02], [.20, .56], [.52, .70], [.34, .72], [.80, .30]];
const M = [[.02, .07], [.46, .10], [.02, .21], [.46, .27], [.02, .57], [.46, .50], [.02, .71], [.46, .65], [.24, .80], [.24, .03]];
const P = D.map((d, i) => ({ t: N[i % 5] + (i >= 5 ? ' 02' : ''), s: S[i % 5], d, m: M[i] }));

let z = 10, drag = null, moved = false, downBar = false;

const clamp = w => {
  const mx = innerWidth - w.offsetWidth,
    my = innerHeight - w.offsetHeight;
  w.style.left = Math.max(0, Math.min(mx, w.offsetLeft)) + 'px';
  w.style.top = Math.max(52, Math.min(Math.max(52, my), w.offsetTop)) + 'px';
};

const front = w => { w.style.zIndex = ++z; };

function setup(w) {
  w.addEventListener('pointerdown', e => {
    if (e.target.closest('.xb')) return;
    front(w);
    moved = false;
    downBar = !!e.target.closest('.bar');
    drag = { w, sx: e.clientX, sy: e.clientY, ox: w.offsetLeft, oy: w.offsetTop };
    w.setPointerCapture(e.pointerId);
  });
  w.addEventListener('pointermove', e => {
    if (!drag || drag.w !== w) return;
    const dx = e.clientX - drag.sx,
      dy = e.clientY - drag.sy;
    if (Math.abs(dx) + Math.abs(dy) > 5) moved = true;
    if (!moved) return;
    w.style.left = drag.ox + dx + 'px';
    w.style.top = drag.oy + dy + 'px';
    clamp(w);
  });
  const up = () => { drag = null; };
  w.addEventListener('pointerup', up);
  w.addEventListener('pointercancel', up);
}

P.forEach(p => {
  const w = document.createElement('div');
  w.className = 'win';
  w.hidden = true;
  w.innerHTML = `<div class="bar"><span class="ttl">${p.t}</span><span class="ctl"><button class="xb hb" aria-label="Ayuda">?</button><button class="xb x" aria-label="Cerrar">X</button></span></div><div class="body"><img src="${p.s}" alt="${p.t}"></div>`;
  document.body.appendChild(w);
  p.w = w;
  setup(w);
  w.querySelector('.x').onclick = e => { e.stopPropagation(); w.hidden = true; sync(); };
  w.querySelector('.hb').onclick = e => e.stopPropagation();
  w.addEventListener('click', e => { if (moved || downBar) return; openProd(P.indexOf(p) % 5); });
  w.querySelector('img').onload = () => clamp(w);
});

function place(p) {
  const [fx, fy] = innerWidth < 700 ? p.m : p.d;
  p.w.style.left = fx * innerWidth + 'px';
  p.w.style.top = fy * innerHeight + 'px';
  clamp(p.w);
}

function sync() {
  document.getElementById('all').hidden = !P.some(p => !p.w.hidden);
}

function show(p, reopen) {
  if (reopen) {
    p.w.hidden = false;
    p.w.style.animation = 'none';
    void p.w.offsetWidth;
    p.w.style.animation = '';
    place(p);
  }
  front(p.w);
  sync();
}

function openAll(gap) {
  P.forEach((p, i) => setTimeout(() => show(p, p.w.hidden), i * gap));
}

const PN = [70, 70, 70, 70, 70],
  PRICE = PN.map(n => n + 'USD');
let psize = null, curI = 0, cart = [], favs = [], dmode = 'cart';

document.getElementById('dlogo').src = IMG(FILES.logo);

const dgrid = document.getElementById('dgrid');
[1, 3, 4, 2, 0].forEach((i, k) => {
  const d = document.createElement('div');
  d.className = 'it';
  d.style.setProperty('--k', k);
  d.innerHTML = '<img src="' + S[i] + '" alt="' + N[i] + '"><span>' + PRICE[i] + '</span>';
  d.onclick = () => openProd(i);
  dgrid.appendChild(d);
});

document.getElementById('go').onclick = () => { cat.hidden = false; cat.scrollTop = 0; };
document.getElementById('dlogo').onclick = () => { backHome(); };
document.getElementById('all').onclick = () => { P.forEach(p => p.w.hidden = true); sync(); };
addEventListener('resize', () => P.forEach(p => !p.w.hidden && clamp(p.w)));
setTimeout(() => openAll(160), 300);

function badges() {
  const nf = favs.length,
    nc = cart.reduce((a, c) => a + c.q, 0);
  document.querySelectorAll('[data-b=fav]').forEach(e => { e.textContent = nf; e.classList.toggle('on', nf > 0); });
  document.querySelectorAll('[data-b=cart]').forEach(e => { e.textContent = nc; e.classList.toggle('on', nc > 0); });
}

function syncHeart() {
  const on = favs.includes(curI);
  heart.classList.toggle('on', on);
  heart.innerHTML = on ? '&#9829;' : '&#9825;';
}

function openProd(i) {
  curI = i;
  psize = null;
  const n = N[i];
  ppath.innerHTML = 'Inicio &#9656; ドロップ 3 &#9656; <b>' + n + '</b>';
  ptitle.textContent = n;
  pprice.textContent = PRICE[i];
  pimg.src = S[i];
  pimg.alt = n;
  syncHeart();
  addb.textContent = 'Encargar';
  sizes.innerHTML = ['M', 'L', 'XL'].map(s => '<button>' + s + '</button>').join('');
  [...sizes.children].forEach(b => b.onclick = () => {
    [...sizes.children].forEach(x => x.classList.remove('on'));
    b.classList.add('on');
    psize = b.textContent;
    addb.textContent = 'Encargar';
  });
  prod.hidden = false;
  prod.scrollTop = 0;
}

heart.onclick = () => {
  const k = favs.indexOf(curI);
  k < 0 ? favs.push(curI) : favs.splice(k, 1);
  syncHeart();
  badges();
};

addb.onclick = () => {
  if (!psize) {
    sizes.classList.remove('nudge');
    void sizes.offsetWidth;
    sizes.classList.add('nudge');
    addb.textContent = 'ELEG\u00cd UN TALLE';
    return;
  }
  const it = cart.find(c => c.i === curI && c.s === psize);
  it ? it.q++ : cart.push({ i: curI, s: psize, q: 1 });
  badges();
  addb.textContent = 'ENCARGADO \u2713 ' + psize;
};

pclose.onclick = pback.onclick = () => { prod.hidden = true; };

let authMode = 'login', authMsg = '', authEmail = '';

function esc(s) {
  return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

function setMsg(m) {
  authMsg = m;
  const el = document.getElementById('am');
  if (el) el.textContent = m;
}

function favRows() {
  return favs.length
    ? favs.map(i => '<div class="row"><img src="' + S[i] + '" data-v="' + i + '" alt=""><div class="rt"><div class="rn">' + N[i] + '</div><div class="rp">' + PRICE[i] + '</div></div><button class="rx" data-rf="' + i + '" aria-label="Quitar">&#10005;</button></div>').join('')
    : '<div class="emp">Todavía no tenés favoritos.</div>';
}

function renderUser(db) {
  let h = '<div class="acc">';
  h += '<div class="tabs"><button data-a="m-login" class="' + (authMode === 'login' ? 'on' : '') + '">INGRESAR</button><button data-a="m-reg" class="' + (authMode === 'reg' ? 'on' : '') + '">CREAR CUENTA</button></div>'
    + '<form id="af" novalidate><label>CORREO<input type="email" id="ae" autocomplete="email" placeholder="tu@correo.com" value="' + esc(authEmail) + '"></label>'
    + '<label>CONTRASEÑA<input type="password" id="ap" autocomplete="' + (authMode === 'login' ? 'current-password' : 'new-password') + '" placeholder="Mínimo 6 caracteres"></label>'
    + '<button class="ab" type="submit">' + (authMode === 'login' ? 'INGRESAR' : 'REGISTRARME') + '</button></form>';
  h += '<div class="amsg" id="am">' + esc(authMsg) + '</div></div><div class="sec">FAVORITOS</div>' + favRows();
  db.innerHTML = h;
}

function doAuth() {
  const email = authEmail.trim(),
    pw = document.getElementById('ap').value;
  if (!/^\S+@\S+\.\S+$/.test(email)) { setMsg('Ingresá un correo válido.'); return; }
  if (pw.length < 6) { setMsg('La contraseña debe tener al menos 6 caracteres.'); return; }
  setMsg('El registro todavía no está habilitado.');
}

const dbEl = document.getElementById('dbody');
dbEl.addEventListener('input', e => { if (e.target.id === 'ae') authEmail = e.target.value; });
dbEl.addEventListener('submit', e => { e.preventDefault(); doAuth(); });
dbEl.addEventListener('click', e => {
  const b = e.target.closest('button[data-a]');
  if (!b) return;
  const a = b.dataset.a;
  if (a === 'm-login' || a === 'm-reg') {
    authMode = a === 'm-login' ? 'login' : 'reg';
    authMsg = '';
    renderDW();
  }
});

function renderDW() {
  const dt = document.getElementById('dtitle'),
    db = document.getElementById('dbody'),
    df = document.getElementById('dfoot');

  if (dmode === 'user') {
    dt.innerHTML = 'ユーザー<small>USUARIO</small>';
    df.hidden = true;
    renderUser(db);
  } else if (dmode === 'fav') {
    dt.innerHTML = 'お気に入り<small>FAVORITOS</small>';
    df.hidden = true;
    db.innerHTML = favRows();
  } else {
    dt.innerHTML = 'カート<small>CARRITO</small>';
    df.hidden = !cart.length;
    db.innerHTML = cart.length
      ? cart.map((c, k) => '<div class="row"><img src="' + S[c.i] + '" data-v="' + c.i + '" alt=""><div class="rt"><div class="rn">' + N[c.i] + '</div><div class="rs">TALLE ' + c.s + '</div><div class="rp">' + PN[c.i] * c.q + 'USD</div></div><div class="qty"><button data-q="' + k + '" data-d="-1">&minus;</button><b>' + c.q + '</b><button data-q="' + k + '" data-d="1">+</button></div></div>').join('')
      : '<div class="emp">Tu carrito est\u00e1 vac\u00edo.</div>';
    document.getElementById('dtot').textContent = cart.reduce((a, c) => a + PN[c.i] * c.q, 0) + 'USD';
    document.getElementById('chkm').textContent = '';
  }
}

document.querySelectorAll('[data-open]').forEach(b => b.onclick = () => {
  dmode = b.dataset.open;
  renderDW();
  dw.hidden = false;
});
document.getElementById('dclose').onclick = () => { dw.hidden = true; };
dw.onclick = e => { if (e.target === dw) dw.hidden = true; };
document.getElementById('chk').onclick = () => { document.getElementById('chkm').textContent = 'Todav\u00eda no est\u00e1 conectado el pago.'; };

dbEl.addEventListener('click', e => {
  const im = e.target.closest('img[data-v]'),
    b = e.target.closest('button');
  if (im) { dw.hidden = true; openProd(+im.dataset.v); return; }
  if (!b) return;
  if (b.dataset.rf !== undefined) favs.splice(favs.indexOf(+b.dataset.rf), 1);
  else if (b.dataset.q !== undefined) {
    const c = cart[+b.dataset.q];
    c.q += +b.dataset.d;
    if (c.q < 1) cart.splice(+b.dataset.q, 1);
  } else return;
  badges();
  renderDW();
  syncHeart();
});

addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (!dw.hidden) dw.hidden = true;
  else if (!prod.hidden) prod.hidden = true;
  else if (!cat.hidden) backHome();
});