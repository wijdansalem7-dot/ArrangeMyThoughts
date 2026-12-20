'use strict';
/* ========== أدوات مساعدة ========== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const AR = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const pc = n => n == null ? '—' : AR(n) + '٪';
const pick = a => a[Math.floor(Math.random() * a.length)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => {
  const b = [...a];
  do { for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } }
  while (b.length > 1 && b.every((v, i) => v === a[i]));
  return b;
};

/* ========== شخصية فكّور (SVG) ========== */
const MOUTH = {
  happy: '<path d="M40 58q10 12 20 0" fill="none" stroke="#22405b" stroke-width="4" stroke-linecap="round"/>',
  think: '<circle cx="50" cy="62" r="4" fill="#22405b"/>',
  oops: '<path d="M41 64q9-6 18 0" fill="none" stroke="#22405b" stroke-width="4" stroke-linecap="round"/>'
};
const fak = (m = 'happy') => `<svg viewBox="0 0 100 108" class="fak ${m}" aria-hidden="true">
<path d="M50 6C28 6 14 22 14 42c0 14 8 22 14 30v8h44v-8c6-8 14-16 14-30C86 22 72 6 50 6z" fill="#ffc93c" stroke="#22405b" stroke-width="4" stroke-linejoin="round"/>
<rect x="32" y="84" width="36" height="9" rx="4" fill="#9fb4c7" stroke="#22405b" stroke-width="3"/>
<rect x="38" y="95" width="24" height="9" rx="4" fill="#9fb4c7" stroke="#22405b" stroke-width="3"/>
<circle cx="38" cy="42" r="6" fill="#22405b"/><circle cx="62" cy="42" r="6" fill="#22405b"/>
<circle cx="40" cy="40" r="2" fill="#fff"/><circle cx="64" cy="40" r="2" fill="#fff"/>
<circle cx="27" cy="56" r="5" fill="#ff8a73" opacity=".6"/><circle cx="73" cy="56" r="5" fill="#ff8a73" opacity=".6"/>
${MOUTH[m] || MOUTH.happy}</svg>`;

function say(msg, mood = 'happy') {
  const b = $('#bubble');
  b.textContent = msg;
  $('#fakBox').innerHTML = fak(mood);
  b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
}
function boom() {
  for (let i = 0; i < 16; i++) {
    const s = document.createElement('span');
    s.className = 'conf';
    s.textContent = pick(['⭐', '🌟', '🎉', '✨', '🎈']);
    s.style.left = Math.random() * 95 + 'vw';
    s.style.animationDelay = Math.random() * .4 + 's';
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 2500);
  }
}

/* ========== البيانات التعليمية ========== */
// صيغة البطاقة: "رمز|نص" أو "نص" فقط. الترتيب المكتوب هو الترتيب الصحيح.
const A = (q, items, hint) => ({
  q, hint,
  items: items.map(s => { const [p, l] = s.split('|'); return l ? { e: p, t: l } : { t: p }; })
});
const LV = ['سهل', 'متوسط', 'صعب'];
const LVI = ['🟢', '🟡', '🔴'];

const UNITS = [
  { title: 'رتّب الصور', icon: '🖼️', color: '#ff8a73', desc: 'رتّب صور أحداث يومنا كما تحدث.',
    levels: [
      [A('رتّب ما يحدث في الصباح', ['🌅|أستيقظ من النوم', '🪥|أغسل أسناني', '🍞|أتناول الفطور'], 'نبدأ يومنا بالاستيقاظ.'),
       A('كيف تنمو النبتة؟', ['🌱|بذرة صغيرة', '🌿|نبتة خضراء', '🌻|زهرة كبيرة'], 'النبتة تكبر شيئًا فشيئًا.')],
      [A('كيف يكبر الكتكوت؟', ['🥚|بيضة', '🐣|يخرج من البيضة', '🐥|كتكوت صغير', '🐓|ديك كبير'], 'كل شيء يبدأ من البيضة.'),
       A('رتّب طريقك إلى المدرسة', ['🏠|أخرج من البيت', '🚌|أركب الحافلة', '🏫|أصل المدرسة', '📚|أبدأ الدرس'], 'أول شيء نفعله هو الخروج من البيت.')],
      [A('رتّب أوقات اليوم', ['🌅|الصباح', '☀️|الظهر', '🌇|العصر', '🌆|المغرب', '🌙|الليل'], 'الشمس تشرق في الصباح.'),
       A('رتّب خطوات صنع الكعكة', ['🥣|أضع الدقيق', '🥚|أضيف البيض', '🥄|أخلط جيدًا', '🔥|أخبز الكعكة', '🎂|أزيّن الكعكة'], 'نجهّز المكوّنات قبل الخبز.')]
    ] },
  { title: 'رتّب الجمل', icon: '✏️', color: '#4fb0e6', desc: 'رتّب الكلمات لتكوّن جملة صحيحة.',
    levels: [
      [A('كوّن جملة صحيحة', ['يلعبُ', 'الطفلُ', 'بالكرةِ'], 'ابدأ بالكلمة التي تدلّ على الفعل.'),
       A('كوّن جملة صحيحة', ['القطةُ', 'تشربُ', 'اللبنَ'], 'ابدأ بمن يقوم بالفعل.')],
      [A('كوّن جملة صحيحة', ['أذهبُ', 'إلى', 'المدرسةِ', 'صباحًا'], 'الجملة تبدأ بـ «أذهبُ».'),
       A('كوّن جملة صحيحة', ['تُشرقُ', 'الشمسُ', 'في', 'الصباحِ'], 'تبدأ الجملة بالفعل «تُشرقُ».')],
      [A('كوّن جملة صحيحة', ['تأكلُ', 'الأرنبةُ', 'الجزرَ', 'في', 'الحديقةِ'], 'الفعل أولًا، ثم من يفعل.'),
       A('كوّن جملة صحيحة', ['ذهبتُ', 'مع', 'أمي', 'إلى', 'السوقِ'], 'ابدأ بـ «ذهبتُ».')]
    ] },
  { title: 'أكمل القصة', icon: '📖', color: '#a894ee', desc: 'رتّب أحداث القصة من البداية إلى النهاية.',
    levels: [
      [A('رتّب أحداث القصة', ['☁️|غيوم في السماء', '🌧️|المطر ينزل', '🌈|يظهر قوس قزح'], 'قوس قزح يظهر بعد المطر.'),
       A('رتّب أحداث القصة', ['🐶|وجد الجرو عظمة', '🕳️|حفر حفرة', '🦴|دفن العظمة'], 'يجد العظمة أولًا.')],
      [A('رتّب أحداث القصة', ['🎈|اشترى سامر بالونة', '💨|هبّت الريح', '🕊️|طار البالون بعيدًا'], 'البالونة تُشترى قبل أن تطير.'),
       A('رتّب أحداث القصة', ['👦|سالم جائع', '🍎|غسل التفاحة', '😋|أكلها بسعادة'], 'نغسل الفاكهة قبل أن نأكلها.')],
      [A('رتّب أحداث القصة', ['🧺|ذهبت سلمى إلى السوق', '🍓|اشترت فراولة', '🏠|عادت إلى البيت', '🍰|صنعت كعكة'], 'تذهب إلى السوق أولًا.'),
       A('رتّب أحداث القصة', ['🐢|بدأ السباق', '🐇|نام الأرنب', '🐢|تقدّمت السلحفاة', '🏆|فازت السلحفاة'], 'الأرنب ينام في منتصف السباق.')]
    ] },
  { title: 'ماذا أفعل أولًا؟', icon: '🧼', color: '#58c9a0', desc: 'رتّب خطوات غسل اليدين وتجهيز الحقيبة.',
    levels: [
      [A('رتّب خطوات غسل اليدين', ['💧|أبلّل يديّ بالماء', '🧼|أضع الصابون', '🚿|أشطف يديّ'], 'نبلّل اليدين أولًا.'),
       A('رتّب خطوات تجهيز الحقيبة', ['🎒|أفتح الحقيبة', '📘|أضع الكتب', '🔒|أغلق الحقيبة'], 'نفتح الحقيبة قبل أن نضع فيها شيئًا.')],
      [A('رتّب خطوات غسل اليدين', ['💧|أبلّل يديّ', '🧼|أضع الصابون', '👐|أفرك يديّ جيدًا', '🚿|أشطفهما بالماء'], 'الصابون قبل الفرك.'),
       A('رتّب خطوات تجهيز الحقيبة', ['📅|أنظر إلى جدول الحصص', '📘|أختار الكتب', '✏️|أضع الأقلام', '🎒|أغلق الحقيبة'], 'الجدول يخبرنا ماذا نحمل.')],
      [A('رتّب خطوات غسل اليدين', ['💧|أبلّل يديّ', '🧼|أضع الصابون', '👐|أفرك يديّ ٢٠ ثانية', '🚿|أشطف يديّ', '🧻|أجفّف يديّ'], 'التجفيف هو الخطوة الأخيرة.'),
       A('رتّب خطوات تجهيز الحقيبة', ['📅|أنظر إلى الجدول', '📘|أضع الكتب', '📒|أضع الدفاتر', '🍎|أضع وجبتي', '🎒|أغلق الحقيبة'], 'نغلق الحقيبة في النهاية.')]
    ] },
  { title: 'فكّر ورتّب', icon: '🧠', color: '#ffc93c', desc: 'ألغاز ترتيب تنمّي التفكير المنطقي.',
    levels: [
      [A('رتّب الأرقام من الأصغر إلى الأكبر', ['٢', '٥', '٩'], 'أصغر رقم يأتي أولًا.'),
       A('رتّب من الأصغر إلى الأكبر', ['🐜|نملة', '🐱|قطة', '🐘|فيل'], 'النملة هي الأصغر.')],
      [A('رتّب الأرقام من الأصغر إلى الأكبر', ['٣', '٧', '١٢', '١٨'], 'قارن الأرقام اثنين اثنين.'),
       A('رتّب أيام الأسبوع', ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء'], 'الأسبوع يبدأ بيوم السبت.')],
      [A('رتّب الأرقام من الأكبر إلى الأصغر', ['٤٠', '٣٠', '١٥', '٩', '٤'], 'أكبر رقم يأتي أولًا.'),
       A('رتّب مراحل نمو الطماطم', ['🌱|أزرع البذرة', '💧|أسقيها كل يوم', '🌿|تنبت', '🍅|تثمر', '🧺|أقطف الثمار'], 'نزرع قبل أن نسقي.')]
    ] }
];
const TOTAL_LEVELS = UNITS.length * 3;

const PRE = [
  A('رتّب ما يحدث في المساء', ['🍽️|أتناول العشاء', '🦷|أنظّف أسناني', '🛏️|أنام'], ''),
  A('كوّن جملة صحيحة', ['تقرأُ', 'سلمى', 'قصةً'], ''),
  A('رتّب أحداث القصة', ['🌧️|نزل المطر', '☂️|فتحت ندى مظلتها', '🚶|مشت إلى المدرسة'], ''),
  A('رتّب خطوات تفريش الأسنان', ['🪥|أضع المعجون على الفرشاة', '😁|أفرك أسناني', '🚰|أتمضمض بالماء'], ''),
  A('رتّب الأرقام من الأصغر إلى الأكبر', ['٣', '٨', '١٤'], '')
];
const POST = [
  A('رتّب ما يحدث بعد المدرسة', ['🏠|أعود إلى البيت', '🍲|آكل الغداء', '📖|أكتب واجبي'], ''),
  A('كوّن جملة صحيحة', ['يسقي', 'الجدُّ', 'الشجرةَ'], ''),
  A('رتّب أحداث القصة', ['🐱|هربت القطة', '🔍|بحث عنها سعيد', '🤗|وجدها وحضنها'], ''),
  A('رتّب خطوات ارتداء الحذاء', ['🧦|ألبس الجوارب', '👟|ألبس الحذاء', '🪢|أربط الحذاء'], ''),
  A('رتّب الأرقام من الأكبر إلى الأصغر', ['٢٠', '١٢', '٧'], '')
];

/* ========== حفظ البيانات (LocalStorage) ========== */
const KEY = 'amt_v1';
let db;
try { db = JSON.parse(localStorage.getItem(KEY)); } catch (e) { db = null; }
if (!db || !db.students) db = { students: {}, current: null };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* التخزين غير متاح */ } };
const me = () => db.students[db.current] || null;
const bump = ok => { const s = me(); if (!s) return; s.tries++; if (ok) s.ok++; save(); };
const stat = s => {
  const d = Object.values(s.prog || {}).filter(x => x.done);
  return {
    pre: s.pre ? Math.round(s.pre.s / s.pre.t * 100) : null,
    post: s.post ? Math.round(s.post.s / s.post.t * 100) : null,
    done: d.length,
    stars: d.reduce((a, x) => a + x.stars, 0),
    rate: s.tries ? Math.round(s.ok / s.tries * 100) : null
  };
};

/* ========== محرّك الترتيب (سحب وإفلات + نقر) ========== */
function order(box, act, o) {
  const n = act.items.length, T = !act.items[0].e;
  let tray = shuffle([...Array(n).keys()]), slots = Array(n).fill(null);
  let sel = null, tries = 0, locked = false;
  const fixed = new Set(), bad = new Set();
  box.classList.toggle('txtmode', T);
  box.innerHTML = `
    <div class="actHead"><span class="chip">${o.head}</span></div>
    <div class="bar"><i style="width:${o.pct}%"></i></div>
    ${o.extra || ''}
    <h2 class="q">${act.q}</h2>
    <div class="slots"></div>
    <p class="lab center">البطاقات — اسحبها إلى الخانات، أو اضغط البطاقة ثم الخانة</p>
    <div class="tray"></div>
    <div class="acts">
      <button class="btn good b-chk">✔ تأكيد الترتيب</button>
      ${o.test ? '' : '<button class="btn alt b-hnt">💡 تلميح</button>'}
      <button class="btn ghost b-rst">↺ من جديد</button>
    </div>
    <div class="fb" role="status"></div>
    <div class="exbox"></div>`;
  const sl = $('.slots', box), tr = $('.tray', box), fb = $('.fb', box), exb = $('.exbox', box);
  let hinted = false;

  const card = id => {
    const it = act.items[id];
    return `<div class="card${sel === id ? ' sel' : ''}${fixed.has(id) ? ' fx' : ''}" data-id="${id}">${it.e ? `<span class="em">${it.e}</span>` : ''}<span>${it.t}</span></div>`;
  };
  const draw = () => {
    sl.innerHTML = slots.map((c, i) => `<div class="slot${bad.has(i) ? ' bad' : ''}" data-slot="${i}"><i>${AR(i + 1)}</i>${c != null ? card(c) : ''}</div>`).join('');
    tr.innerHTML = tray.map(card).join('') || '<span class="empty">كل البطاقات في الخانات ✔</span>';
  };
  const place = (id, to) => {
    const from = slots.indexOf(id);
    if (from > -1) slots[from] = null; else tray = tray.filter(x => x !== id);
    if (to === 'tray') tray.push(id);
    else {
      const prev = slots[to]; slots[to] = id;
      if (prev != null) { if (from > -1) slots[from] = prev; else tray.push(prev); }
    }
    bad.clear();
  };
  const tap = id => {
    const k = slots.indexOf(id);
    if (sel != null && sel !== id && k > -1) { place(sel, k); sel = null; }
    else sel = sel === id ? null : id;
    draw();
  };
  const drop = (id, el) => {
    const s = el && el.closest('.slot');
    if (s) { const i = +s.dataset.slot; if (!fixed.has(slots[i])) place(id, i); }
    else if (el && el.closest('.tray')) place(id, 'tray');
    sel = null; draw();
  };

  box.onpointerdown = e => {
    const c = e.target.closest('.card');
    if (!c || locked) return;
    const id = +c.dataset.id;
    if (fixed.has(id)) return;
    const sx = e.clientX, sy = e.clientY; let ghost = null;
    const mv = ev => {
      if (!ghost && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 8) {
        ghost = c.cloneNode(true); ghost.classList.add('ghost');
        ghost.style.width = c.getBoundingClientRect().width + 'px';
        document.body.appendChild(ghost); c.classList.add('lift');
      }
      if (ghost) { ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px'; }
    };
    const up = ev => {
      window.removeEventListener('pointermove', mv);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      if (ghost) { ghost.remove(); drop(id, document.elementFromPoint(ev.clientX, ev.clientY)); }
      else tap(id);
    };
    window.addEventListener('pointermove', mv);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
  };
  box.onclick = e => {
    if (locked || sel == null || e.target.closest('.card')) return;
    const s = e.target.closest('.slot');
    if (s) { const i = +s.dataset.slot; if (!fixed.has(slots[i])) place(sel, i); }
    else if (e.target.closest('.tray')) place(sel, 'tray');
    else return;
    sel = null; draw();
  };

  const showEx = () => {
    const ex = o.example && o.example(); if (!ex) return;
    exb.innerHTML = `<h3>📘 مثال محلول</h3><p>${ex.q}</p><ol class="exl">${ex.items.map(it => `<li>${it.e ? it.e + ' ' : ''}${it.t}</li>`).join('')}</ol><p class="exn">لاحظ: نبدأ بـ «${ex.items[0].t}» ثم نكمل بالترتيب نفسه.</p>`;
  };
  const reset = () => {
    slots = Array(n).fill(null); tray = shuffle([...Array(n).keys()]);
    fixed.clear(); bad.clear(); sel = null; fb.className = 'fb'; fb.textContent = ''; draw();
  };
  const check = () => {
    if (locked) return;
    if (slots.includes(null)) { say('ضع كل البطاقات في الخانات أولًا 😊', 'think'); return; }
    const wrong = slots.map((c, i) => c === i ? -1 : i).filter(i => i >= 0);
    tries++;
    if (o.test) { locked = true; say('شكرًا! ننتقل للسؤال التالي.', 'happy'); o.done({ ok: !wrong.length, tries }); return; }
    bump(!wrong.length);
    if (!wrong.length) {
      locked = true; fixed.clear(); slots.forEach(c => fixed.add(c)); sel = null; draw();
      if (o.ad) { o.ad.miss = 0; save(); }
      if (o.onSolve) o.onSolve({ tries, hinted });
      fb.className = 'fb ok';
      fb.textContent = tries === 1 ? 'أحسنت! من المحاولة الأولى ⭐⭐⭐' : tries === 2 ? 'أحسنت! نجحت ⭐⭐' : 'أحسنت! لم تستسلم ⭐';
      say(pick(['أحسنت! ترتيبك صحيح 🌟', 'رائع! أنت بطل الترتيب!', 'ممتاز! واصل هكذا 👏']), 'happy');
      boom();
      $('.acts', box).innerHTML = `<button class="btn big b-nx">${o.last ? 'إنهاء ✔' : 'التالي ←'}</button>`;
      $('.b-nx', box).onclick = () => o.done({ ok: true, tries, hinted });
    } else {
      const k = wrong[0], ad = o.ad, m = ad ? ++ad.miss : tries;
      const reveal = `البطاقة رقم ${AR(k + 1)} هي: «${act.items[k].t}»`;
      if (ad) save();
      if (ad && m >= AD_DOWN) {
        locked = true; sel = null; draw();
        fb.className = 'fb no'; fb.textContent = '💛 ' + o.onDemote(m);
        say('لا بأس! سنتدرّب بخطوات أسهل 💛', 'oops');
        $('.acts', box).innerHTML = '<button class="btn big b-nx">متابعة ←</button>';
        $('.b-nx', box).onclick = () => o.done({ ok: false, tries, hinted, demoted: true });
        return;
      }
      const h = ad ? (m < AD_EXAMPLE ? act.hint : m === AD_EXAMPLE ? act.hint + ' — شاهد المثال المحلول بالأسفل 👇' : reveal) : (tries < 2 ? act.hint : reveal);
      if (ad && m === AD_EXAMPLE) showEx();
      fixed.clear(); slots.forEach((c, i) => { if (c === i) fixed.add(c); });
      bad.clear(); wrong.forEach(i => bad.add(i)); draw();
      fb.className = 'fb no'; fb.textContent = '💡 ' + h;
      say('قريب جدًا! الصحيحة ثبتت في مكانها، جرّب الباقي 💪', 'oops');
      setTimeout(() => {
        wrong.forEach(i => { if (slots[i] != null && !fixed.has(slots[i])) { tray.push(slots[i]); slots[i] = null; } });
        bad.clear(); draw();
      }, 900);
    }
  };
  $('.b-chk', box).onclick = check;
  $('.b-rst', box).onclick = reset;
  const hb = $('.b-hnt', box);
  if (hb) hb.onclick = () => { hinted = true; fb.className = 'fb'; fb.textContent = '💡 ' + act.hint; say(act.hint, 'think'); };
  draw();
  if (!o.test) say(pick(['اقرأ المطلوب ثم رتّب البطاقات 👆', 'فكّر: ماذا يحدث أولًا؟', 'خذ وقتك، أنت تستطيع!']), 'think');
}

function runSeq(box, acts, o) {
  let i = 0; const res = [];
  const next = () => {
    if (i >= acts.length) return o.end(res);
    order(box, acts[i], {
      test: o.test, last: i === acts.length - 1,
      head: `${o.title} • ${AR(i + 1)} من ${AR(acts.length)}`,
      pct: Math.round(i / acts.length * 100),
      done: r => { res.push(r); i++; next(); window.scrollTo(0, 0); }
    });
  };
  next();
}
const starsOf = r => r.tries === 1 ? 3 : r.tries === 2 ? 2 : 1;

/* ========== نظام التكيّف التعليمي (المسار الذكي) ========== */
const AD_MASTER = 3;   // إجابات صحيحة متتالية (من أول محاولة وبلا تلميح) = إتقان المستوى
const AD_EXAMPLE = 2;  // خطآن متتاليان = تلميح + مثال محلول
const AD_DOWN = 4;     // أربعة أخطاء متتالية = خفض المستوى تلقائيًا

function adState(s) {
  const d = { lvl: 0, streak: 0, miss: 0, done: 0, mastered: false, seen: [],
    st: [{ n: 0, ok: 0 }, { n: 0, ok: 0 }, { n: 0, ok: 0 }], log: [], reason: 'تبدأ رحلتك من المستوى السهل.' };
  s.ad = Object.assign(d, s.ad || {});
  return s.ad;
}
const adLog = (ad, k, f, t, why) => { ad.log.unshift({ k, f, t, why }); ad.log.length = Math.min(ad.log.length, 8); };
const adStrip = (ad, why = true) => `<div class="adbar"><span class="lvbadge">${LVI[ad.lvl]} مستواك الحالي: ${LV[ad.lvl]}</span>
  <span class="mast">الإتقان: ${[...Array(AD_MASTER).keys()].map(i => i < ad.streak ? '●' : '○').join(' ')}</span>
  ${why ? `<span class="why">${ad.reason}</span>` : ''}</div>`;

function adDemote(ad, m) {
  const f = ad.lvl; ad.streak = 0; ad.miss = 0;
  if (f > 0) {
    ad.lvl = f - 1;
    ad.reason = `نزل مستواك من «${LV[f]}» إلى «${LV[f - 1]}» لأنك أخطأت ${AR(m)} مرات متتالية رغم التلميح والمثال. سنتدرّب على نشاط أسهل.`;
    adLog(ad, 'down', f, ad.lvl, ad.reason);
  } else {
    ad.reason = 'أنت في أسهل مستوى، لذلك سنبقى هنا مع نشاط جديد وأمثلة محلولة حتى تتقنه.';
    adLog(ad, 'keep', f, f, ad.reason);
  }
  save(); return ad.reason;
}
function adPick(ad) {
  const pool = UNITS.flatMap((u, ui) => u.levels[ad.lvl].map((a, ai) => ({ a, id: ui + '-' + ad.lvl + '-' + ai })));
  let fresh = pool.filter(p => !ad.seen.includes(p.id));
  if (!fresh.length) { ad.seen = ad.seen.filter(id => !pool.some(p => p.id === id)); fresh = pool; }
  const c = pick(fresh); ad.seen.push(c.id);
  return { a: c.a, id: c.id, pool };
}
function adCard(box, up, title, msg, again) {
  box.classList.remove('txtmode');
  box.innerHTML = `<div class="panel center"><div class="big-stars">${up ? '🚀' : '💛'}</div><h2>${title}</h2>
    <p class="lead">${msg}</p>${adStrip(me().ad, false)}
    <div class="row" style="justify-content:center"><button class="btn big" id="adc">متابعة التدريب ←</button><button class="btn ghost" data-go="smart">مساري</button></div></div>`;
  $('#adc').onclick = again;
  say(up ? 'أحسنت! تستحق مستوى أعلى 🚀' : 'لا بأس، سنتقدّم خطوة خطوة 💛', up ? 'happy' : 'oops');
  if (up) boom();
}
function runAdaptive() {
  const ad = adState(me()), box = $('#playBox');
  ad.miss = 0; save(); go('play');
  const step = () => {
    const c = adPick(ad), lvl0 = ad.lvl;
    let pending = null;
    const example = () => {
      const rest = c.pool.filter(p => p.id !== c.id);
      const same = rest.filter(p => p.id.split('-')[0] === c.id.split('-')[0]);
      const e = pick(same.length ? same : rest); return e ? e.a : null;
    };
    order(box, c.a, {
      ad, example, last: false,
      head: `🧭 المسار الذكي • ${LV[lvl0]}`,
      pct: Math.round(ad.streak / AD_MASTER * 100),
      extra: adStrip(ad),
      onSolve: r => {                       // يُنفَّذ لحظة الإجابة الصحيحة ويُحفظ فورًا
        const L = ad.st[lvl0]; L.n++; ad.done++;
        const clean = r.tries === 1 && !r.hinted;
        if (clean) L.ok++;
        ad.streak = clean ? ad.streak + 1 : 0;
        pending = null;
        if (ad.streak >= AD_MASTER) {       // إتقان المستوى
          const f = ad.lvl; ad.streak = 0;
          if (f < 2) {
            ad.lvl = f + 1;
            ad.reason = `ارتفع مستواك من «${LV[f]}» إلى «${LV[f + 1]}» لأنك أتقنت المستوى: ${AR(AD_MASTER)} إجابات صحيحة متتالية من المحاولة الأولى وبلا تلميح.`;
            adLog(ad, 'up', f, ad.lvl, ad.reason);
            pending = { up: true, title: 'ارتفع مستواك!' };
          } else {
            ad.mastered = true;
            ad.reason = 'أتقنت المستوى الصعب! سنواصل التدريب هنا لتحافظ على مستواك.';
            adLog(ad, 'keep', f, f, ad.reason);
            pending = { up: true, title: 'أتقنت أصعب مستوى!' };
          }
        }
        save();
      },
      onDemote: m => {                      // يُنفَّذ عند الخطأ الرابع المتتالي
        const L = ad.st[lvl0]; L.n++; ad.done++;
        pending = { up: false, title: 'نزلنا بك خطوة' };
        return adDemote(ad, m);
      },
      done: () => pending ? adCard(box, pending.up, pending.title, ad.reason, step) : step()
    });
  };
  step();
}
function rSmart() {
  const s = me(), ad = adState(s);
  const acc = l => ad.st[l].n ? Math.round(ad.st[l].ok / ad.st[l].n * 100) : null;
  const ic = { up: '🔼', down: '🔽', keep: '⏺' };
  $('#smartBox').innerHTML = `<h2>🧭 مساري الذكي</h2>
  <p class="sub">يختار التطبيق نشاطًا يناسب مستواك، ويرفع المستوى أو يخفضه حسب أدائك.</p>
  <div class="card2"><div class="levels">${[0, 1, 2].map(l => `<span class="lstep${l === ad.lvl ? ' now' : ''}">${LVI[l]} ${LV[l]}</span>`).join('')}</div>
    <p class="lab">الإتقان في المستوى الحالي</p>
    <div class="bar"><i style="width:${Math.round(ad.streak / AD_MASTER * 100)}%"></i></div>
    <p class="sub">${AR(ad.streak)} من ${AR(AD_MASTER)} إجابات صحيحة متتالية بلا أخطاء ولا تلميحات</p>
    <div class="note">${ad.reason}</div>
    <div class="row"><button class="btn big" data-act="adStart">${ad.done ? 'تابع التدريب ←' : 'ابدأ التدريب ←'}</button>
    <button class="btn ghost" data-act="resetAd">إعادة المسار من السهل</button></div></div>
  <div class="card2"><h3>قواعد التكيّف</h3><ul class="rules">
    <li>تبدأ من المستوى السهل.</li>
    <li>${AR(AD_MASTER)} إجابات صحيحة متتالية من أول محاولة وبلا تلميح = إتقان، ثم ينتقل بك إلى المستوى الأعلى.</li>
    <li>خطآن متتاليان: يظهر تلميح ومثال محلول.</li>
    <li>${AR(AD_DOWN)} أخطاء متتالية: ينخفض مستواك تلقائيًا إلى الأسهل.</li>
  </ul></div>
  <div class="card2"><h3>دقتك في كل مستوى</h3>${[0, 1, 2].map(l => `<div class="urow"><span>${LVI[l]} ${LV[l]}</span><div class="bar"><i style="width:${acc(l) || 0}%"></i></div><span>${ad.st[l].n ? pc(acc(l)) + ' (' + AR(ad.st[l].n) + ' نشاط)' : 'لم تبدأ'}</span></div>`).join('')}</div>
  ${ad.log.length ? `<div class="card2"><h3>آخر تغييرات المستوى</h3><ul class="rules">${ad.log.map(e => `<li>${ic[e.k]} ${e.why}</li>`).join('')}</ul></div>` : ''}`;
  say(ad.lvl === 0 ? 'نبدأ بالسهل، وأنا معك!' : 'مستواك الحالي: ' + LV[ad.lvl], 'happy');
}

/* ========== التنقل ========== */
const views = { home: rHome, login: rLogin, units: rUnits, games: rGames, smart: rSmart, results: rResults, teacher: rTeacher };
function go(p) {
  if (['units', 'games', 'smart', 'results'].includes(p) && !me()) { say('سجّل اسمك أولًا لنبدأ!', 'think'); p = 'login'; }
  $$('.page').forEach(s => s.classList.toggle('on', s.id === 'p-' + p));
  $$('#nav button').forEach(b => b.classList.toggle('cur', b.dataset.go === p));
  rWho();
  if (views[p]) views[p]();
  window.scrollTo(0, 0);
}
function rWho() {
  const s = me();
  $('#who').innerHTML = s
    ? `<span class="me">${s.av} ${esc(s.name)}</span><button class="mini" data-act="logout">خروج</button>`
    : '<button class="mini" data-go="login">دخول</button>';
}

/* ========== 1. الرئيسية ========== */
function rHome() {
  const s = me(), st = s ? stat(s) : { done: 0 };
  $('#homeTitle').textContent = s ? `أهلًا يا ${s.name}!` : 'مرحبًا يا صديقي!';
  const cta = !s ? '<button class="btn big" data-go="login">ابدأ الآن ←</button>'
    : !s.pre ? '<button class="btn big" data-test="pre">ابدأ بالاختبار القبلي ←</button>'
    : '<button class="btn big" data-go="units">تابع التعلّم ←</button>';
  $('#homeCta').innerHTML = cta;
  $('#heroFak').innerHTML = fak('happy');
  $('#steps').innerHTML = [
    ['اختبار قبلي', s && s.pre ? `نتيجتك ${pc(st.pre)}` : 'لنعرف مستواك', 'data-test="pre"', s && s.pre],
    ['وحدات وألعاب', `أنجزت ${AR(st.done)} من ${AR(TOTAL_LEVELS)} مستوى`, 'data-go="units"', st.done >= TOTAL_LEVELS],
    ['اختبار بعدي', s && s.post ? `نتيجتك ${pc(st.post)}` : 'لنرى تقدّمك', 'data-test="post"', s && s.post]
  ].map((x, i) => `<button class="step${x[3] ? ' done' : ''}" ${x[2]}><span class="n">${x[3] ? '✔' : AR(i + 1)}</span><span>${x[0]}<small>${x[1]}</small></span></button>`).join('');
  say(s ? 'يلا نرتّب أفكارنا معًا!' : 'أهلًا! أنا فكّور، سجّل اسمك لنبدأ 👋', 'happy');
}

/* ========== 2. تسجيل الدخول ========== */
const AVS = ['🦁', '🐼', '🐰', '🦊', '🐯', '🐬', '🦄', '🐸'];
function rLogin() {
  $('#avs').innerHTML = AVS.map((a, i) => `<label><input type="radio" name="av" value="${a}" ${i === 0 ? 'checked' : ''}><span>${a}</span></label>`).join('');
  const old = Object.values(db.students);
  $('#oldUsers').innerHTML = old.length
    ? `<p class="lab">أو اختر اسمًا سبق أن سجّلته:</p>${old.map(s => `<button class="chip" data-act="user" data-name="${esc(s.name)}">${s.av} ${esc(s.name)}</button>`).join('')}` : '';
  say('اختر اسمك المستعار وصورتك!', 'happy');
}
function login(name, av) {
  name = name.trim();
  if (!name) { say('اكتب اسمك المستعار أولًا 😊', 'think'); return; }
  if (!db.students[name]) db.students[name] = { name, av, pre: null, post: null, prog: {}, ok: 0, tries: 0 };
  db.current = name; save(); go('home');
}

/* ========== الاختبار القبلي والبعدي ========== */
function startTest(k) {
  if (!me()) { say('سجّل اسمك أولًا لنبدأ!', 'think'); return go('login'); }
  const pre = k === 'pre', acts = pre ? PRE : POST, box = $('#testBox'), name = pre ? 'الاختبار القبلي' : 'الاختبار البعدي';
  go('test'); box.classList.remove('txtmode');
  box.innerHTML = `<div class="panel center"><div class="big-stars">${pre ? '📝' : '🏁'}</div><h2>${name}</h2>
    <p class="sub">${AR(acts.length)} أسئلة قصيرة. ${pre ? 'لنعرف ما تعرفه الآن.' : 'لنرى كم تحسّنت!'} لن تظهر تلميحات، فحاول بأفضل ما عندك.</p>
    <button class="btn big" id="tgo">هيا نبدأ ←</button></div>`;
  say(pre ? 'لا تقلق، هذا ليس امتحانًا صعبًا!' : 'أنا متأكد أنك تحسّنت كثيرًا!', 'happy');
  $('#tgo').onclick = () => runSeq(box, acts, {
    test: true, title: name,
    end: res => {
      const sc = res.filter(r => r.ok).length, s = me();
      s[k] = { s: sc, t: acts.length }; save();
      box.classList.remove('txtmode');
      box.innerHTML = `<div class="panel center"><div class="big-stars">${sc >= 4 ? '🌟🌟🌟' : sc >= 2 ? '🌟🌟' : '🌟'}</div>
        <h2>أنهيت ${name}!</h2><p class="lead">أجبت إجابة صحيحة عن ${AR(sc)} من ${AR(acts.length)}</p>
        <div class="row" style="justify-content:center">${pre
          ? '<button class="btn big" data-go="units">اذهب إلى الوحدات ←</button>'
          : '<button class="btn big" data-go="results">اعرض نتائجي ←</button>'}</div></div>`;
      say(sc >= 4 ? 'ممتاز جدًا!' : 'أحسنت! سنتعلّم أكثر معًا.', 'happy'); boom();
    }
  });
}

/* ========== 4. الوحدات ========== */
function rUnits() {
  const s = me();
  const banner = !s.pre ? '<div class="note">💡 ابدأ بالاختبار القبلي لنعرف مستواك. <button class="btn alt" data-test="pre">الاختبار القبلي</button></div>' : '';
  $('#unitsBox').innerHTML = `<h2>الوحدات التعليمية</h2><p class="sub">أكمل المستويات بالترتيب. في كل مستوى نشاطان.</p>${banner}
  <div class="grid">${UNITS.map((u, i) => {
    const dn = [0, 1, 2].filter(l => s.prog[i + '-' + l]).length;
    return `<article class="unit" style="--c:${u.color}"><div class="hd"><span class="ic">${u.icon}</span><h3>${u.title}</h3></div>
    <div class="bd"><p>${u.desc}</p><div class="bar" title="التقدّم"><i style="width:${Math.round(dn / 3 * 100)}%"></i></div>
    ${[0, 1, 2].map(l => {
      const d = s.prog[i + '-' + l], open = l === 0 || s.prog[i + '-' + (l - 1)];
      return `<button class="lvb${d ? ' done' : ''}" data-u="${i}" data-l="${l}" ${open ? '' : 'disabled'}><span>${LVI[l]} ${LV[l]}</span><b>${d ? '⭐'.repeat(d.stars) : open ? 'ابدأ' : '🔒'}</b></button>`;
    }).join('')}</div></article>`;
  }).join('')}</div>`;
  say('اختر وحدة وابدأ باللعب!', 'happy');
}
function startLevel(u, l) {
  const U = UNITS[u], box = $('#playBox');
  go('play');
  runSeq(box, U.levels[l], {
    title: `${U.icon} ${U.title} – ${LV[l]}`,
    end: res => {
      const stars = Math.max(1, Math.round(res.reduce((a, r) => a + starsOf(r), 0) / res.length));
      const p = me().prog, k = u + '-' + l, old = p[k];
      p[k] = { done: true, stars: Math.max(old ? old.stars : 0, stars) }; save();
      box.classList.remove('txtmode');
      const nextL = l < 2 ? `<button class="btn big" id="nxl">المستوى ${LV[l + 1]} ←</button>` : '';
      box.innerHTML = `<div class="panel center"><div class="big-stars">${'⭐'.repeat(stars)}</div><h2>أنهيت المستوى!</h2>
        <p class="lead">${U.icon} ${U.title} – ${LV[l]}</p>
        <div class="row" style="justify-content:center">${nextL}<button class="btn ghost" data-go="units">الوحدات</button><button class="btn ghost" data-go="results">نتائجي</button></div></div>`;
      const b = $('#nxl'); if (b) b.onclick = () => startLevel(u, l + 1);
      say('عمل رائع! تقدّمك محفوظ.', 'happy'); boom();
    }
  });
}

/* ========== 5. الألعاب ========== */
function rGames() {
  $('#gamesBox').innerHTML = `<h2>الألعاب التفاعلية</h2><p class="sub">ثلاثة أنشطة عشوائية من كل الوحدات. اختر مستوى اللعبة:</p>
  <div class="grid">
    <button class="tile" data-q="0"><span class="ic">🟢</span>لعبة سهلة<small>٣ بطاقات</small></button>
    <button class="tile" data-q="1"><span class="ic">🟡</span>لعبة متوسطة<small>٤ بطاقات</small></button>
    <button class="tile" data-q="2"><span class="ic">🔴</span>لعبة صعبة<small>٥ بطاقات</small></button>
    <button class="tile" data-q="mix"><span class="ic">🎲</span>مفاجأة<small>مستويات مختلطة</small></button>
  </div>`;
  say('اختر لعبة، وأنا أشجّعك!', 'happy');
}
function runQuick(q) {
  const pool = UNITS.flatMap(u => q === 'mix' ? u.levels.flat() : u.levels[+q]);
  const acts = shuffle(pool).slice(0, 3), box = $('#playBox');
  go('play');
  runSeq(box, acts, {
    title: '🎮 لعبة سريعة',
    end: res => {
      const stars = Math.max(1, Math.round(res.reduce((a, r) => a + starsOf(r), 0) / res.length));
      box.classList.remove('txtmode');
      box.innerHTML = `<div class="panel center"><div class="big-stars">${'⭐'.repeat(stars)}</div><h2>انتهت اللعبة!</h2>
        <div class="row" style="justify-content:center"><button class="btn big" id="again">العب مرة أخرى</button><button class="btn ghost" data-go="games">الألعاب</button></div></div>`;
      $('#again').onclick = () => runQuick(q);
      say('لعبة ممتعة! هل نعيدها؟', 'happy'); boom();
    }
  });
}

/* ========== 6. النتائج ========== */
function rResults() {
  const s = me(), st = stat(s);
  const diff = st.pre != null && st.post != null ? st.post - st.pre : null;
  $('#resBox').innerHTML = `<h2>نتائج ${esc(s.name)} ${s.av}</h2>
  <div class="kpis">
    <div class="kpi"><b>${pc(st.pre)}</b><span>الاختبار القبلي</span></div>
    <div class="kpi"><b>${pc(st.post)}</b><span>الاختبار البعدي</span></div>
    <div class="kpi"><b>${diff == null ? '—' : (diff > 0 ? '+' : '') + pc(diff)}</b><span>التحسّن</span></div>
    <div class="kpi"><b>${pc(st.rate)}</b><span>نسبة النجاح في المحاولات</span></div>
    <div class="kpi"><b>${AR(st.stars)} ⭐</b><span>مجموع النجوم</span></div>
    <div class="kpi"><b>${LVI[adState(s).lvl]} ${LV[adState(s).lvl]}</b><span>مستواك الذكي</span></div>
  </div>
  <div class="card2"><div class="urow"><b>التقدّم الكلي</b><div class="bar"><i style="width:${Math.round(st.done / TOTAL_LEVELS * 100)}%"></i></div><span>${AR(st.done)} / ${AR(TOTAL_LEVELS)} مستوى</span></div>
  ${UNITS.map((u, i) => {
    const d = [0, 1, 2].filter(l => s.prog[i + '-' + l]).length;
    return `<div class="urow"><span>${u.icon} ${u.title}</span><div class="bar"><i style="width:${Math.round(d / 3 * 100)}%"></i></div><span>${AR(d)} / ٣</span></div>`;
  }).join('')}</div>
  <div class="row"><button class="btn" data-go="units">تابع الوحدات</button>
  <button class="btn alt" data-test="post">الاختبار البعدي</button>
  <button class="btn ghost" data-act="resetMe">مسح نتائجي</button></div>`;
  say(diff > 0 ? 'تحسّنت! أنا فخور بك 🎉' : st.done ? 'استمر، كل مستوى يجعلك أقوى!' : 'ابدأ بالوحدات لنجمع النجوم!', 'happy');
}

/* ========== 7. لوحة المعلم التجريبية ========== */
const dp = n => { const p = {}; let c = 0; for (let u = 0; u < 5; u++) for (let l = 0; l < 3; l++) if (c++ < n) p[u + '-' + l] = { done: true, stars: 2 + c % 2 }; return p; };
const DEMO = [
  { ad: { lvl: 2 }, name: 'سارة', av: '🦊', pre: { s: 2, t: 5 }, post: { s: 5, t: 5 }, prog: dp(15), ok: 30, tries: 34, demo: 1 },
  { ad: { lvl: 1 }, name: 'يوسف', av: '🐼', pre: { s: 1, t: 5 }, post: { s: 3, t: 5 }, prog: dp(9), ok: 17, tries: 27, demo: 1 },
  { ad: { lvl: 0 }, name: 'ليان', av: '🐰', pre: { s: 3, t: 5 }, post: null, prog: dp(5), ok: 9, tries: 20, demo: 1 }
];
function rTeacher() {
  const all = [...Object.values(db.students), ...DEMO], rows = all.map(s => ({ s, t: stat(s) }));
  const avg = k => { const v = rows.map(r => r.t[k]).filter(x => x != null); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null; };
  const ap = avg('pre'), apo = avg('post');
  $('#teachBox').innerHTML = `<h2>لوحة المعلم (تجريبية)</h2>
  <p class="sub">تعرض تلاميذ هذا المتصفح مع ثلاثة نماذج توضيحية موسومة بـ «نموذج».</p>
  <div class="kpis">
    <div class="kpi"><b>${AR(all.length)}</b><span>عدد التلاميذ</span></div>
    <div class="kpi"><b>${pc(ap)}</b><span>متوسط القبلي</span></div>
    <div class="kpi"><b>${pc(apo)}</b><span>متوسط البعدي</span></div>
    <div class="kpi"><b>${ap != null && apo != null ? pc(apo - ap) : '—'}</b><span>متوسط التحسّن</span></div>
  </div>
  <div class="tbl"><table><thead><tr><th>التلميذ</th><th>القبلي</th><th>البعدي</th><th>التحسّن</th><th>المستويات</th><th>نسبة النجاح</th><th>المستوى الذكي</th><th>الحالة</th></tr></thead><tbody>
  ${rows.map(({ s, t }) => {
    const d = t.pre != null && t.post != null ? t.post - t.pre : null;
    const need = (t.rate != null && t.rate < 60) || (d != null && d <= 0);
    return `<tr><td>${s.av} ${esc(s.name)} ${s.demo ? '<span class="badge demo">نموذج</span>' : ''}</td><td>${pc(t.pre)}</td><td>${pc(t.post)}</td><td>${d == null ? '—' : pc(d)}</td><td>${AR(t.done)} / ${AR(TOTAL_LEVELS)}</td><td>${pc(t.rate)}</td><td>${s.ad ? LVI[s.ad.lvl] + ' ' + LV[s.ad.lvl] : '—'}</td>
    <td>${t.rate == null && !t.done ? '<span class="badge">لم يبدأ</span>' : need ? '<span class="badge warn">يحتاج دعمًا</span>' : '<span class="badge ok">جيد</span>'}</td></tr>`;
  }).join('')}</tbody></table></div>
  <div class="card2"><h3>إنجاز الصف في كل وحدة</h3>${UNITS.map((u, i) => {
    const tot = rows.reduce((a, r) => a + [0, 1, 2].filter(l => r.s.prog[i + '-' + l]).length, 0);
    return `<div class="urow"><span>${u.icon} ${u.title}</span><div class="bar"><i style="width:${Math.round(tot / (rows.length * 3) * 100)}%"></i></div><span>${pc(Math.round(tot / (rows.length * 3) * 100))}</span></div>`;
  }).join('')}</div>
  <div class="row"><button class="btn" data-act="csv">⬇ تصدير CSV</button><button class="btn ghost" data-act="wipe">🧹 مسح بيانات التلاميذ</button></div>`;
  say('هنا يرى المعلم تقدّم الصف.', 'think');
}

/* ========== الأوامر والأحداث ========== */
const acts = {
  adStart() { runAdaptive(); },
  resetAd() {
    if (!confirm('هل تريد إعادة مسارك الذكي من المستوى السهل؟')) return;
    delete me().ad; save(); rSmart();
  },
  logout() { db.current = null; save(); go('home'); },
  user(el) { db.current = el.dataset.name; save(); go('home'); },
  resetMe() {
    if (!confirm('هل تريد مسح كل نتائجك؟')) return;
    Object.assign(me(), { pre: null, post: null, prog: {}, ok: 0, tries: 0 }); save(); rResults();
  },
  wipe() {
    if (!confirm('سيتم مسح بيانات كل التلاميذ في هذا المتصفح. هل أنت متأكد؟')) return;
    db = { students: {}, current: null }; save(); go('home');
  },
  csv() {
    const rows = [['التلميذ', 'القبلي %', 'البعدي %', 'المستويات المنجزة', 'نسبة النجاح %']];
    [...Object.values(db.students), ...DEMO].forEach(s => { const t = stat(s); rows.push([s.name, t.pre ?? '', t.post ?? '', t.done, t.rate ?? '']); });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['\ufeff' + rows.map(r => r.join(',')).join('\n')], { type: 'text/csv;charset=utf-8' }));
    a.download = 'نتائج-التلاميذ.csv'; a.click();
  }
};
document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]'); if (g) return go(g.dataset.go);
  const t = e.target.closest('[data-test]'); if (t) return startTest(t.dataset.test);
  const l = e.target.closest('[data-u]'); if (l && !l.disabled) return startLevel(+l.dataset.u, +l.dataset.l);
  const q = e.target.closest('[data-q]'); if (q) return runQuick(q.dataset.q);
  const a = e.target.closest('[data-act]'); if (a && acts[a.dataset.act]) acts[a.dataset.act](a);
});
$('#loginForm').addEventListener('submit', e => {
  e.preventDefault();
  const av = $('input[name=av]:checked');
  login($('#nick').value, av ? av.value : AVS[0]);
});

$('#logoFak').innerHTML = fak('happy');
go('home');