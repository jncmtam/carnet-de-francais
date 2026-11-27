/* Carnet de français — ứng dụng */
(function () {
"use strict";
const FR = window.FR;
const LV = ["A1","A2","B1","B2","C1","C2"];
const SK = ["co","po","ce","pe"];
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "d").toLowerCase();
const use = n => (window.claude && typeof window.claude.use === "function") ? window.claude.use(n).catch(() => null) : Promise.resolve(null);
const lsGet = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const lvVar = c => "var(--" + String(c).toLowerCase() + ")";
const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

/* ---------- Icons ---------- */
const I = {
  say:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a4.5 4.5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  check:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  flag:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V4m0 0h10l-2 4 2 4H6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>',
  search:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 16l4.5 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  menu:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  close:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  ext:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5M19 5l-8 8M10 6H6a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  stop:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="1.5" fill="currentColor"/></svg>',
  mic:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  arrow:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  cloud:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6.1 9.6 4.2 4.2 0 0 0 7 18z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>'
};

/* ---------- Inline markup ---------- */
function typo(s) { return String(s).replace(/ ([?!;:»])/g, "\u202F$1").replace(/« /g, "«\u202F"); }
function md(s) {
  let h = esc(s);
  h = h.replace(/~~(.+?)~~/g, '<s class="wrong">$1</s>');
  h = h.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  h = h.replace(/\[\[(.+?)\]\]/g, (m, x) => {
    const plain = x.replace(/<[^>]+>/g, "");
    const say = /class="wrong"/.test(x) ? "" : ' data-say="' + plain + '" tabindex="0" role="button"';
    return '<span class="fr" lang="fr"' + say + ">" + typo(x) + "</span>";
  });
  return h;
}
function frSpan(s, cls) { return '<span class="fr ' + (cls || "") + '" lang="fr" data-say="' + esc(s) + '" tabindex="0" role="button">' + typo(esc(s)) + "</span>"; }
function sayBtn(s, label) { return '<button class="say-btn" data-act="say" data-text="' + esc(s) + '" aria-label="' + esc(label || "Nghe") + '">' + I.say + "</button>"; }
function regClass(n) {
  const t = norm(n);
  if (/long/.test(t)) return "reg-slang";
  if (/khau ngu|than mat|nhan manh/.test(t)) return "reg-fam";
  if (/trang trong|hoc thuat/.test(t)) return "reg-formal";
  return "reg-std";
}
function lvChips(lv) { return (lv || []).map(c => '<span class="lv-chip" style="--lc:' + lvVar(c) + '">' + c + "</span>").join(""); }

/* ---------- Registry ---------- */
const KIND = {
  grammar:{label:"Ngữ pháp", view:"ngu-phap", list:FR.grammar, cats:FR.grammarCats},
  vocab:{label:"Từ vựng", view:"tu-vung", list:FR.vocab, cats:FR.vocabCats},
  phon:{label:"Phát âm", view:"phat-am", list:FR.phon, cats:FR.phonCats},
  think:{label:"Tư duy ngôn ngữ", view:"tu-duy", list:FR.think, cats:FR.thinkCats},
  insight:{label:"Kinh nghiệm", view:"kinh-nghiem", list:FR.insights, cats:FR.insightCats},
  exam:{label:"DELF / DALF", view:"delf-dalf", list:FR.exams},
  skill:{label:"Kỹ năng theo cấp độ", view:null},
  gate:{label:"Đầu vào · Đầu ra", view:null}
};
const ITEMS = {};
Object.keys(KIND).forEach(k => (KIND[k].list || []).forEach(d => { ITEMS[d.id] = {kind:k, d:d, lv:(d.lv && Array.isArray(d.lv)) ? d.lv[0] : d.lv}; }));
FR.levels.forEach(L => {
  ITEMS["gate-" + L.id] = {kind:"gate", d:L, lv:L.code};
  SK.forEach(k => { ITEMS["sk-" + L.id + "-" + k] = {kind:"skill", d:{L:L, k:k, id:"sk-" + L.id + "-" + k}, lv:L.code}; });
});
const TRACKED = Object.keys(ITEMS).filter(id => ITEMS[id].kind !== "gate");
const LEVEL_BY_CODE = {}; FR.levels.forEach(L => LEVEL_BY_CODE[L.code] = L);
const EXAM_BY_LV = {}; FR.exams.forEach(e => EXAM_BY_LV[e.lv] = e);

/* Quiz bank */
const QB = {};
["grammar","vocab","phon","think"].forEach(k => KIND[k].list.forEach(m => (m.q || []).forEach((q, i) => {
  QB[m.id + "-q" + i] = {q:q, mod:m, kind:k, lv:m.lv[0], lvs:m.lv};
})));
const CANDO_KEYS = []; FR.levels.forEach(L => SK.forEach(k => L.cando[k].forEach((_, i) => CANDO_KEYS.push(L.id + "-" + k + "-" + i))));

/* ---------- Store (tiến độ) ---------- */
const LS_KEY = "carnet-fr:v1";
const blank = () => ({v:1, done:{}, review:{}, quiz:{}, cando:{}, tests:[], profile:{level:"0", target:"C1", weekly:8, exam:"", updated:0}, updated:0});
const Store = {
  s: blank(), ref: null, saving: false, dirty: false, timer: null, status: "local",
  init() { const raw = lsGet(LS_KEY, null); if (raw && typeof raw === "object") this.s = Object.assign(blank(), raw); },
  local() { lsSet(LS_KEY, this.s); },
  touch() { this.s.updated = Date.now(); this.local(); this.schedule(); afterChange(); },
  schedule() { if (!this.ref) return; this.dirty = true; clearTimeout(this.timer); this.timer = setTimeout(() => this.flush(), 1200); },
  async flush() {
    if (!this.ref || this.saving || !this.dirty) return;
    this.saving = true; this.dirty = false;
    try { await this.ref.set(JSON.parse(JSON.stringify(this.s))); setSync("cloud"); }
    catch (e) {
      const c = e && e.code;
      if (c === "invalid_argument" || c === "not_granted" || c === "revoked" || c === "capability_disabled") { this.ref = null; setSync("local"); }
      else if (c === "quota_exceeded") { toast("Bộ nhớ đồng bộ đã đầy — tiến độ vẫn được lưu trên trình duyệt này."); }
      else { this.dirty = true; }
    } finally { this.saving = false; if (this.dirty) this.schedule(); }
  },
  async connect() {
    const db = await use("db"); const user = await use("user");
    if (!db || !user) { setSync("local"); return; }
    let uid = null; try { uid = await user.id(); } catch (e) {}
    if (!uid) { setSync("local"); return; }
    let ref; try { ref = db.doc("data/users/" + uid + "/progress"); } catch (e) { setSync("local"); return; }
    setSync("connecting");
    const t = setTimeout(() => { if (!this.ref) setSync("offline"); }, 10000);
    ref.onSnapshot(snap => {
      if (snap.metadata && snap.metadata.hasPendingWrites) return;
      const first = !this.ref; this.ref = ref;
      if (!snap.metadata || !snap.metadata.fromCache) { clearTimeout(t); setSync("cloud"); }
      if (snap.exists) {
        const remote = snap.data() || {};
        if (first) { this.s = mergeState(this.s, remote); this.local(); this.dirty = true; this.schedule(); afterChange(true); }
        else if ((remote.updated || 0) > (this.s.updated || 0)) { this.s = Object.assign(blank(), JSON.parse(JSON.stringify(remote))); this.local(); afterChange(true); }
      } else if (first && hasData(this.s)) { this.dirty = true; this.schedule(); }
    }, () => { clearTimeout(t); this.ref = null; setSync("local"); });
  },
  isDone(id) { return !!this.s.done[id]; },
  isReview(id) { return !!this.s.review[id]; },
  toggleDone(id) { if (this.s.done[id]) delete this.s.done[id]; else { this.s.done[id] = Date.now(); delete this.s.review[id]; } this.touch(); },
  toggleReview(id) { if (this.s.review[id]) delete this.s.review[id]; else this.s.review[id] = Date.now(); this.touch(); },
  setCando(key, on) { if (on) this.s.cando[key] = Date.now(); else delete this.s.cando[key]; this.touch(); },
  quiz(qid, ok) { const p = this.s.quiz[qid] || {n:0, ok:0}; this.s.quiz[qid] = {n:(p.n || 0) + 1, ok:(p.ok || 0) + (ok ? 1 : 0), last:ok ? 1 : 0, t:Date.now()}; this.touch(); },
  addTest(t) { t.id = "t" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); this.s.tests.push(t); this.touch(); },
  delTest(id) { this.s.tests = this.s.tests.filter(t => t.id !== id); this.touch(); }
};
function hasData(s) { return Object.keys(s.done).length || Object.keys(s.cando).length || Object.keys(s.quiz).length || s.tests.length; }
function mergeState(a, b) {
  const o = blank(); b = Object.assign(blank(), b || {});
  o.done = Object.assign({}, b.done, a.done); o.review = Object.assign({}, b.review, a.review); o.cando = Object.assign({}, b.cando, a.cando);
  o.quiz = Object.assign({}, b.quiz); Object.keys(a.quiz).forEach(k => { if (!o.quiz[k] || (a.quiz[k].t || 0) > (o.quiz[k].t || 0)) o.quiz[k] = a.quiz[k]; });
  const seen = {}; o.tests = []; (b.tests || []).concat(a.tests || []).forEach(t => { if (t && t.id && !seen[t.id]) { seen[t.id] = 1; o.tests.push(t); } });
  o.profile = ((a.profile && a.profile.updated) || 0) >= ((b.profile && b.profile.updated) || 0) ? a.profile : b.profile;
  o.updated = Date.now(); return o;
}
function setSync(st) {
  Store.status = st;
  const el = $("#sync"); if (!el) return;
  const map = {local:["Lưu trên trình duyệt này","local"], connecting:["Đang kết nối…","wait"], cloud:["Đã đồng bộ với tài khoản","ok"], offline:["Chưa kết nối được — lưu tạm trên trình duyệt","warn"]};
  const m = map[st] || map.local; el.dataset.state = m[1]; $(".sync-text", el).textContent = m[0];
}

/* ---------- Progress maths ---------- */
function levelItems(code) { return TRACKED.filter(id => ITEMS[id].lv === code); }
function levelCando(L) { return CANDO_KEYS.filter(k => k.indexOf(L.id + "-") === 0); }
function pct(a, b) { return b ? Math.round(100 * a / b) : 0; }
function levelProgress(L) {
  const it = levelItems(L.code), cd = levelCando(L);
  const di = it.filter(id => Store.isDone(id)).length, dc = cd.filter(k => Store.s.cando[k]).length;
  return {items:it.length, doneItems:di, cando:cd.length, doneCando:dc, p:pct(di + dc, it.length + cd.length)};
}
function quizStats(filter) {
  let n = 0, ok = 0; Object.keys(Store.s.quiz).forEach(k => { if (!QB[k] || (filter && !filter(QB[k]))) return; n++; if (Store.s.quiz[k].last) ok++; });
  return {n:n, ok:ok, p:pct(ok, n)};
}
function standing() {
  let reached = null;
  for (const L of FR.levels) { const cd = levelCando(L); if (pct(cd.filter(k => Store.s.cando[k]).length, cd.length) >= 80) reached = L; else break; }
  const idx = reached ? FR.levels.indexOf(reached) : -1;
  const working = FR.levels[Math.min(idx + 1, FR.levels.length - 1)];
  return {reached:reached, working:working};
}

/* ---------- Voice (TTS) ---------- */
const Voice = {tts:null, synth:("speechSynthesis" in window) ? window.speechSynthesis : null, frVoice:null, off:false, rate:lsGet("carnet-rate", 1), active:false};
function pickVoice() { if (!Voice.synth) return; const vs = Voice.synth.getVoices() || []; Voice.frVoice = vs.find(v => /^fr(-|_)FR/i.test(v.lang)) || vs.find(v => /^fr/i.test(v.lang)) || null; }
async function initVoice() {
  const t = await use("tts");
  if (t) {
    Voice.tts = t;
    try { t.onState(e => setSpeaking(e.state !== "idle")); } catch (e) {}
    try { t.setRate && t.setRate(Voice.rate); } catch (e) {}
  } else if (Voice.synth) { pickVoice(); try { Voice.synth.onvoiceschanged = pickVoice; } catch (e) {} }
  document.body.classList.toggle("no-voice", !Voice.tts && !Voice.synth);
}
function speak(text) {
  text = String(text || "").replace(/\u202F/g, " ").trim(); if (!text) return;
  if (Voice.off) { toast("Đọc thành tiếng đang tắt cho trang này (mở lại trong menu Quyền của artifact)."); return; }
  if (Voice.tts) {
    Voice.tts.speak(text, {language:"fr", rate:Voice.rate}).catch(e => {
      const c = e && e.code;
      if (c === "not_granted" || c === "unavailable") { Voice.off = true; document.body.classList.add("no-voice"); toast("Đọc thành tiếng không khả dụng ở đây."); }
      else if (c === "rate_limited") toast("Đọc thành tiếng tạm thời bị giới hạn — thử lại sau ít phút.");
      else if (c === "no_gesture") toast("Bấm lại một lần nữa để nghe.");
    });
    return;
  }
  if (Voice.synth) {
    try { Voice.synth.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = "fr-FR"; if (Voice.frVoice) u.voice = Voice.frVoice; u.rate = Voice.rate;
      u.onstart = () => setSpeaking(true); u.onend = () => setSpeaking(false); u.onerror = () => setSpeaking(false); Voice.synth.speak(u); } catch (e) {}
  }
}
function stopSpeak() { if (Voice.tts) Voice.tts.stop().catch(() => {}); if (Voice.synth) try { Voice.synth.cancel(); } catch (e) {} setSpeaking(false); }
function setSpeaking(on) { Voice.active = on; const b = $("#stopvoice"); if (b) b.hidden = !on; }
function setRate(r) { Voice.rate = r; lsSet("carnet-rate", r); if (Voice.tts && Voice.tts.setRate) Voice.tts.setRate(r).catch(() => {}); $$("[data-rate]").forEach(b => b.setAttribute("aria-pressed", String(Number(b.dataset.rate) === r))); }

/* ---------- Other capabilities ---------- */
let SAMPLE = null, DICT = null;
async function initCaps() {
  SAMPLE = await use("sample"); document.body.classList.toggle("has-sample", !!SAMPLE);
  DICT = await use("dictation"); document.body.classList.toggle("has-dict", !!DICT);
  if (DICT) {
    try {
      DICT.onPartial(e => { const el = $("#read-partial"); if (el) el.textContent = e.text || ""; });
      DICT.onFinal(e => { Read.text += e.text; const el = $("#read-heard"); if (el) el.textContent = Read.text.trim(); });
      DICT.onState(e => { Read.state = e.state; paintRead(); if (e.state === "idle" && Read.text.trim()) scoreRead(); if (e.state === "idle" && e.reason === "unavailable") { toast("Nhận dạng giọng nói tiếng Pháp không khả dụng cho tài khoản này."); } });
    } catch (e) {}
  }
}

/* ---------- Toast ---------- */
let toastT = null;
function toast(msg) { const el = $("#toast"); el.textContent = msg; el.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { el.hidden = true; }, 3800); }

/* ---------- Navigation ---------- */
const NAV = [
  {g:"Bắt đầu", items:[["tong-quan","Tổng quan"],["ban-do","Bản đồ tư duy"],["lo-trinh","Lộ trình & đánh giá"],["tien-do","Tiến độ của tôi"]]},
  {g:"Cấp độ", items:FR.levels.map(L => [L.id, L.code + " · " + L.vi])},
  {g:"Kiến thức ngôn ngữ", items:[["ngu-phap","Ngữ pháp"],["tu-vung","Từ vựng"],["phat-am","Phát âm"],["tu-duy","Tư duy ngôn ngữ"]]},
  {g:"Kỹ năng & kinh nghiệm", items:[["ky-nang","Bốn kỹ năng"],["kinh-nghiem","Kinh nghiệm thực chiến"]]},
  {g:"Thi & luyện tập", items:[["delf-dalf","DELF / DALF"],["luyen-tap","Phòng luyện tập"]]},
  {g:"Tra cứu", items:[["thu-vien","Thư viện tài nguyên"]]}
];
const VIEWS = {};
let current = "tong-quan";
const UI = Object.assign({mm:"level", gLv:"all", gCat:"all", iCat:"all", iLv:"all", rLv:"all", rSk:"all", rType:"all", rCost:"all", rQ:"", exam:"delf-b2", skill:"co", pLv:"all", pKind:"all", pMode:"quiz", rmPhase:"A1", dLv:"A1", readLv:"A1"}, lsGet("carnet-ui", {}));
const saveUI = () => lsSet("carnet-ui", UI);
const SAFE = new Set(["tong-quan","ban-do","lo-trinh","a1","a2","b1","b2","c1","c2","ngu-phap","tu-vung","phat-am","tu-duy","kinh-nghiem","thu-vien"]);

function renderNav() {
  $("#nav").innerHTML = NAV.map(g => '<div class="nav-g"><p class="nav-h">' + esc(g.g) + "</p>" + g.items.map(it => {
    const L = LEVEL_BY_CODE[it[1].slice(0, 2)];
    const dot = L && L.id === it[0] ? '<span class="nav-dot" style="--lc:' + lvVar(L.code) + '"></span>' : "";
    return '<a href="#' + it[0] + '" class="nav-a" data-view="' + it[0] + '">' + dot + "<span>" + esc(it[1]) + "</span></a>";
  }).join("") + "</div>").join("");
}
function markNav() { $$(".nav-a").forEach(a => a.setAttribute("aria-current", a.dataset.view === current ? "page" : "false")); }
function route() {
  const h = decodeURIComponent((location.hash || "").slice(1));
  if (!h) { show("tong-quan"); return; }
  if (VIEWS[h]) { closeDrawer(true); show(h); return; }
  if (ITEMS[h]) {
    const it = ITEMS[h];
    let v = KIND[it.kind].view; if (!v) v = (it.kind === "skill" ? it.d.L.id : it.d.id);
    if (it.kind === "exam") UI.exam = h;
    if (current !== v || !$("#view").dataset.rendered) show(v);
    openDrawer(h); return;
  }
  show("tong-quan");
}
function show(v) {
  current = v; const main = $("#view");
  main.innerHTML = VIEWS[v]();
  main.dataset.rendered = v;
  markNav(); paint();
  if (VIEWS[v].after) VIEWS[v].after();
  document.title = "Carnet de français";
  closeNav();
  window.scrollTo(0, 0);
}
function rerender() {
  const y = window.scrollY; const main = $("#view");
  const ae = document.activeElement; const fk = ae && main.contains(ae) ? (ae.dataset.cando ? '[data-cando="' + ae.dataset.cando + '"]' : (ae.dataset.act && ae.dataset.id ? '[data-act="' + ae.dataset.act + '"][data-id="' + ae.dataset.id + '"]' : (ae.dataset.act && ae.dataset.path ? '[data-path="' + ae.dataset.path + '"]' : null))) : null;
  main.innerHTML = VIEWS[current](); markNav(); paint(); if (VIEWS[current].after) VIEWS[current].after();
  window.scrollTo(0, y);
  if (fk) { const el = $(fk, main); if (el) el.focus({preventScroll:true}); }
}
function afterChange(remote) {
  paint();
  const ae = document.activeElement;
  const busy = ae && $("#view").contains(ae) && (ae.tagName === "TEXTAREA" || ae.tagName === "SELECT" || (ae.tagName === "INPUT" && !/checkbox|radio|range/.test(ae.type)));
  if (SAFE.has(current) && !busy) rerender();
  if (drawerId) paintDrawer();
  if (remote && current === "tien-do" && !busy) rerender();
}
function paint() {
  $$("[data-st]").forEach(el => { const id = el.dataset.st; el.classList.toggle("is-done", Store.isDone(id)); el.classList.toggle("is-review", Store.isReview(id)); });
  $$("input[data-cando]").forEach(el => { el.checked = !!Store.s.cando[el.dataset.cando]; });
  let all = 0, done = 0; TRACKED.forEach(id => { all++; if (Store.isDone(id)) done++; });
  const cd = Object.keys(Store.s.cando).length;
  const p = pct(done + cd, all + CANDO_KEYS.length);
  const ring = $("#ring"); if (ring) { ring.style.setProperty("--p", p); $("#ring-n").textContent = p + "%"; }
}
function openNav() { document.body.classList.add("nav-open"); }
function closeNav() { document.body.classList.remove("nav-open"); }

/* ---------- Sections ---------- */
function exHTML(e) {
  return '<div class="ex">' + sayBtn(e[0]) + '<div class="ex-t">' + '<p class="ex-fr">' + frSpan(e[0]) + "</p>" + '<p class="ex-vi">' + md(e[1]) + "</p></div>" + (e[2] ? '<span class="reg ' + regClass(e[2]) + '">' + esc(e[2]) + "</span>" : "") + "</div>";
}
function sectionHTML(s) {
  let h = s.h ? "<h3>" + esc(s.h) + "</h3>" : "";
  if (s.p) h += "<p>" + md(s.p) + "</p>";
  if (s.ul) h += '<ul class="bul">' + s.ul.map(x => "<li>" + md(x) + "</li>").join("") + "</ul>";
  if (s.ex) h += '<div class="exs">' + s.ex.map(exHTML).join("") + "</div>";
  if (s.err) h += '<div class="errs">' + s.err.map(e => '<div class="err"><p class="err-w"><s lang="fr">' + typo(esc(e[0])) + '</s></p><p class="err-r">' + I.arrow + frSpan(e[1]) + "</p>" + (e[2] ? '<p class="err-why">' + md(e[2]) + "</p>" : "") + "</div>").join("") + "</div>";
  if (s.nat) h += '<div class="tbl-wrap"><table class="tbl nat"><thead><tr><th>Sách vở</th><th>Đời thường</th><th>Văn phong</th></tr></thead><tbody>' + s.nat.map(n => "<tr><td>" + frSpan(n[0]) + "</td><td>" + frSpan(n[1]) + (n[3] ? '<span class="note">' + md(n[3]) + "</span>" : "") + '</td><td><span class="reg ' + regClass(n[2]) + '">' + esc(n[2]) + "</span></td></tr>").join("") + "</tbody></table></div>";
  if (s.tb) h += '<div class="tbl-wrap"><table class="tbl"><thead><tr>' + s.tb.h.map(x => "<th>" + md(x) + "</th>").join("") + "</tr></thead><tbody>" + s.tb.r.map(r => "<tr>" + r.map(c => "<td>" + md(c) + "</td>").join("") + "</tr>").join("") + "</tbody></table></div>";
  if (s.tip) h += '<aside class="tip"><strong>Mẹo</strong> ' + md(s.tip) + "</aside>";
  if (s.ipa) h += ipaHTML();
  return '<section class="sec">' + h + "</section>";
}
function ipaHTML() {
  const groups = {}; FR.ipa.forEach(r => (groups[r[1]] = groups[r[1]] || []).push(r));
  return Object.keys(groups).map(g => "<h4>" + esc(g) + '</h4><div class="tbl-wrap"><table class="tbl ipa"><thead><tr><th>Âm</th><th>Ví dụ (bấm để nghe)</th><th>Cách viết</th><th>Ghi chú cho người Việt</th></tr></thead><tbody>' + groups[g].map(r => '<tr><td class="ipa-s">/' + esc(r[0]) + "/</td><td>" + r[2].split(",").map(w => frSpan(w.trim().replace(/\s*\(.*\)$/, ""))).join(", ") + "</td><td>" + esc(r[3]) + "</td><td>" + md(r[4]) + "</td></tr>").join("") + "</tbody></table></div>").join("");
}

/* ---------- Quiz ---------- */
function quizHTML(qid, opts) {
  const e = QB[qid]; if (!e) return ""; const q = e.q; opts = opts || {};
  const prev = Store.s.quiz[qid];
  const head = '<div class="q-meta">' + lvChips([e.lv]) + '<span class="q-topic">' + esc(KIND[e.kind].label) + " · " + esc(e.mod.vi) + "</span>" + (prev && !opts.test ? '<span class="q-prev ' + (prev.last ? "ok" : "no") + '">' + (prev.last ? "Lần trước: đúng" : "Lần trước: sai") + "</span>" : "") + "</div>";
  let body = '<p class="q-q">' + qText(q.q) + "</p>";
  if (q.k === "mcq") body += '<div class="q-opts">' + q.o.map((o, i) => '<button class="q-opt" data-act="q-opt" data-i="' + i + '">' + qText(o) + "</button>").join("") + "</div>";
  else body += '<div class="q-fill"><label class="sr" for="in-' + qid + '">Đáp án</label><input id="in-' + qid + '" class="q-in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ đáp án…"><button class="btn sm" data-act="q-check">Kiểm tra</button></div>';
  return '<div class="quiz" data-qid="' + qid + '"' + (opts.test ? ' data-test="1"' : "") + ">" + head + body + '<div class="q-fb" hidden></div></div>';
}
const VI_RE = /[ăđơưạảãấầẩẫậắằẳẵặẹẻẽếềểễệỉĩịọỏõốồổỗộớờởỡợụủũứừửữựỳỵỷỹýíìóòú]/i;
function qText(s) {
  if (VI_RE.test(s)) return md(String(s).replace(/«\s*([^»]+?)\s*»/g, "[[« $1 »]]"));
  return '<span class="fr" lang="fr">' + typo(esc(s)) + "</span>";
}
function itemLabel(id) {
  const it = ITEMS[id]; if (!it) return id;
  if (it.kind === "skill") return FR.skillNames[it.d.k] + " " + it.lv;
  if (it.kind === "exam") return it.d.code;
  if (it.kind === "gate") return it.d.code;
  return it.d.t;
}
function startTest(lv) {
  let ids = Object.keys(QB).filter(id => QB[id].lv === lv);
  if (ids.length < 12) ids = ids.concat(shuffle(Object.keys(QB).filter(id => QB[id].lv !== lv && QB[id].lvs.indexOf(lv) >= 0)).slice(0, 12 - ids.length));
  Test.active = true; Test.lv = lv; Test.ids = shuffle(ids).slice(0, 12); Test.answers = {};
}
const normAns = s => String(s || "").replace(/[’`]/g, "'").replace(/\s+/g, " ").replace(/[.!?;:]+$/, "").trim().toLowerCase();
function answerQuiz(box, given) {
  const qid = box.dataset.qid, e = QB[qid]; if (!e || box.classList.contains("answered")) return;
  const q = e.q; let ok;
  if (q.k === "mcq") { ok = Number(given) === q.a; $$(".q-opt", box).forEach((b, i) => { b.disabled = true; if (i === q.a) b.classList.add("right"); if (i === Number(given) && !ok) b.classList.add("wrongopt"); }); }
  else { const v = normAns(given); ok = q.a.some(a => normAns(a) === v); const inp = $(".q-in", box); inp.disabled = true; inp.classList.add(ok ? "right" : "wrongopt"); $(".q-fill .btn", box).disabled = true; }
  box.classList.add("answered", ok ? "is-ok" : "is-no");
  const fb = $(".q-fb", box); fb.hidden = false;
  fb.innerHTML = '<strong>' + (ok ? "Chính xác." : "Chưa đúng.") + "</strong> " + (q.k === "fill" && !ok ? "Đáp án: " + frSpan(q.a[0]) + ". " : "") + md(q.w || "") + ' <button class="link" data-act="open" data-id="' + e.mod.id + '">Xem bài</button>';
  Store.quiz(qid, ok);
  if (box.dataset.test && Test.active) { Test.answers[qid] = ok; paintTest(); }
}

/* ---------- Drawer ---------- */
let drawerId = null;
function openDrawer(id) {
  const it = ITEMS[id]; if (!it) return;
  drawerId = id; const d = $("#drawer");
  $("#dw-body").innerHTML = drawerBody(id);
  d.hidden = false; document.body.classList.add("dw-open");
  requestAnimationFrame(() => d.classList.add("open"));
  paintDrawer(); paint();
  $("#dw-body").scrollTop = 0;
  setTimeout(() => { const c = $("#dw-close"); if (c) c.focus({preventScroll:true}); }, 50);
}
function closeDrawer(silent) {
  if (!drawerId) return; drawerId = null;
  const d = $("#drawer"); d.classList.remove("open"); document.body.classList.remove("dw-open");
  setTimeout(() => { if (!drawerId) d.hidden = true; }, 220);
  if (!silent && ITEMS[decodeURIComponent(location.hash.slice(1))]) { history.replaceState(null, "", "#" + current); }
}
function paintDrawer() {
  if (!drawerId) return; const id = drawerId;
  const done = Store.isDone(id), rev = Store.isReview(id);
  const b1 = $("#dw-done"), b2 = $("#dw-review");
  const it = ITEMS[id];
  b1.hidden = it.kind === "gate"; b2.hidden = it.kind === "gate";
  b1.setAttribute("aria-pressed", String(done)); b1.innerHTML = I.check + "<span>" + (done ? "Đã học xong" : "Đánh dấu đã học") + "</span>";
  b2.setAttribute("aria-pressed", String(rev)); b2.innerHTML = I.flag + "<span>" + (rev ? "Đang cần ôn" : "Cần ôn lại") + "</span>";
  $$("#dw-body input[data-cando]").forEach(el => { el.checked = !!Store.s.cando[el.dataset.cando]; });
  const sib = siblings(id); const i = sib.indexOf(id);
  $("#dw-prev").disabled = i <= 0; $("#dw-next").disabled = i < 0 || i >= sib.length - 1;
}
function siblings(id) {
  const it = ITEMS[id]; if (!it) return [];
  if (it.kind === "skill") return TRACKED.filter(x => ITEMS[x].kind === "skill");
  if (it.kind === "gate") return FR.levels.map(L => "gate-" + L.id);
  return (KIND[it.kind].list || []).map(d => d.id);
}
function relatedRes(lv, sks) {
  return FR.resources.filter(r => r.u && r.sk.some(s => sks.indexOf(s) >= 0) && (!lv || r.lv.indexOf(lv) >= 0)).slice(0, 4);
}
function resMini(r) { return '<a class="res-mini" href="' + esc(r.u) + '" target="_blank" rel="noopener"><span>' + esc(r.n) + "</span>" + I.ext + "</a>"; }
function drawerBody(id) {
  const it = ITEMS[id], d = it.d, k = it.kind;
  let h = '<p class="dw-kind">' + esc(KIND[k].label) + "</p>";
  if (k === "grammar" || k === "vocab" || k === "phon" || k === "think") {
    h += '<h2 class="dw-title"><span class="fr" lang="fr" data-say="' + esc(d.t) + '" tabindex="0" role="button">' + esc(d.t) + "</span></h2>" + '<p class="dw-vi">' + esc(d.vi) + "</p>" + '<div class="dw-chips">' + lvChips(d.lv) + '<span class="cat-chip">' + esc(d.cat) + "</span></div>" + '<p class="dw-sum">' + md(d.sum) + "</p>";
    h += d.s.map(sectionHTML).join("");
    if (d.q && d.q.length) h += '<section class="sec"><h3>Luyện tập nhanh</h3>' + d.q.map((_, i) => quizHTML(d.id + "-q" + i)).join("") + "</section>";
    const map = {grammar:["gr"], vocab:["vo"], phon:["ph","co"], think:["po","pe"]};
    const rel = relatedRes(d.lv[0], map[k]); if (rel.length) h += '<section class="sec"><h3>Tài liệu liên quan</h3><div class="res-minis">' + rel.map(resMini).join("") + "</div></section>";
  } else if (k === "insight") {
    h += '<h2 class="dw-title">' + esc(d.t) + "</h2>" + '<div class="dw-chips">' + lvChips(d.lv) + '<span class="cat-chip">' + esc(d.cat) + "</span></div>" + insightBody(d);
  } else if (k === "skill") {
    const L = d.L, s = L.skills[d.k];
    h += '<h2 class="dw-title">' + esc(FR.skillNames[d.k]) + " · " + L.code + '</h2><p class="dw-vi" lang="fr">' + esc(FR.skillFr[d.k]) + "</p>" + skillProgramHTML(L, d.k, true);
    const rel = relatedRes(L.code, [d.k]); if (rel.length) h += '<section class="sec"><h3>Tài liệu phù hợp</h3><div class="res-minis">' + rel.map(resMini).join("") + "</div></section>";
  } else if (k === "gate") {
    h += '<h2 class="dw-title">' + d.code + " · " + esc(d.vi) + '</h2><p class="dw-vi" lang="fr">' + esc(d.fr) + " · " + esc(d.hours) + "</p>" + gateHTML(d) + '<p><a class="btn" href="#' + d.id + '">Mở trang cấp độ ' + d.code + "</a></p>";
  } else if (k === "exam") {
    h += '<h2 class="dw-title">' + esc(d.code) + "</h2>" + examPartsTable(d) + '<p class="muted">Thời gian thi tập thể: ' + esc(d.collective) + " · Điều kiện đậu: " + esc(d.pass) + '</p><p><a class="btn" href="#delf-dalf" data-act="exam-tab" data-id="' + d.id + '">Mở chiến lược ' + esc(d.code) + "</a></p>";
  }
  return h;
}
function insightBody(d) {
  return '<div class="ins-ex">' + d.ex.map(e => '<div class="ins-pair"><p class="ins-bad"><span class="lbl">Thay vì</span>' + md(e[0]) + '</p><p class="ins-good"><span class="lbl">Hãy</span>' + md(e[1]) + "</p></div>").join("") + "</div>" + '<p class="ins-why"><strong>Vì sao.</strong> ' + md(d.why) + '</p><p class="ins-how"><strong>Áp dụng.</strong> ' + md(d.how) + "</p>";
}
function gateHTML(L) {
  const box = (t, arr, cls) => '<div class="gate ' + cls + '"><h4>' + t + "</h4><ul>" + arr.map(x => "<li>" + md(x) + "</li>").join("") + "</ul></div>";
  return '<div class="gates">' + box("Điều kiện đầu vào", L.entry, "g-in") + box("Mục tiêu đầu ra", L.exit, "g-out") + box("Tiêu chí hoàn thành", L.criteria, "g-crit") + box("Cần vững trước khi lên cấp", L.prereq, "g-pre") + "</div>";
}
function skillProgramHTML(L, k, withCando) {
  const s = L.skills[k];
  let h = '<dl class="prog"><dt>Mục tiêu</dt><dd>' + md(s.goal) + "</dd><dt>Tài liệu đầu vào</dt><dd>" + md(s.input) + "</dd><dt>Kỹ thuật</dt><dd><ul class=\"bul\">" + s.tech.map(x => "<li>" + md(x) + "</li>").join("") + "</ul></dd><dt>Nhịp luyện</dt><dd>" + md(s.routine) + "</dd></dl>";
  if (withCando) h += '<h4>Tôi làm được</h4>' + candoList(L, k);
  return h;
}
function candoList(L, k) {
  return '<ul class="cando">' + L.cando[k].map((x, i) => { const key = L.id + "-" + k + "-" + i; return '<li><label><input type="checkbox" data-cando="' + key + '"' + (Store.s.cando[key] ? " checked" : "") + "><span>" + md(x) + "</span></label></li>"; }).join("") + "</ul>";
}

/* ---------- Mindmap ---------- */
const mmOpen = new Set(lsGet("carnet-mm", ["r", "r.0", "r.1"]));
function leafOf(d, kind) { return {label:d.t, id:d.id, lv:(d.lv && d.lv[0]) || null, kind:kind}; }
function treeByLevel() {
  return {label:"Tiếng Pháp A1 → C2", sub:"6 cấp độ · 4 kỹ năng", children:FR.levels.map(L => {
    const by = list => list.filter(d => d.lv[0] === L.code);
    const ex = EXAM_BY_LV[L.code];
    const br = [
      {label:"Đầu vào · Đầu ra", id:"gate-" + L.id, lv:L.code},
      {label:"Ngữ pháp", children:by(FR.grammar).map(d => leafOf(d, "grammar"))},
      {label:"Từ vựng", children:by(FR.vocab).map(d => leafOf(d, "vocab"))},
      {label:"Phát âm", children:by(FR.phon).map(d => leafOf(d, "phon"))},
      {label:"Tư duy ngôn ngữ", children:by(FR.think).map(d => leafOf(d, "think"))},
      {label:"Bốn kỹ năng", children:SK.map(k => ({label:FR.skillNames[k] + " — " + FR.skillFr[k], id:"sk-" + L.id + "-" + k, lv:L.code}))},
      {label:"Kinh nghiệm thực chiến", children:by(FR.insights).map(d => leafOf(d, "insight"))},
      ex ? {label:ex.code, id:ex.id, lv:L.code} : null
    ].filter(b => b && (!b.children || b.children.length));
    return {label:L.code + " · " + L.vi, sub:L.fr + " · " + L.hours, lv:L.code, view:L.id, children:br};
  })};
}
function treeByAxis() {
  const byCat = (list, cats, kind) => cats.map(c => ({label:c, children:list.filter(d => d.cat === c).sort((a, b) => LV.indexOf(a.lv[0]) - LV.indexOf(b.lv[0])).map(d => leafOf(d, kind))})).filter(b => b.children.length);
  return {label:"Hệ thống tiếng Pháp", sub:"theo trục kiến thức", children:[
    {label:"Ngữ pháp", sub:FR.grammar.length + " module", children:byCat(FR.grammar, FR.grammarCats, "grammar")},
    {label:"Từ vựng", sub:FR.vocab.length + " module", children:byCat(FR.vocab, FR.vocabCats, "vocab")},
    {label:"Phát âm", sub:FR.phon.length + " module", children:byCat(FR.phon, FR.phonCats, "phon")},
    {label:"Tư duy ngôn ngữ", sub:FR.think.length + " module", children:byCat(FR.think, FR.thinkCats, "think")},
    {label:"Bốn kỹ năng", children:SK.map(k => ({label:FR.skillNames[k], sub:FR.skillFr[k], children:FR.levels.map(L => ({label:L.code + " — " + L.skills[k].goal, id:"sk-" + L.id + "-" + k, lv:L.code}))}))},
    {label:"Kinh nghiệm thực chiến", sub:FR.insights.length + " bài", children:byCat(FR.insights, FR.insightCats, "insight")},
    {label:"DELF / DALF", children:FR.exams.map(e => ({label:e.code, id:e.id, lv:e.lv}))}
  ]};
}
function leafIds(n) { if (n.id) return [n.id]; return (n.children || []).reduce((a, c) => a.concat(leafIds(c)), []); }
function nodeHTML(n, path, depth) {
  const hasKids = !!(n.children && n.children.length);
  const open = hasKids && mmOpen.has(path);
  const style = n.lv ? ' style="--lc:' + lvVar(n.lv) + '"' : "";
  let inner;
  if (hasKids) {
    const ids = leafIds(n).filter(id => ITEMS[id] && ITEMS[id].kind !== "gate");
    const dn = ids.filter(id => Store.isDone(id)).length;
    inner = '<button class="mm-node mm-branch d' + Math.min(depth, 3) + (n.lv ? " has-lv" : "") + '" data-act="mm" data-path="' + path + '" aria-expanded="' + open + '"' + style + '><span class="mm-tw" aria-hidden="true"></span><span class="mm-l">' + esc(n.label) + "</span>" + (n.sub ? '<span class="mm-sub">' + esc(n.sub) + "</span>" : "") + (ids.length ? '<span class="mm-c">' + dn + "/" + ids.length + "</span>" : "") + "</button>";
  } else {
    const it = ITEMS[n.id];
    const isFr = it && (it.kind === "grammar" || it.kind === "vocab" || it.kind === "phon" || it.kind === "think");
    inner = '<button class="mm-node mm-leaf' + (n.lv ? " has-lv" : "") + '" data-act="open" data-id="' + n.id + '" data-st="' + n.id + '"' + style + '><span class="mm-ck" aria-hidden="true">' + I.check + '</span><span class="mm-l"' + (isFr ? ' lang="fr"' : "") + ">" + esc(n.label) + "</span>" + (n.lv && depth > 1 ? '<span class="mm-lv">' + n.lv + "</span>" : "") + "</button>";
  }
  const kids = hasKids && open ? '<ul class="mm-ul">' + n.children.map((c, i) => "<li>" + nodeHTML(c, path + "." + i, depth + 1) + "</li>").join("") + "</ul>" : "";
  return '<div class="mm-row">' + inner + kids + "</div>";
}

/* ---------- Views ---------- */
VIEWS["tong-quan"] = function () {
  const st = standing();
  const ladder = FR.levels.map((L, i) => { const p = levelProgress(L).p; return '<a class="step" href="#' + L.id + '" style="--lc:' + lvVar(L.code) + ";--h:" + (34 + i * 13) + '%"><span class="step-bar"><span class="step-fill" style="height:' + p + '%"></span></span><span class="step-code">' + L.code + '</span><span class="step-fr" lang="fr">' + esc(L.fr) + '</span><span class="step-vi">' + esc(L.vi) + '</span><span class="step-h">' + esc(L.hours) + "</span></a>"; }).join("");
  return '<header class="hero seyes"><div class="hero-in"><p class="eyebrow">Hệ thống tự học tiếng Pháp toàn diện</p><h1><span lang="fr">Carnet de français</span></h1><p class="lead">Từ A1 đến C2 — ngữ pháp, từ vựng, phát âm, tư duy ngôn ngữ, bốn kỹ năng và chiến lược DELF/DALF, tổ chức như một chương trình học dài hạn. Bấm vào bất kỳ câu tiếng Pháp nào để nghe.</p><div class="hero-act"><a class="btn" href="#' + st.working.id + '">Tiếp tục ở ' + st.working.code + " " + I.arrow + '</a><a class="btn ghost" href="#ban-do">Xem bản đồ tư duy</a></div></div></header>' +
  '<section class="block"><div class="block-h"><h2>Thang cấp độ</h2><p class="muted">Chiều cao cột = độ khó tương đối; phần tô = tiến độ của bạn. Giờ học là giờ tích lũy ước tính.</p></div><div class="ladder">' + ladder + "</div></section>" +
  '<section class="block"><div class="block-h"><h2>Bốn trụ kiến thức nuôi bốn kỹ năng</h2><p class="muted">Kiến thức ngôn ngữ không phải mục tiêu — nó là nguyên liệu. Mỗi đường nối là quan hệ “nuôi dưỡng” chính.</p></div>' + relationSVG() + "</section>" +
  '<section class="block"><div class="block-h"><h2>Bắt đầu từ đâu?</h2></div><div class="cards3">' +
   '<a class="card" href="#a1"><h3>Tôi mới bắt đầu</h3><p>Đi theo cấp A1: học bảng IPA và các bẫy phát âm của người Việt trước, rồi mới đến ngữ pháp nền.</p><span class="card-go">Mở A1 ' + I.arrow + "</span></a>" +
   '<a class="card" href="#luyen-tap"><h3>Tôi đã học một thời gian</h3><p>Làm bài kiểm tra cấp độ trong Phòng luyện tập, đánh dấu các mục “Tôi làm được”, rồi để trang Tiến độ chỉ ra chỗ thiếu.</p><span class="card-go">Kiểm tra trình độ ' + I.arrow + "</span></a>" +
   '<a class="card" href="#delf-dalf"><h3>Tôi sắp thi DELF / DALF</h3><p>Cấu trúc đề đã đối chiếu với trang chính thức, chiến thuật từng phần, bài mẫu có phân tích và bảng tự chấm.</p><span class="card-go">Mở chiến lược thi ' + I.arrow + "</span></a>" +
  "</div></section>" +
  '<section class="block"><div class="block-h"><h2>Cách dùng hệ thống này</h2></div><ul class="howto"><li><strong>Đánh dấu</strong> mỗi module là “đã học” hoặc “cần ôn” — tiến độ được lưu' + (Store.status === "cloud" ? " và đồng bộ với tài khoản của bạn" : " trên thiết bị này") + ".</li><li><strong>Tìm nhanh</strong> mọi thứ bằng ô tìm kiếm (phím <kbd>/</kbd>).</li><li><strong>Nghe</strong>: bấm vào chữ tiếng Pháp hoặc nút loa; chọn tốc độ Chậm ở thanh trên cùng.</li><li><strong>Mỗi tuần</strong>: làm 10–15 câu trong Phòng luyện tập và xem trang Tiến độ để biết còn thiếu gì.</li></ul></section>";
};
function relationSVG() {
  const L = [["Ngữ pháp","grammar","ngu-phap"],["Từ vựng","vocab","tu-vung"],["Phát âm","phon","phat-am"],["Tư duy","think","tu-duy"]];
  const R = [["Nghe","co"],["Nói","po"],["Đọc","ce"],["Viết","pe"]];
  const links = [[0,2,1],[0,0,1],[3,2,1],[3,0,1],[0,3,3],[0,1,3],[1,0,3],[1,1,3],[1,2,3],[1,3,3],[2,0,3],[2,1,3],[3,1,3],[3,3,3]];
  const y = i => 40 + i * 70;
  let s = '<div class="svg-wrap"><svg class="rel" viewBox="0 0 640 320" role="img" aria-label="Sơ đồ: ngữ pháp, từ vựng, phát âm và tư duy nuôi dưỡng bốn kỹ năng nghe, nói, đọc, viết">';
  links.forEach(l => { s += '<path d="M200 ' + (y(l[0]) + 18) + " C 320 " + (y(l[0]) + 18) + ", 320 " + (y(l[1]) + 18) + ", 440 " + (y(l[1]) + 18) + '" class="rel-l w' + l[2] + '"/>'; });
  L.forEach((n, i) => { s += '<a href="#' + n[2] + '"><rect x="20" y="' + y(i) + '" width="180" height="36" rx="6" class="rel-a"/><text x="110" y="' + (y(i) + 23) + '" text-anchor="middle" class="rel-t">' + n[0] + "</text></a>"; });
  R.forEach((n, i) => { s += '<a href="#ky-nang" data-act="skill-tab" data-k="' + n[1] + '"><rect x="440" y="' + y(i) + '" width="180" height="36" rx="18" class="rel-b"/><text x="530" y="' + (y(i) + 23) + '" text-anchor="middle" class="rel-t">' + n[0] + "</text></a>"; });
  s += '</svg></div><p class="legend"><span class="lg w3"></span>nuôi dưỡng chính <span class="lg w1"></span>hỗ trợ</p>';
  return s;
}

VIEWS["ban-do"] = function () {
  const tree = UI.mm === "axis" ? treeByAxis() : treeByLevel();
  return '<header class="vh"><p class="eyebrow">Cấu trúc tổng thể</p><h1>Bản đồ tư duy</h1><p class="lead">Mở từng nhánh để thấy lộ trình, kiến thức và kỹ năng của mỗi cấp độ. Bấm vào một mục lá để xem giải thích, ví dụ, bài tập và tài liệu. Dấu tích = đã học.</p></header>' +
  '<div class="toolbar"><div class="seg" role="group" aria-label="Cách xem"><button data-act="mm-mode" data-m="level" aria-pressed="' + (UI.mm !== "axis") + '">Theo cấp độ</button><button data-act="mm-mode" data-m="axis" aria-pressed="' + (UI.mm === "axis") + '">Theo trục kiến thức</button></div><button class="btn ghost sm" data-act="mm-all">Mở hết nhánh lớn</button><button class="btn ghost sm" data-act="mm-none">Thu gọn</button></div>' +
  '<div class="mm-wrap"><div class="mm">' + nodeHTML(tree, "r", 0) + "</div></div>";
};

function levelView(L) {
  return function () {
    const lp = levelProgress(L); const ex = EXAM_BY_LV[L.code]; const ph = FR.roadmap.phases.find(p => p.lv === L.code);
    const know = (title, list, kind) => { const items = list.filter(d => d.lv.indexOf(L.code) >= 0); if (!items.length) return ""; return '<div class="know"><h4>' + title + '</h4><div class="chips">' + items.map(d => '<button class="mchip" data-act="open" data-id="' + d.id + '" data-st="' + d.id + '">' + '<span class="mchip-ck">' + I.check + "</span>" + '<span' + (kind !== "insight" ? ' lang="fr"' : "") + ">" + esc(d.t) + "</span>" + (d.lv[0] !== L.code ? '<span class="mchip-lv">' + d.lv[0] + "</span>" : "") + "</button>").join("") + "</div></div>"; };
    return '<header class="lvh" style="--lc:' + lvVar(L.code) + '"><div class="lvh-code">' + L.code + '</div><div class="lvh-t"><p class="eyebrow" lang="fr">' + esc(L.fr) + '</p><h1>' + esc(L.vi) + '</h1><p class="lead">' + md(L.sum) + '</p><p class="lvh-meta"><span>' + esc(L.hours) + " tích lũy</span><span>" + esc(L.months) + "</span>" + (ph ? "<span>" + esc(ph.weekly) + "</span>" : "") + '</p><div class="bar" aria-label="Tiến độ ' + L.code + '"><span style="width:' + lp.p + '%"></span></div><p class="muted small">' + lp.doneItems + "/" + lp.items + " mục học · " + lp.doneCando + "/" + lp.cando + " năng lực · " + lp.p + "%</p></div></header>" +
    '<section class="block">' + gateHTML(L) + "</section>" +
    '<section class="block"><div class="block-h"><h2>Tôi làm được</h2><p class="muted">Tự đánh giá trung thực. ≥ 80% là một điều kiện để lên cấp.</p></div><div class="cando-grid">' + SK.map(k => '<div class="cando-col"><h4>' + FR.skillNames[k] + ' <span class="muted" lang="fr">' + esc(FR.skillFr[k]) + "</span></h4>" + candoList(L, k) + "</div>").join("") + "</div></section>" +
    '<section class="block"><div class="block-h"><h2>Kiến thức của cấp độ</h2><p class="muted">Gồm cả các module bắt đầu ở cấp thấp hơn và tiếp tục ở cấp này (có nhãn cấp).</p></div>' + know("Ngữ pháp", FR.grammar, "grammar") + know("Từ vựng", FR.vocab, "vocab") + know("Phát âm", FR.phon, "phon") + know("Tư duy ngôn ngữ", FR.think, "think") + know("Kinh nghiệm thực chiến", FR.insights, "insight") + "</section>" +
    '<section class="block"><div class="block-h"><h2>Chương trình bốn kỹ năng</h2></div><div class="skill-grid">' + SK.map(k => '<article class="skill-card" data-st="sk-' + L.id + "-" + k + '"><h3>' + FR.skillNames[k] + '<span class="done-dot">' + I.check + '</span></h3><p class="muted small" lang="fr">' + esc(FR.skillFr[k]) + "</p>" + skillProgramHTML(L, k, false) + '<button class="btn ghost sm" data-act="open" data-id="sk-' + L.id + "-" + k + '">Chi tiết & đánh dấu</button></article>').join("") + "</div></section>" +
    (ph ? '<section class="block"><div class="block-h"><h2>Lộ trình ' + L.code + '</h2><p class="muted">' + esc(ph.dur) + " · " + esc(ph.weekly) + '</p></div><ol class="months">' + ph.months.map(m => "<li><strong>" + esc(m[0]) + "</strong> " + md(m[1]) + "</li>").join("") + '</ol><p><strong>Dự án ứng dụng:</strong></p><ul class="bul">' + ph.projects.map(x => "<li>" + md(x) + "</li>").join("") + "</ul></section>" : "") +
    '<section class="block cta-row"><a class="btn" href="#luyen-tap" data-act="test-level" data-lv="' + L.code + '">Làm bài kiểm tra ' + L.code + "</a>" + (ex ? '<a class="btn ghost" href="#delf-dalf" data-act="exam-tab" data-id="' + ex.id + '">Chiến lược ' + esc(ex.code) + "</a>" : "") + "</section>";
  };
}
FR.levels.forEach(L => { VIEWS[L.id] = levelView(L); });

function knowledgeView(kind, title, eyebrow, lead, extra) {
  return function () {
    const K = KIND[kind];
    const list = K.list.filter(d => (UI.gLv === "all" || d.lv.indexOf(UI.gLv) >= 0) && (UI.gCat === "all" || d.cat === UI.gCat || K.cats.indexOf(UI.gCat) < 0));
    const cats = K.cats.filter(c => list.some(d => d.cat === c));
    const lvF = '<div class="filters"><div class="seg" role="group" aria-label="Lọc cấp độ"><button data-act="f" data-f="gLv" data-v="all" aria-pressed="' + (UI.gLv === "all") + '">Tất cả</button>' + LV.map(c => '<button data-act="f" data-f="gLv" data-v="' + c + '" aria-pressed="' + (UI.gLv === c) + '" style="--lc:' + lvVar(c) + '">' + c + "</button>").join("") + "</div></div>";
    const card = d => '<button class="mcard" data-act="open" data-id="' + d.id + '" data-st="' + d.id + '"><span class="mcard-top">' + lvChips(d.lv) + '<span class="mcard-ck">' + I.check + '</span></span><span class="mcard-t" lang="fr">' + esc(d.t) + '</span><span class="mcard-vi">' + esc(d.vi) + '</span><span class="mcard-s">' + md(d.sum) + "</span></button>";
    return '<header class="vh"><p class="eyebrow">' + eyebrow + "</p><h1>" + title + '</h1><p class="lead">' + lead + "</p></header>" + (extra ? extra() : "") + lvF +
      cats.map(c => '<section class="block"><h2 class="cat-h">' + esc(c) + ' <span class="muted">' + list.filter(d => d.cat === c).length + '</span></h2><div class="mgrid">' + list.filter(d => d.cat === c).map(card).join("") + "</div></section>").join("") + (list.length ? "" : '<p class="empty">Không có module nào ở cấp độ này.</p>');
  };
}
VIEWS["ngu-phap"] = knowledgeView("grammar", "Ngữ pháp", "Grammaire", "Từ cấu trúc cơ bản đến cú pháp học thuật. Mỗi module giải thích <strong>bản chất và logic</strong>, có ví dụ Pháp – Việt, lỗi thường gặp, khác biệt sách vở / đời thường và bài tập có đáp án giải thích.");
VIEWS["tu-vung"] = knowledgeView("vocab", "Từ vựng", "Vocabulaire", "Từ vựng theo chủ đề và ngữ cảnh, collocations, thành ngữ, tiếng lóng, sắc thái đồng nghĩa, cấu tạo từ và từ vựng học thuật — luôn có nhãn văn phong.");
VIEWS["phat-am"] = knowledgeView("phon", "Phát âm", "Phonétique", "Bảng IPA, nguyên âm, phụ âm, âm mũi, nối âm, ngữ điệu và tiếng Pháp nói thật. Bấm vào từ hoặc câu để nghe; dùng Phòng đọc to để kiểm tra phát âm.", () => '<div class="cta-row"><button class="btn" data-act="open" data-id="p-ipa">Mở bảng IPA đầy đủ</button><a class="btn ghost" href="#luyen-tap" data-act="pmode" data-m="read">Phòng đọc to</a><a class="btn ghost" href="#luyen-tap" data-act="pmode" data-m="dictee">Nghe – chép chính tả</a></div>');
VIEWS["tu-duy"] = knowledgeView("think", "Tư duy ngôn ngữ", "Pensée linguistique", "Cách người Pháp tổ chức ý, cách nghĩ thẳng bằng tiếng Pháp thay vì dịch từ tiếng Việt, khác biệt văn hóa giao tiếp và cách điều chỉnh lời nói theo người nghe.");

const SKILL_GUIDE = {
  co:{t:"Nghe hiểu", fr:"Compréhension de l’oral", pts:["**Nghe chủ động**: trước khi nghe, viết ra 3 câu hỏi bạn muốn được trả lời; sau khi nghe, tóm tắt 30 giây.","**Nghe chi tiết**: chép chính tả đoạn 30 giây, nghe lặp đến khi hiểu từng từ.","**Nghe suy luận**: thái độ, hàm ý, mỉa mai qua ngữ điệu và từ tình thái.","**Nghe rộng** mỗi ngày: podcast, radio, phim — hiểu 80–95% là mức lý tưởng.","**Giọng vùng miền và khẩu ngữ**: từ B2 nghe chủ động Québec, Bỉ, Thụy Sĩ, châu Phi; học các dạng nói rút gọn ([[chais pas]], [[y a]])."], link:"p-oral-reel"},
  po:{t:"Nói", fr:"Production orale", pts:["**Phản xạ**: khối câu + kỹ thuật 4/3/2 + self-talk mỗi ngày; không học thuộc hội thoại.","**Theo cấp**: hội thoại đời thường (A) → thảo luận (B1) → tranh luận, thuyết trình (B2–C1) → tranh luận học thuật (C2).","**Lập luận và phản biện**: nhắc lại ý đối phương → nhượng bộ → phản bác → đề xuất.","**Ngữ điệu**: nhóm nhịp, nhấn cuối nhóm, ngữ điệu cảm xúc; tắt thanh điệu tiếng Việt.","**Không dịch trong đầu**: đi từ tình huống đến câu, diễn đạt vòng khi thiếu từ."], link:"t-direct"},
  ce:{t:"Đọc hiểu", fr:"Compréhension des écrits", pts:["**Ba kiểu đọc**: lướt (nắm ý), tìm (thông tin cụ thể), phân tích (lập luận, giọng điệu).","**Hàm ý và quan điểm**: tìm từ tình thái, động từ dẫn (prétendre ≠ affirmer), ẩn dụ, mỉa mai.","**Đọc rộng** (văn bản dễ, nhiều) xen **đọc sâu** (văn bản khó, ngắn).","**C1–C2**: tóm tắt mỗi đoạn một dòng, vẽ sơ đồ lập luận, đọc văn học nhiều thời kỳ."], link:"t-nuance"},
  pe:{t:"Viết", fr:"Production écrite", pts:["**Từ câu đến văn bản**: câu đúng → đoạn có một ý chính → bài có bố cục → văn bản chuyên nghiệp.","**Thể loại**: email, thư, báo cáo, bài nghị luận, synthèse, essai, éditorial — mỗi loại có quy ước riêng.","**Lập luận**: luận điểm – luận cứ – ví dụ; từ nối đa dạng; nhượng bộ trước khi phản bác.","**Văn phong**: học thuật, trang trọng, sáng tạo — không trộn lẫn.","**Quy trình**: dàn ý → viết → soát theo 5 tiêu chí → viết lại sau một tuần."], link:"g-connecteurs"}
};
const WRITING_FIXES = [
  ["Dans cette société moderne d’aujourd’hui…","Aujourd’hui… / Dans nos sociétés contemporaines…","Thừa ý, sáo rỗng."],
  ["Il y a beaucoup de gens qui pensent que…","Nombreux sont ceux qui pensent que…","Gọn và trang trọng hơn."],
  ["C’est une chose très importante.","C’est essentiel. / C’est un enjeu majeur.","Từ chung chung."],
  ["Selon moi, je pense que…","Selon moi, … / Je pense que…","Lặp ý."],
  ["Le problème de la pollution est un grand problème.","La pollution constitue un défi majeur.","Lặp từ, thiếu chính xác."],
  ["Premièrement… Deuxièmement… Troisièmement…","Tout d’abord… Ensuite… Enfin…","Tự nhiên hơn trong văn nghị luận."],
  ["Je suis d’accord à 100 %.","Je partage entièrement ce point de vue.","Khẩu ngữ trong văn viết."],
  ["Ça montre que c’est super important.","Cela montre à quel point c’est crucial.","Trộn văn phong nói vào văn viết."]
];
VIEWS["ky-nang"] = function () {
  const k = UI.skill, G = SKILL_GUIDE[k];
  const tabs = '<div class="tabs" role="tablist">' + SK.map(x => '<button role="tab" data-act="skill-tab" data-k="' + x + '" aria-selected="' + (x === k) + '">' + FR.skillNames[x] + "</button>").join("") + "</div>";
  const table = '<div class="tbl-wrap"><table class="tbl prog-t"><thead><tr><th>Cấp</th><th>Mục tiêu</th><th>Tài liệu</th><th>Kỹ thuật</th><th>Nhịp luyện</th><th></th></tr></thead><tbody>' + FR.levels.map(L => { const s = L.skills[k]; const id = "sk-" + L.id + "-" + k; return '<tr data-st="' + id + '"><td><span class="lv-chip" style="--lc:' + lvVar(L.code) + '">' + L.code + "</span></td><td>" + md(s.goal) + "</td><td>" + md(s.input) + '</td><td><ul class="bul">' + s.tech.map(x => "<li>" + md(x) + "</li>").join("") + "</ul></td><td>" + md(s.routine) + '</td><td><button class="tick" data-act="toggle-done" data-id="' + id + '" aria-label="Đánh dấu ' + L.code + ' đã nắm">' + I.check + "</button></td></tr>"; }).join("") + "</tbody></table></div>";
  let extra = "";
  if (k === "pe") extra = '<section class="block"><div class="block-h"><h2>Những lỗi diễn đạt khiến bài viết thiếu tự nhiên</h2></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Thay vì</th><th>Hãy viết</th><th>Vì sao</th></tr></thead><tbody>' + WRITING_FIXES.map(r => '<tr><td><s lang="fr">' + typo(esc(r[0])) + "</s></td><td>" + frSpan(r[1]) + "</td><td>" + esc(r[2]) + "</td></tr>").join("") + "</tbody></table></div></section>" + coachHTML("free");
  if (k === "po") extra = '<section class="block cta-row"><a class="btn" href="#luyen-tap" data-act="pmode" data-m="read">Phòng đọc to (nhận dạng giọng nói)</a><button class="btn ghost" data-act="open" data-id="p-shadowing">Quy trình shadowing</button><button class="btn ghost" data-act="open" data-id="i-432">Kỹ thuật 4/3/2</button></section>';
  if (k === "co") extra = '<section class="block cta-row"><a class="btn" href="#luyen-tap" data-act="pmode" data-m="dictee">Nghe – chép chính tả</a><button class="btn ghost" data-act="open" data-id="p-oral-reel">Tiếng Pháp nói thật</button><button class="btn ghost" data-act="open" data-id="p-variantes">Giọng vùng miền</button></section>';
  if (k === "ce") extra = '<section class="block cta-row"><button class="btn ghost" data-act="open" data-id="v-morphologie">Đoán nghĩa bằng cấu tạo từ</button><button class="btn ghost" data-act="open" data-id="g-modalisation">Nhận diện tình thái</button><a class="btn ghost" href="#thu-vien">Nguồn đọc theo cấp độ</a></section>';
  return '<header class="vh"><p class="eyebrow">Đào tạo chuyên sâu</p><h1>Bốn kỹ năng</h1><p class="lead">Chương trình riêng cho từng kỹ năng ở từng cấp độ: mục tiêu, tài liệu, kỹ thuật và nhịp luyện. Đánh dấu cấp độ bạn đã nắm.</p></header>' + tabs +
   '<section class="block"><div class="block-h"><h2>' + G.t + ' <span class="muted" lang="fr">' + G.fr + '</span></h2></div><ul class="principles">' + G.pts.map(x => "<li>" + md(x) + "</li>").join("") + "</ul></section>" +
   '<section class="block"><div class="block-h"><h2>Chương trình theo cấp độ</h2></div>' + table + "</section>" + extra;
};

VIEWS["kinh-nghiem"] = function () {
  const list = FR.insights.filter(d => (UI.iCat === "all" || d.cat === UI.iCat) && (UI.iLv === "all" || d.lv.indexOf(UI.iLv) >= 0));
  const catF = '<div class="filters"><div class="seg wrap" role="group" aria-label="Lọc chủ đề"><button data-act="f" data-f="iCat" data-v="all" aria-pressed="' + (UI.iCat === "all") + '">Tất cả</button>' + FR.insightCats.map(c => '<button data-act="f" data-f="iCat" data-v="' + esc(c) + '" aria-pressed="' + (UI.iCat === c) + '">' + esc(c) + "</button>").join("") + '</div><div class="seg" role="group" aria-label="Lọc cấp độ"><button data-act="f" data-f="iLv" data-v="all" aria-pressed="' + (UI.iLv === "all") + '">Mọi cấp</button>' + LV.map(c => '<button data-act="f" data-f="iLv" data-v="' + c + '" aria-pressed="' + (UI.iLv === c) + '">' + c + "</button>").join("") + "</div></div>";
  return '<header class="vh"><p class="eyebrow">Kinh nghiệm của người học lâu năm</p><h1>Kinh nghiệm thực chiến</h1><p class="lead">Những quy tắc ngầm, những lỗi nhỏ làm lộ người nước ngoài, cách người Pháp thật sự nói, và các thói quen học tạo ra khác biệt. Mỗi mục có ví dụ, lý do và cách áp dụng.</p></header>' + catF +
   '<div class="ins-grid">' + list.map(d => '<article class="ins" data-st="' + d.id + '"><div class="ins-top"><span class="cat-chip">' + esc(d.cat) + "</span>" + lvChips(d.lv.slice(0, 1)) + '<button class="tick" data-act="toggle-done" data-id="' + d.id + '" aria-label="Đánh dấu đã áp dụng">' + I.check + "</button></div><h3>" + esc(d.t) + "</h3>" + insightBody(d) + "</article>").join("") + "</div>" + (list.length ? "" : '<p class="empty">Không có mục nào phù hợp bộ lọc.</p>');
};

function examPartsTable(e) {
  return '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Phần thi</th><th>Thời lượng</th><th>Cấu trúc</th><th>Điểm</th></tr></thead><tbody>' + e.parts.map(p => '<tr><td lang="fr"><strong>' + esc(p.name) + "</strong></td><td>" + esc(p.dur) + "</td><td>" + esc(p.fmt) + '</td><td class="num">' + p.pts + "</td></tr>").join("") + "</tbody></table></div>";
}
function coachHTML(preset) {
  const exOpts = FR.exams.map(e => '<option value="' + e.id + '"' + (preset === e.id ? " selected" : "") + ">" + esc(e.code) + "</option>").join("");
  return '<section class="block coach needs-sample"><div class="block-h"><h2>Xưởng viết — nhận xét theo tiêu chí DELF/DALF</h2><p class="muted">Dán đề bài và bài viết của bạn. Claude nhận xét theo 5 tiêu chí, chỉ lỗi và gợi ý câu tự nhiên hơn. Điểm chỉ là ước lượng; lần đầu dùng, trang sẽ hỏi bạn cho phép.</p></div>' +
   '<div class="coach-f"><label for="co-lv">Cấp độ bài thi</label><select id="co-lv">' + exOpts + '</select><label for="co-task">Đề bài</label><textarea id="co-task" rows="3" placeholder="Dán đề bài (hoặc chọn một đề luyện ở trang DELF/DALF)…"></textarea><label for="co-text">Bài viết của bạn</label><textarea id="co-text" rows="10" lang="fr" spellcheck="false" placeholder="Écrivez votre texte ici…"></textarea><p class="muted small" id="co-count">0 từ</p><div class="cta-row"><button class="btn" data-act="coach-run">Nhận xét bài viết</button><button class="btn ghost" data-act="coach-stop" hidden id="co-stop">' + I.stop + ' Dừng</button></div></div><div class="coach-out" id="co-out" hidden></div></section>';
}
VIEWS["delf-dalf"] = function () {
  const e = FR.exams.find(x => x.id === UI.exam) || FR.exams[3];
  const tabs = '<div class="tabs" role="tablist">' + FR.exams.map(x => '<button role="tab" data-act="exam-tab" data-id="' + x.id + '" aria-selected="' + (x.id === e.id) + '" style="--lc:' + lvVar(x.lv) + '">' + esc(x.code) + "</button>").join("") + "</div>";
  const crit = FR.examCriteria.map(c => '<div class="rub"><div class="rub-h"><span lang="fr">' + esc(c) + '</span><output id="rv-' + norm(c).replace(/[^a-z]/g, "") + '">3</output></div><p class="muted small">' + esc(FR.examCriteriaVi[c]) + '</p><input type="range" min="0" max="5" step="1" value="3" data-rub="' + esc(c) + '" aria-label="' + esc(c) + '"></div>').join("");
  const maxPts = e.lv === "C2" ? 50 : 25;
  return '<header class="vh"><p class="eyebrow">Chiến lược chứng chỉ</p><h1>DELF / DALF</h1><p class="lead">Cấu trúc đề đã đối chiếu với trang chính thức của France Éducation international ngày ' + FR.examCheck + '. Bài mẫu và đề luyện là bài viết gốc của hệ thống này, không phải đề thi thật.</p></header>' +
   '<section class="block vs"><div class="block-h"><h2>Năng lực thi ≠ năng lực dùng tiếng Pháp</h2></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Bài thi</th><th>Đời thật</th></tr></thead><tbody>' + FR.examVsReal.map(r => "<tr><td>" + esc(r[0]) + "</td><td>" + esc(r[1]) + "</td></tr>").join("") + '</tbody></table></div><ul class="bul">' + FR.examAdvice.map(x => "<li>" + md(x) + "</li>").join("") + "</ul></section>" +
   tabs +
   '<section class="block exam-head" style="--lc:' + lvVar(e.lv) + '"><div class="exam-sum"><div><p class="eyebrow">Thi tập thể</p><p class="big">' + esc(e.collective) + '</p></div><div><p class="eyebrow">Điều kiện đậu</p><p class="big">' + esc(e.pass) + '</p></div><div class="exam-links"><a class="btn ghost sm" href="' + esc(e.src) + '" target="_blank" rel="noopener">Trang chính thức ' + I.ext + '</a><a class="btn ghost sm" href="' + esc(e.samples) + '" target="_blank" rel="noopener">Đề mẫu + audio + grille ' + I.ext + "</a></div></div>" + examPartsTable(e) + (e.lv !== "C1" && e.lv !== "C2" ? '<p class="note-box">' + esc(FR.examFormatsNote) + "</p>" : "") + "</section>" +
   '<section class="block"><div class="block-h"><h2>Từng phần thi: năng lực cần đạt, chiến thuật, bẫy mất điểm</h2></div>' + e.parts.map(p => '<details class="part"><summary><span lang="fr">' + esc(p.name) + '</span><span class="muted">' + esc(p.dur) + "</span></summary><p>" + md(p.what) + '</p><div class="two"><div><h4>Chiến thuật & phân bổ thời gian</h4><ul class="bul">' + p.strat.map(x => "<li>" + md(x) + "</li>").join("") + '</ul></div><div><h4>Lỗi mất điểm</h4><ul class="bul bad">' + p.traps.map(x => "<li>" + md(x) + "</li>").join("") + "</ul></div></div></details>").join("") +
   '<h4>Lỗi chung khiến thí sinh mất điểm</h4><ul class="bul bad">' + e.errors.map(x => "<li>" + md(x) + "</li>").join("") + "</ul></section>" +
   '<section class="block"><div class="block-h"><h2>Bài mẫu đạt điểm cao và phân tích</h2><p class="muted">' + esc(e.model.part) + '</p></div><p class="task" lang="fr">' + typo(esc(e.model.task)) + '</p><div class="model"><div class="copy seyes" lang="fr">' + e.model.text.split("\n").map(l => l ? "<p>" + typo(esc(l)) + "</p>" : '<p class="gap"></p>').join("") + '</div><aside class="model-notes"><h4>Vì sao bài này đạt điểm cao</h4><ol>' + e.model.notes.map(x => "<li>" + md(x) + "</li>").join("") + "</ol>" + sayBtn(e.model.text.slice(0, 1900), "Nghe bài mẫu") + '<span class="muted small"> Nghe bài mẫu</span></aside></div></section>' +
   '<section class="block"><div class="block-h"><h2>Đề luyện mô phỏng</h2><p class="muted">Phần Nghe và Đọc cần tài liệu âm thanh thật — dùng đề mẫu chính thức ở liên kết bên trên.</p></div><ul class="mock">' + e.mock.map(m => '<li><span class="mock-p">' + esc(m.part) + '</span><span lang="fr">' + typo(esc(m.task)) + "</span>" + (m.part === "PE" || m.part === "CPE" ? '<button class="btn ghost sm needs-sample" data-act="mock-write" data-task="' + esc(m.task) + '" data-ex="' + e.id + '">Viết & nhận xét</button>' : "") + "</li>").join("") + "</ul></section>" +
   '<section class="block"><div class="block-h"><h2>Bảng tự chấm bài viết / bài nói</h2><p class="muted">Năm tiêu chí theo các bảng chấm (grille) mới trên trang đề mẫu chính thức. Thang 0–5 dưới đây là công cụ tự đánh giá của hệ thống, không phải thang điểm chính thức.</p></div><div class="rubric">' + crit + '</div><div class="rub-total"><p>Ước lượng: <strong id="rub-score">' + Math.round(15 / 25 * maxPts) + "</strong> / " + maxPts + ' <span id="rub-band" class="muted"></span></p><div class="rub-save"><label for="rub-kind" class="sr">Loại</label><select id="rub-kind"><option>Bài viết tự chấm</option><option>Bài nói tự chấm</option></select><button class="btn sm" data-act="rub-save" data-ex="' + e.id + '">Lưu vào Tiến độ</button></div><ul class="bul" id="rub-advice"></ul></div></section>' +
   coachHTML(e.id);
};
VIEWS["delf-dalf"].after = function () { paintRubric(); };
function paintRubric() {
  const ins = $$("[data-rub]"); if (!ins.length) return;
  const e = FR.exams.find(x => x.id === UI.exam) || FR.exams[3]; const maxPts = e.lv === "C2" ? 50 : 25;
  let sum = 0; const low = [];
  ins.forEach(i => { const v = Number(i.value); sum += v; const o = $("#rv-" + norm(i.dataset.rub).replace(/[^a-z]/g, "")); if (o) o.textContent = v; if (v <= 2) low.push(i.dataset.rub); });
  const score = Math.round(sum / 25 * maxPts); $("#rub-score").textContent = score;
  const ratio = sum / 25; $("#rub-band").textContent = ratio >= .8 ? "— rất vững" : ratio >= .6 ? "— an toàn" : ratio >= .5 ? "— sát ngưỡng" : "— dưới ngưỡng";
  const tips = {"Réalisation de la tâche":"Gạch chân mọi yêu cầu của đề trước khi viết và tích từng ý khi soát.","Cohérence et cohésion":"Viết dàn ý trước; mỗi đoạn một ý; xem module Từ nối logic.","Adéquation sociolinguistique":"Xác định người nhận và chọn tu / vous, công thức chào – kết phù hợp.","Lexique":"Thay từ chung chung bằng từ chính xác; xem Collocations và Sắc thái từ đồng nghĩa.","Morphosyntaxe":"Soát riêng động từ (chia, thì, thức) và hòa hợp; ghi lỗi vào sổ lỗi."};
  $("#rub-advice").innerHTML = low.map(c => '<li><span lang="fr">' + esc(c) + "</span>: " + esc(tips[c]) + "</li>").join("");
}

VIEWS["lo-trinh"] = function () {
  const R = FR.roadmap; const ph = R.phases.find(p => p.lv === UI.rmPhase) || R.phases[0];
  const P = Store.s.profile; const est = estimatePlan(P);
  const timeline = '<div class="phases">' + R.phases.map(p => '<button class="phase" data-act="rm-phase" data-lv="' + p.lv + '" aria-pressed="' + (p.lv === ph.lv) + '" style="--lc:' + lvVar(p.lv) + '"><span class="phase-c">' + p.lv + '</span><span class="phase-d">' + esc(p.dur) + '</span><span class="alloc">' + Object.keys(R.allocLabels).map(k => '<span class="al al-' + k + '" style="width:' + p.alloc[k] + '%" title="' + esc(R.allocLabels[k]) + " " + p.alloc[k] + '%"></span>').join("") + "</span></button>").join("") + "</div>";
  const legend = '<p class="legend">' + Object.keys(R.allocLabels).map(k => '<span class="lg al-' + k + '"></span>' + esc(R.allocLabels[k])).join(" ") + "</p>";
  return '<header class="vh"><p class="eyebrow">Lộ trình học tập & hệ thống đánh giá</p><h1>Lộ trình A1 → C2</h1><p class="lead">' + esc(R.note) + "</p></header>" +
   '<section class="block plan"><div class="block-h"><h2>Kế hoạch của bạn</h2></div><div class="plan-f"><label>Trình độ đã hoàn thành<select data-prof="level">' + [["0","Mới bắt đầu"]].concat(LV.slice(0, 5).map(c => [c, "Đã xong " + c])).map(o => '<option value="' + o[0] + '"' + (P.level === o[0] ? " selected" : "") + ">" + o[1] + "</option>").join("") + '</select></label><label>Mục tiêu<select data-prof="target">' + LV.map(c => '<option value="' + c + '"' + (P.target === c ? " selected" : "") + ">" + c + "</option>").join("") + '</select></label><label>Giờ học mỗi tuần<input type="number" min="1" max="60" value="' + (P.weekly || 8) + '" data-prof="weekly"></label><label>Ngày thi dự kiến<input type="date" value="' + esc(P.exam || "") + '" data-prof="exam"></label></div><p class="plan-out" id="plan-out">' + est + "</p></section>" +
   '<section class="block"><div class="block-h"><h2>Sáu giai đoạn</h2><p class="muted">Thanh màu = tỷ lệ phân bổ thời gian giữa các kỹ năng và kiến thức. Chọn một giai đoạn để xem chi tiết.</p></div>' + timeline + legend +
   '<div class="phase-detail" style="--lc:' + lvVar(ph.lv) + '"><h3>' + ph.lv + " · " + esc(LEVEL_BY_CODE[ph.lv].vi) + ' <span class="muted">' + esc(ph.dur) + " · " + esc(ph.weekly) + '</span></h3><p><strong>Thứ tự ưu tiên.</strong> ' + md(ph.priority) + '</p><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Mốc</th><th>Nội dung</th></tr></thead><tbody>' + ph.months.map(m => "<tr><td><strong>" + esc(m[0]) + "</strong></td><td>" + md(m[1]) + "</td></tr>").join("") + '</tbody></table></div><p><strong>Dự án ứng dụng</strong></p><ul class="bul">' + ph.projects.map(x => "<li>" + md(x) + "</li>").join("") + '</ul><p><strong>Tiêu chí chuyển cấp</strong></p><ul class="bul">' + LEVEL_BY_CODE[ph.lv].criteria.map(x => "<li>" + md(x) + "</li>").join("") + '</ul><p><a class="btn ghost sm" href="#' + LEVEL_BY_CODE[ph.lv].id + '">Mở trang ' + ph.lv + "</a></p></div></section>" +
   '<section class="block"><div class="block-h"><h2>Tuần học mẫu</h2><p class="muted">Khoảng 7–9 giờ. Điều chỉnh độ khó tài liệu theo cấp độ, giữ nhịp.</p></div><div class="week">' + R.week.map(w => '<div class="day"><p class="day-n">' + esc(w[0]) + "</p><p>" + md(w[1]) + "</p></div>").join("") + "</div></section>" +
   '<section class="block"><div class="block-h"><h2>Kiểm tra định kỳ</h2></div><div class="tbl-wrap"><table class="tbl"><tbody>' + R.tests.map(t => "<tr><th>" + esc(t[0]) + "</th><td>" + md(t[1]) + "</td></tr>").join("") + "</tbody></table></div></section>";
};
const HOURS = {"0":0, A1:80, A2:180, B1:375, B2:600, C1:900, C2:1100};
function estimatePlan(P) {
  const from = HOURS[P.level || "0"] || 0, to = HOURS[P.target || "C1"] || 900, w = Math.max(1, Number(P.weekly) || 8);
  if (to <= from) return "Bạn đã đạt mục tiêu này — hãy chọn mục tiêu cao hơn.";
  const h = Math.round((to - from) * 1.25), weeks = Math.ceil(h / w), months = Math.round(weeks / 4.3);
  let s = "Ước tính: còn khoảng <strong>" + h + " giờ</strong> học (đã cộng 25% cho người Việt) — với " + w + " giờ/tuần là khoảng <strong>" + months + " tháng</strong>.";
  if (P.exam) { const d = Math.ceil((new Date(P.exam) - new Date()) / 86400000); if (d > 0) { const need = Math.ceil(h / (d / 7)); s += " Còn " + d + " ngày đến ngày thi: cần khoảng <strong>" + need + " giờ/tuần</strong>" + (need > 25 ? " — mục tiêu này rất gấp, cân nhắc lùi ngày thi hoặc hạ mục tiêu." : "."); } }
  return s + ' <span class="muted">Đây là ước lượng thô của hệ thống, không phải cam kết.</span>';
}

VIEWS["tien-do"] = function () {
  const st = standing(); const qs = quizStats();
  let all = 0, done = 0; TRACKED.forEach(id => { all++; if (Store.isDone(id)) done++; });
  const cd = Object.keys(Store.s.cando).length;
  const rows = FR.levels.map(L => { const p = levelProgress(L); const qv = quizStats(e => e.lv === L.code); return '<tr><td><a href="#' + L.id + '" class="lv-chip" style="--lc:' + lvVar(L.code) + '">' + L.code + '</a></td><td><div class="bar sm"><span style="width:' + p.p + '%;background:' + lvVar(L.code) + '"></span></div></td><td class="num">' + p.p + '%</td><td class="num">' + p.doneItems + "/" + p.items + '</td><td class="num">' + p.doneCando + "/" + p.cando + '</td><td class="num">' + (qv.n ? qv.p + "% (" + qv.n + ")" : "—") + "</td></tr>"; }).join("");
  const W = st.working; const missingCando = []; SK.forEach(k => W.cando[k].forEach((x, i) => { if (!Store.s.cando[W.id + "-" + k + "-" + i]) missingCando.push([FR.skillNames[k], x]); }));
  const missingMods = levelItems(W.code).filter(id => !Store.isDone(id) && ITEMS[id].kind !== "skill").slice(0, 14);
  const weak = {}; Object.keys(Store.s.quiz).forEach(k => { const e = QB[k]; if (!e) return; const r = Store.s.quiz[k]; const m = weak[e.mod.id] = weak[e.mod.id] || {n:0, wrong:0}; m.n++; if (!r.last) m.wrong++; });
  const weakMods = Object.keys(weak).filter(id => weak[id].wrong > 0).sort((a, b) => weak[b].wrong - weak[a].wrong).slice(0, 10);
  const review = Object.keys(Store.s.review).filter(id => ITEMS[id]);
  const tests = Store.s.tests.slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const chip = id => '<button class="mchip" data-act="open" data-id="' + id + '" data-st="' + id + '"><span class="mchip-ck">' + I.check + "</span><span>" + esc(itemLabel(id)) + "</span></button>";
  return '<header class="vh"><p class="eyebrow">Theo dõi tiến độ</p><h1>Tiến độ của tôi</h1><p class="lead">Bạn đang ở đâu, còn thiếu gì, cần cải thiện điều gì. ' + (Store.status === "cloud" ? "Dữ liệu được đồng bộ riêng tư với tài khoản claude.ai của bạn — chỉ bạn thấy." : "Dữ liệu đang được lưu trên trình duyệt này; hãy sao lưu định kỳ.") + "</p></header>" +
   '<div class="tiles"><div class="tile"><p class="tile-n">' + done + "<small>/" + all + '</small></p><p class="tile-l">mục học đã xong</p></div><div class="tile"><p class="tile-n">' + cd + "<small>/" + CANDO_KEYS.length + '</small></p><p class="tile-l">năng lực “Tôi làm được”</p></div><div class="tile"><p class="tile-n">' + (qs.n ? qs.p + "%" : "—") + '</p><p class="tile-l">đúng ở lần làm gần nhất (' + qs.n + ' câu)</p></div><div class="tile"><p class="tile-n">' + (st.reached ? st.reached.code : "—") + '</p><p class="tile-l">cấp đã đạt (≥ 80% năng lực)</p></div></div>' +
   '<section class="block"><div class="block-h"><h2>Theo cấp độ</h2></div><div class="tbl-wrap"><table class="tbl prog-tbl"><thead><tr><th>Cấp</th><th>Tiến độ</th><th></th><th>Mục học</th><th>Năng lực</th><th>Luyện tập</th></tr></thead><tbody>' + rows + "</tbody></table></div></section>" +
   '<section class="block two"><div><h2>Còn thiếu gì ở ' + W.code + '</h2><p class="muted small">Năng lực chưa đánh dấu</p><ul class="bul">' + (missingCando.length ? missingCando.slice(0, 8).map(m => "<li><strong>" + m[0] + ":</strong> " + md(m[1]) + "</li>").join("") : "<li>Đã đánh dấu đủ — hãy làm đề mẫu để xác nhận.</li>") + '</ul><p class="muted small">Module chưa học</p><div class="chips">' + (missingMods.length ? missingMods.map(chip).join("") : '<span class="muted">Không còn.</span>') + '</div></div><div><h2>Cần cải thiện</h2><p class="muted small">Chủ đề có câu sai ở lần làm gần nhất</p><div class="chips">' + (weakMods.length ? weakMods.map(chip).join("") : '<span class="muted">Chưa có dữ liệu — hãy làm bài trong Phòng luyện tập.</span>') + '</div><p class="muted small">Đã gắn cờ “cần ôn”</p><div class="chips">' + (review.length ? review.map(chip).join("") : '<span class="muted">Chưa có.</span>') + "</div></div></section>" +
   '<section class="block"><div class="block-h"><h2>Nhật ký kiểm tra</h2><p class="muted">Ghi kết quả đề mẫu, bài tự chấm, đánh giá của giáo viên.</p></div><div class="log-f"><input type="date" id="lg-date" aria-label="Ngày" value="' + new Date().toISOString().slice(0, 10) + '"><select id="lg-kind" aria-label="Loại"><option>Đề DELF/DALF mẫu</option><option>Kiểm tra cấp độ</option><option>Bài viết tự chấm</option><option>Bài nói tự chấm</option><option>Giáo viên đánh giá</option></select><select id="lg-lv" aria-label="Cấp">' + LV.map(c => "<option" + (c === W.code ? " selected" : "") + ">" + c + "</option>").join("") + '</select><select id="lg-sk" aria-label="Kỹ năng"><option value="all">Tổng</option>' + SK.map(k => '<option value="' + k + '">' + FR.skillNames[k] + "</option>").join("") + '</select><input type="number" id="lg-score" min="0" placeholder="Điểm" aria-label="Điểm"><input type="number" id="lg-max" min="1" value="100" aria-label="Thang điểm"><input type="text" id="lg-note" placeholder="Ghi chú" aria-label="Ghi chú"><button class="btn sm" data-act="log-add">Thêm</button></div>' +
   (tests.length ? '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Ngày</th><th>Loại</th><th>Cấp</th><th>Kỹ năng</th><th>Kết quả</th><th>Ghi chú</th><th></th></tr></thead><tbody>' + tests.map(t => { const p = pct(t.score, t.max); return "<tr><td>" + esc(t.date) + "</td><td>" + esc(t.kind) + '</td><td><span class="lv-chip" style="--lc:' + lvVar(t.lv) + '">' + esc(t.lv) + "</span></td><td>" + esc(t.sk === "all" ? "Tổng" : FR.skillNames[t.sk] || t.sk) + '</td><td class="num"><span class="mini-bar"><span style="width:' + p + '%"></span></span> ' + esc(t.score) + "/" + esc(t.max) + "</td><td>" + esc(t.note || "") + '</td><td><button class="link" data-act="log-del" data-id="' + esc(t.id) + '">Xóa</button></td></tr>'; }).join("") + "</tbody></table></div>" : '<p class="empty">Chưa có kết quả nào. Thêm kết quả đầu tiên bằng biểu mẫu bên trên, hoặc làm bài kiểm tra cấp độ — điểm sẽ được ghi tự động.</p>') + "</section>" +
   '<section class="block"><div class="block-h"><h2>Sao lưu và khôi phục</h2><p class="muted">Bản sao lưu là đoạn văn bản chứa toàn bộ tiến độ. Lưu nó vào ghi chú của bạn.</p></div><div class="cta-row"><button class="btn ghost sm" data-act="backup-copy">Sao chép bản sao lưu</button><button class="btn ghost sm" data-act="reset-ask">Xóa toàn bộ tiến độ…</button></div><div id="reset-box" hidden class="confirm"><p>Xóa mọi đánh dấu, kết quả luyện tập và nhật ký? Không thể hoàn tác.</p><button class="btn danger sm" data-act="reset-do">Xóa hết</button><button class="btn ghost sm" data-act="reset-cancel">Hủy</button></div><label for="bk-in" class="small muted">Dán bản sao lưu để khôi phục</label><textarea id="bk-in" rows="3" spellcheck="false"></textarea><button class="btn sm" data-act="backup-restore">Khôi phục</button></section>';
};

/* Practice */
const Test = {active:false, lv:null, ids:[], answers:{}};
const Dic = {i:0, list:[]}; const Read = {i:0, text:"", state:"idle", result:null};
VIEWS["luyen-tap"] = function () {
  const m = UI.pMode;
  const tabs = '<div class="tabs" role="tablist">' + [["quiz","Câu hỏi theo chủ đề"],["test","Kiểm tra cấp độ"],["dictee","Nghe – chép"],["read","Đọc to"]].map(t => '<button role="tab" data-act="pmode" data-m="' + t[0] + '" aria-selected="' + (m === t[0]) + '">' + t[1] + "</button>").join("") + "</div>";
  let body = "";
  if (m === "quiz") {
    const ids = Object.keys(QB).filter(id => (UI.pLv === "all" || QB[id].lv === UI.pLv) && (UI.pKind === "all" || QB[id].kind === UI.pKind) && (!UI.pWrong || !Store.s.quiz[id] || !Store.s.quiz[id].last));
    const pick = (UI.pSet && UI.pSet.filter(id => ids.indexOf(id) >= 0).length === Math.min(10, ids.length)) ? UI.pSet.filter(id => ids.indexOf(id) >= 0) : shuffle(ids).slice(0, 10);
    UI.pSet = pick; saveUI();
    body = '<div class="filters"><div class="seg" role="group" aria-label="Cấp độ"><button data-act="pf" data-f="pLv" data-v="all" aria-pressed="' + (UI.pLv === "all") + '">Mọi cấp</button>' + LV.map(c => '<button data-act="pf" data-f="pLv" data-v="' + c + '" aria-pressed="' + (UI.pLv === c) + '">' + c + "</button>").join("") + '</div><div class="seg" role="group" aria-label="Loại"><button data-act="pf" data-f="pKind" data-v="all" aria-pressed="' + (UI.pKind === "all") + '">Tất cả</button>' + ["grammar","vocab","phon","think"].map(k => '<button data-act="pf" data-f="pKind" data-v="' + k + '" aria-pressed="' + (UI.pKind === k) + '">' + KIND[k].label + "</button>").join("") + '</div><label class="chk"><input type="checkbox" data-act="pwrong"' + (UI.pWrong ? " checked" : "") + "> Chỉ câu chưa làm hoặc làm sai</label></div>" +
     '<p class="muted">' + ids.length + ' câu phù hợp · hiển thị 10 câu ngẫu nhiên.</p><div class="qlist">' + (pick.length ? pick.map(id => quizHTML(id)).join("") : '<p class="empty">Không còn câu nào — bạn đã làm đúng hết với bộ lọc này.</p>') + '</div><div class="cta-row"><button class="btn" data-act="pnew">Bộ câu mới</button></div>';
  } else if (m === "test") {
    if (!Test.active) body = '<p class="lead">Mỗi bài gồm tối đa 12 câu ngẫu nhiên của một cấp độ. Kết quả được ghi vào Nhật ký kiểm tra.</p><div class="test-pick">' + LV.map(c => { const n = Object.keys(QB).filter(id => QB[id].lvs.indexOf(c) >= 0).length; return '<button class="phase" data-act="test-start" data-lv="' + c + '" style="--lc:' + lvVar(c) + '"><span class="phase-c">' + c + '</span><span class="phase-d">' + n + " câu trong ngân hàng</span></button>"; }).join("") + "</div>";
    else body = '<div class="test-bar" id="test-bar"></div><div class="qlist">' + Test.ids.map(id => quizHTML(id, {test:true})).join("") + '</div><div class="cta-row"><button class="btn" data-act="test-finish">Nộp bài và lưu kết quả</button><button class="btn ghost" data-act="test-cancel">Hủy bài</button></div>';
  } else if (m === "dictee") {
    const list = FR.drills.filter(d => d.lv === UI.dLv); const d = list[Dic.i % list.length];
    body = lvSeg("dLv") + '<div class="drill"><p class="muted">Câu ' + ((Dic.i % list.length) + 1) + "/" + list.length + ' · Nghe rồi chép lại chính xác (dấu, chính tả).</p><div class="cta-row"><button class="btn" data-act="dic-play" data-r="1">' + I.say + ' Nghe</button><button class="btn ghost" data-act="dic-play" data-r="0.75">Nghe chậm</button></div><label for="dic-in" class="sr">Câu bạn nghe được</label><textarea id="dic-in" rows="2" lang="fr" spellcheck="false" placeholder="Écrivez ce que vous entendez…"></textarea><div class="cta-row"><button class="btn" data-act="dic-check">Kiểm tra</button><button class="btn ghost" data-act="dic-next">Câu tiếp</button></div><div id="dic-out" class="drill-out" hidden></div><p class="no-voice-msg">Trình duyệt này không đọc được tiếng Pháp. Hãy dùng các bản ghi trên Podcast Français Facile hoặc RFI.</p></div>';
  } else {
    const list = FR.drills.filter(d => d.lv === UI.readLv); const d = list[Read.i % list.length];
    body = lvSeg("readLv") + '<div class="drill"><p class="muted">Đọc to câu dưới đây. Trang dùng nhận dạng giọng nói tiếng Pháp để kiểm tra những từ được nhận ra — một cách đo gần đúng độ dễ hiểu.</p><p class="read-target">' + frSpan(d.fr) + '</p><p class="ex-vi">' + esc(d.vi) + '</p><div class="cta-row dict-only"><button class="btn" data-act="read-start" id="read-btn">' + I.mic + ' Bắt đầu đọc</button><button class="btn ghost" data-act="dic-play-read">' + I.say + ' Nghe mẫu</button><button class="btn ghost" data-act="read-next">Câu tiếp</button></div><p class="read-live dict-only"><span id="read-heard"></span> <span id="read-partial" class="muted"></span></p><div id="read-out" class="drill-out" hidden></div><div class="no-dict-msg"><p><strong>Nhận dạng giọng nói không khả dụng ở đây</strong> (cần mở trang trên claude.ai bằng Chrome hoặc ứng dụng Claude trên máy tính). Cách thay thế: ghi âm bằng điện thoại, so với nút “Nghe mẫu”, hoặc dùng Youglish để nghe người bản xứ.</p><button class="btn ghost" data-act="dic-play-read">' + I.say + " Nghe mẫu</button></div></div>";
  }
  return '<header class="vh"><p class="eyebrow">Luyện tập & tự đánh giá</p><h1>Phòng luyện tập</h1><p class="lead">' + Object.keys(QB).length + " câu hỏi có đáp án giải thích, bài kiểm tra cấp độ, " + FR.drills.length + " câu nghe – chép và đọc to.</p></header>" + tabs + body;
};
VIEWS["luyen-tap"].after = function () { if (UI.pMode === "test" && Test.active) paintTest(); if (UI.pMode === "read") paintRead(); };
function lvSeg(f) { return '<div class="filters"><div class="seg" role="group" aria-label="Cấp độ">' + LV.map(c => '<button data-act="pf" data-f="' + f + '" data-v="' + c + '" aria-pressed="' + (UI[f] === c) + '">' + c + "</button>").join("") + "</div></div>"; }
function paintTest() { const el = $("#test-bar"); if (!el) return; const n = Object.keys(Test.answers).length, ok = Object.values(Test.answers).filter(Boolean).length; el.innerHTML = "<strong>Kiểm tra " + Test.lv + "</strong> · đã làm " + n + "/" + Test.ids.length + " · đúng " + ok; }
function words(s) { return norm(s).replace(/['’\-]/g, " ").replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(Boolean); }
function align(target, got) {
  const a = words(target), b = words(got); const n = a.length, m = b.length;
  const dp = Array.from({length:n + 1}, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? 1 + dp[i + 1][j + 1] : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const hit = new Array(n).fill(false); let i = 0, j = 0;
  while (i < n && j < m) { if (a[i] === b[j]) { hit[i] = true; i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++; }
  const raw = target.replace(/['’\-]/g, "$& ").split(/\s+/).filter(Boolean);
  return {score:pct(hit.filter(Boolean).length, n), hit:hit, n:n, raw:raw};
}
function markWords(target, res) {
  const toks = target.split(/(\s+)/); let k = 0;
  return toks.map(t => { if (/^\s+$/.test(t) || !t) return t; const parts = words(t); if (!parts.length) return esc(t); const ok = parts.every(() => res.hit[k++]); return '<span class="' + (ok ? "w-ok" : "w-miss") + '">' + esc(t) + "</span>"; }).join("");
}
function paintRead() {
  const b = $("#read-btn"); if (!b) return;
  const on = Read.state && Read.state !== "idle";
  b.innerHTML = on ? I.stop + " Dừng" : I.mic + " Bắt đầu đọc";
  b.dataset.act = on ? "read-stop" : "read-start";
}
function scoreRead() {
  const list = FR.drills.filter(d => d.lv === UI.readLv); const d = list[Read.i % list.length];
  const res = align(d.fr, Read.text); const out = $("#read-out"); if (!out) return;
  out.hidden = false;
  out.innerHTML = '<p class="big">' + res.score + '% từ được nhận ra</p><p lang="fr">' + markWords(d.fr, res) + '</p><p class="muted small">Từ gạch đỏ là từ máy không nhận ra — thường do nguyên âm (/y/, âm mũi), phụ âm cuối hoặc nối âm. Nghe mẫu rồi đọc lại.</p>';
}

/* Library */
VIEWS["thu-vien"] = function () {
  const q = norm(UI.rQ);
  const list = FR.resources.filter(r => (UI.rLv === "all" || r.lv.indexOf(UI.rLv) >= 0) && (UI.rSk === "all" || r.sk.indexOf(UI.rSk) >= 0) && (UI.rType === "all" || r.type === UI.rType) && (UI.rCost === "all" || r.cost === UI.rCost) && (!q || norm(r.n + " " + r.use).indexOf(q) >= 0));
  const costL = {free:"Miễn phí", freemium:"Có phần miễn phí", paid:"Trả phí"};
  const card = r => '<article class="res"><div class="res-top"><span class="cost cost-' + r.cost + '">' + costL[r.cost] + '</span><span class="res-lv">' + r.lv[0] + (r.lv.length > 1 ? "–" + r.lv[r.lv.length - 1] : "") + '</span><span class="dots" aria-label="Độ khó ' + r.d + '/5">' + [1,2,3,4,5].map(i => '<i class="' + (i <= r.d ? "on" : "") + '"></i>').join("") + "</span></div><h3>" + (r.u ? '<a href="' + esc(r.u) + '" target="_blank" rel="noopener">' + esc(r.n) + " " + I.ext + "</a>" : esc(r.n)) + "</h3><p>" + md(r.use) + '</p><p class="res-sk">' + r.sk.map(s => "<span>" + FR.resSkills[s] + "</span>").join("") + "</p></article>";
  const types = FR.resTypes.filter(t => list.some(r => r.type === t));
  return '<header class="vh"><p class="eyebrow">Thư viện tài nguyên</p><h1>Tài liệu đã tuyển chọn</h1><p class="lead">' + FR.resources.length + " nguồn có thật, ưu tiên miễn phí và hợp pháp, phân loại theo cấp độ, kỹ năng, mục đích và độ khó. Đường dẫn được kiểm tra ngày " + FR.examCheck + ".</p></header>" +
   '<div class="filters lib-f"><label class="sr" for="r-q">Tìm tài liệu</label><input id="r-q" type="search" placeholder="Tìm trong thư viện…" value="' + esc(UI.rQ) + '"><select data-rf="rLv" aria-label="Cấp độ"><option value="all">Mọi cấp</option>' + LV.map(c => '<option' + (UI.rLv === c ? " selected" : "") + ">" + c + "</option>").join("") + '</select><select data-rf="rSk" aria-label="Kỹ năng"><option value="all">Mọi kỹ năng</option>' + Object.keys(FR.resSkills).map(s => '<option value="' + s + '"' + (UI.rSk === s ? " selected" : "") + ">" + FR.resSkills[s] + "</option>").join("") + '</select><select data-rf="rType" aria-label="Loại"><option value="all">Mọi loại</option>' + FR.resTypes.map(t => "<option" + (UI.rType === t ? " selected" : "") + ">" + esc(t) + "</option>").join("") + '</select><select data-rf="rCost" aria-label="Chi phí"><option value="all">Mọi chi phí</option>' + Object.keys(costL).map(c => '<option value="' + c + '"' + (UI.rCost === c ? " selected" : "") + ">" + costL[c] + "</option>").join("") + "</select></div>" +
   types.map(t => '<section class="block"><h2 class="cat-h">' + esc(t) + ' <span class="muted">' + list.filter(r => r.type === t).length + '</span></h2><div class="res-grid">' + list.filter(r => r.type === t).map(card).join("") + "</div></section>").join("") + (list.length ? "" : '<p class="empty">Không có tài liệu phù hợp bộ lọc.</p>');
};
VIEWS["thu-vien"].after = function () { const i = $("#r-q"); if (i && UI.rQfocus) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); UI.rQfocus = false; } };

/* ---------- Search ---------- */
let INDEX = null;
function buildIndex() {
  const flat = s => [s.h, s.p, s.tip].concat(s.ul || [], (s.ex || []).map(e => e.join(" ")), (s.err || []).map(e => e.join(" ")), (s.nat || []).map(e => e.join(" ")), s.tb ? s.tb.r.map(r => r.join(" ")) : []).filter(Boolean).join(" ");
  INDEX = [];
  ["grammar","vocab","phon","think"].forEach(k => KIND[k].list.forEach(d => INDEX.push({id:d.id, t:d.t, sub:KIND[k].label + " · " + d.vi, lv:d.lv[0], head:norm(d.t + " " + d.vi), body:norm(d.sum + " " + d.s.map(flat).join(" "))})));
  FR.insights.forEach(d => INDEX.push({id:d.id, t:d.t, sub:"Kinh nghiệm · " + d.cat, lv:d.lv[0], head:norm(d.t), body:norm(d.why + " " + d.how + " " + d.ex.map(e => e.join(" ")).join(" "))}));
  FR.levels.forEach(L => INDEX.push({go:L.id, t:L.code + " · " + L.vi, sub:"Cấp độ · " + L.fr, lv:L.code, head:norm(L.code + " " + L.vi + " " + L.fr), body:norm(L.sum)}));
  FR.exams.forEach(e => INDEX.push({id:e.id, t:e.code, sub:"Chiến lược thi", lv:e.lv, head:norm(e.code), body:norm(e.parts.map(p => p.name + " " + p.what).join(" "))}));
  FR.resources.forEach(r => INDEX.push({url:r.u, t:r.n, sub:"Tài nguyên · " + r.type, lv:r.lv[0], head:norm(r.n), body:norm(r.use)}));
  Object.keys(VIEWS).forEach(v => { const nv = NAV.reduce((a, g) => a.concat(g.items), []).find(x => x[0] === v); if (nv && !LEVEL_BY_CODE[v.toUpperCase()]) INDEX.push({go:v, t:nv[1], sub:"Trang", head:norm(nv[1]), body:""}); });
}
function search(q) {
  if (!INDEX) buildIndex(); const n = norm(q).trim(); if (n.length < 2) return [];
  const terms = n.split(/\s+/);
  return INDEX.map(e => { let sc = 0; for (const t of terms) { if (e.head.indexOf(t) >= 0) sc += e.head.indexOf(t) === 0 ? 6 : 4; else if (e.body.indexOf(t) >= 0) sc += 1; else return null; } return [sc, e]; }).filter(Boolean).sort((a, b) => b[0] - a[0]).slice(0, 12).map(x => x[1]);
}
let srSel = 0;
function renderSearch(q) {
  const box = $("#sr"); const res = search(q);
  if (!q || q.trim().length < 2) { box.hidden = true; return; }
  srSel = 0;
  box.innerHTML = res.length ? res.map((e, i) => {
    const inner = (e.lv ? '<span class="lv-chip" style="--lc:' + lvVar(e.lv) + '">' + e.lv + "</span>" : '<span class="lv-chip blank"></span>') + '<span class="sr-t">' + esc(e.t) + '</span><span class="sr-s">' + esc(e.sub) + "</span>";
    if (e.url) return '<a class="sr-it" role="option" href="' + esc(e.url) + '" target="_blank" rel="noopener" aria-selected="' + (i === 0) + '">' + inner + "</a>";
    return '<button class="sr-it" role="option" data-act="sr-go"' + (e.id ? ' data-id="' + e.id + '"' : "") + (e.go ? ' data-go="' + e.go + '"' : "") + ' aria-selected="' + (i === 0) + '">' + inner + "</button>";
  }).join("") : '<p class="sr-empty">Không tìm thấy “' + esc(q) + "”.</p>";
  box.hidden = false;
}
function goResult(el) {
  if (el.tagName === "A") { el.click(); $("#sr").hidden = true; return; }
  $("#sr").hidden = true; $("#q").value = "";
  if (el.dataset.id) location.hash = el.dataset.id;
  else if (el.dataset.go) location.hash = el.dataset.go;
}

/* ---------- Coach (sample) ---------- */
let coachCtl = null;
function runCoach() {
  if (!SAMPLE) return;
  const ex = FR.exams.find(e => e.id === $("#co-lv").value) || FR.exams[3];
  const task = $("#co-task").value.trim(), text = $("#co-text").value.trim();
  if (text.split(/\s+/).filter(Boolean).length < 15) { toast("Bài viết quá ngắn để nhận xét (tối thiểu khoảng 15 từ)."); return; }
  const wc = text.split(/\s+/).filter(Boolean).length;
  const req = (ex.parts.find(p => p.k === "pe" || p.k === "cpe") || {}).fmt || "";
  const prompt = "Bạn là giám khảo DELF/DALF nhiều kinh nghiệm và giáo viên tiếng Pháp cho người Việt. Hãy nhận xét bài viết tiếng Pháp dưới đây của một người học người Việt, ở cấp độ " + ex.code + ".\n\nTrả lời HOÀN TOÀN bằng tiếng Việt (các câu tiếng Pháp được trích giữ nguyên), ngắn gọn, đúng cấu trúc sau, dùng tiêu đề đánh số:\n1. Ước lượng theo 5 tiêu chí: Réalisation de la tâche, Cohérence et cohésion, Adéquation sociolinguistique, Lexique, Morphosyntaxe — mỗi tiêu chí một dòng, điểm /5 và một nhận xét ngắn; rồi tổng quy đổi /" + (ex.lv === "C2" ? 50 : 25) + ". Nói rõ đây chỉ là ước lượng.\n2. Ba điểm mạnh.\n3. Các lỗi quan trọng nhất (tối đa 8), mỗi lỗi một dòng: câu sai → câu sửa — giải thích ngắn.\n4. Ba câu nên viết lại cho tự nhiên hơn như người Pháp: câu gốc → đề xuất.\n5. Một việc cụ thể nên luyện trong tuần tới.\nKhông viết lại toàn bộ bài.\n\nYêu cầu của phần thi: " + req + ".\nĐề bài: " + (task || "(người học không cung cấp đề)") + "\nSố từ của bài: " + wc + "\n\nBài viết:\n\"\"\"\n" + text.slice(0, 12000) + "\n\"\"\"";
  const out = $("#co-out"); out.hidden = false; out.textContent = "Đang chờ nhận xét…";
  coachCtl = new AbortController(); $("#co-stop").hidden = false;
  SAMPLE(prompt, {signal:coachCtl.signal, onText:u => { out.innerHTML = fmtAnswer(u.text); }}).then(r => { out.innerHTML = fmtAnswer(r.text) + (r.truncated ? '<p class="muted small">Nhận xét bị cắt ngắn — hãy gửi bài ngắn hơn.</p>' : ""); })
  .catch(e => { const c = e && e.code; if (c === "cancelled") { if (e.text) out.innerHTML = fmtAnswer(e.text); return; } if (c === "not_granted" || c === "sampling_disabled" || c === "not_declared" || c === "capability_disabled" || c === "capability_removed") { document.body.classList.remove("has-sample"); toast("Tính năng nhận xét không khả dụng ở đây."); out.hidden = true; return; } if (c === "rate_limited") { out.textContent = "Bạn đã gửi nhiều yêu cầu — hãy thử lại sau ít phút."; return; } if (c === "refused") { out.textContent = "Không thể nhận xét nội dung này. Hãy thử lại với một bài viết khác."; return; } out.innerHTML = (e.text ? fmtAnswer(e.text) : "") + '<p class="muted small">Kết nối bị gián đoạn. Bấm “Nhận xét bài viết” để thử lại.</p>'; })
  .finally(() => { $("#co-stop") && ($("#co-stop").hidden = true); coachCtl = null; });
}
function fmtAnswer(t) { return esc(t).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").split(/\n{2,}/).map(p => "<p>" + p.replace(/\n/g, "<br>") + "</p>").join(""); }

/* ---------- Events ---------- */
document.addEventListener("click", e => {
  const sayEl = e.target.closest(".fr[data-say]");
  if (sayEl && !e.target.closest("button,a")) { speak(sayEl.dataset.say); return; }
  const a = e.target.closest("[data-act]"); if (!a) return;
  const act = a.dataset.act;
  switch (act) {
    case "say": e.preventDefault(); speak(a.dataset.text); break;
    case "open": e.preventDefault(); location.hash = a.dataset.id; break;
    case "toggle-done": e.preventDefault(); Store.toggleDone(a.dataset.id); break;
    case "mm": { const p = a.dataset.path; if (mmOpen.has(p)) mmOpen.delete(p); else mmOpen.add(p); lsSet("carnet-mm", Array.from(mmOpen)); rerender(); break; }
    case "mm-mode": UI.mm = a.dataset.m; saveUI(); mmOpen.clear(); ["r","r.0","r.1"].forEach(x => mmOpen.add(x)); lsSet("carnet-mm", Array.from(mmOpen)); rerender(); break;
    case "mm-all": { const t = UI.mm === "axis" ? treeByAxis() : treeByLevel(); mmOpen.add("r"); t.children.forEach((c, i) => { mmOpen.add("r." + i); (c.children || []).forEach((g, j) => { if (g.children) mmOpen.add("r." + i + "." + j); }); }); lsSet("carnet-mm", Array.from(mmOpen)); rerender(); break; }
    case "mm-none": mmOpen.clear(); mmOpen.add("r"); lsSet("carnet-mm", Array.from(mmOpen)); rerender(); break;
    case "f": UI[a.dataset.f] = a.dataset.v; saveUI(); rerender(); break;
    case "pf": UI[a.dataset.f] = a.dataset.v; UI.pSet = null; Dic.i = 0; Read.i = 0; Read.text = ""; saveUI(); rerender(); break;
    case "pnew": UI.pSet = null; rerender(); break;
    case "pmode": UI.pMode = a.dataset.m; saveUI(); if (current === "luyen-tap") { e.preventDefault(); rerender(); } break;
    case "skill-tab": UI.skill = a.dataset.k; saveUI(); if (current === "ky-nang") { e.preventDefault(); rerender(); } break;
    case "exam-tab": UI.exam = a.dataset.id; saveUI(); if (current === "delf-dalf") { e.preventDefault(); closeDrawer(); rerender(); } else if (a.tagName !== "A") location.hash = "delf-dalf"; break;
    case "test-level": UI.pMode = "test"; startTest(a.dataset.lv); saveUI(); break;
    case "rm-phase": UI.rmPhase = a.dataset.lv; saveUI(); rerender(); break;
    case "q-opt": answerQuiz(a.closest(".quiz"), a.dataset.i); break;
    case "q-check": { const box = a.closest(".quiz"); answerQuiz(box, $(".q-in", box).value); break; }
    case "test-start": startTest(a.dataset.lv); rerender(); break;
    case "test-finish": { const n = Test.ids.length, ok = Object.values(Test.answers).filter(Boolean).length; Store.addTest({date:new Date().toISOString().slice(0, 10), kind:"Kiểm tra cấp độ", lv:Test.lv, sk:"all", score:ok, max:n, note:Object.keys(Test.answers).length + "/" + n + " câu đã làm"}); toast("Đã lưu: " + ok + "/" + n + " câu đúng (" + pct(ok, n) + "%)."); Test.active = false; rerender(); break; }
    case "test-cancel": Test.active = false; rerender(); break;
    case "dic-play": { const list = FR.drills.filter(d => d.lv === UI.dLv); const d = list[Dic.i % list.length]; const r = Voice.rate; Voice.rate = Number(a.dataset.r) === 1 ? r : Math.min(r, 0.75); speak(d.fr); Voice.rate = r; break; }
    case "dic-check": { const list = FR.drills.filter(d => d.lv === UI.dLv); const d = list[Dic.i % list.length]; const got = $("#dic-in").value; const res = align(d.fr, got); const exact = normAns(got) === normAns(d.fr); const out = $("#dic-out"); out.hidden = false; out.innerHTML = '<p class="big">' + (exact ? "Hoàn hảo — đúng cả dấu." : res.score + "% từ đúng") + '</p><p lang="fr">' + markWords(d.fr, res) + '</p><p class="ex-vi">' + esc(d.vi) + "</p>"; break; }
    case "dic-next": Dic.i++; rerender(); break;
    case "dic-play-read": { const list = FR.drills.filter(d => d.lv === UI.readLv); speak(list[Read.i % list.length].fr); break; }
    case "read-start": { if (!DICT) return; Read.text = ""; const o = $("#read-out"); if (o) o.hidden = true; const h = $("#read-heard"); if (h) h.textContent = ""; stopSpeak(); DICT.start({language:"fr"}).catch(err => { const c = err && err.code; if (c === "not_granted") { toast("Bạn đã không cho phép dùng micro cho trang này."); document.body.classList.remove("has-dict"); } else if (c === "unavailable") { toast("Nhận dạng giọng nói tiếng Pháp không khả dụng."); document.body.classList.remove("has-dict"); } else if (c === "dismissed") toast("Bấm lại để cho phép micro."); else if (c === "rate_limited") toast("Micro đang bận — thử lại sau giây lát."); }); break; }
    case "read-stop": if (DICT) DICT.stop().catch(() => {}); break;
    case "read-next": Read.i++; Read.text = ""; rerender(); break;
    case "coach-run": runCoach(); break;
    case "coach-stop": if (coachCtl) coachCtl.abort(); break;
    case "mock-write": { const box = $(".coach"); if (!box) return; $("#co-lv").value = a.dataset.ex; $("#co-task").value = a.dataset.task; box.scrollIntoView({behavior:"smooth", block:"start"}); setTimeout(() => $("#co-text").focus({preventScroll:true}), 400); break; }
    case "rub-save": { const e2 = FR.exams.find(x => x.id === a.dataset.ex); const sc = Number($("#rub-score").textContent); const max = e2.lv === "C2" ? 50 : 25; const kind = $("#rub-kind").value; Store.addTest({date:new Date().toISOString().slice(0, 10), kind:kind, lv:e2.lv, sk:kind.indexOf("nói") >= 0 ? "po" : "pe", score:sc, max:max, note:"Tự chấm theo 5 tiêu chí"}); toast("Đã lưu vào Nhật ký kiểm tra."); break; }
    case "log-add": { const sc = Number($("#lg-score").value), mx = Number($("#lg-max").value); if (!$("#lg-score").value || !(mx > 0) || sc < 0 || sc > mx) { toast("Nhập điểm hợp lệ (từ 0 đến thang điểm)."); return; } Store.addTest({date:$("#lg-date").value || new Date().toISOString().slice(0, 10), kind:$("#lg-kind").value, lv:$("#lg-lv").value, sk:$("#lg-sk").value, score:sc, max:mx, note:$("#lg-note").value.trim()}); rerender(); break; }
    case "log-del": Store.delTest(a.dataset.id); rerender(); break;
    case "backup-copy": { const txt = JSON.stringify(Store.s); const ta = $("#bk-in"); const ok = () => toast("Đã sao chép bản sao lưu."); try { navigator.clipboard.writeText(txt).then(ok, () => { ta.value = txt; ta.select(); toast("Không sao chép tự động được — đã chọn sẵn văn bản, hãy nhấn Cmd/Ctrl + C."); }); } catch (err) { ta.value = txt; ta.select(); } break; }
    case "backup-restore": { try { const o = JSON.parse($("#bk-in").value); if (!o || typeof o !== "object" || !o.done) throw 0; Store.s = Object.assign(blank(), o); Store.touch(); toast("Đã khôi phục tiến độ."); rerender(); } catch (err) { toast("Bản sao lưu không hợp lệ."); } break; }
    case "reset-ask": $("#reset-box").hidden = false; break;
    case "reset-cancel": $("#reset-box").hidden = true; break;
    case "reset-do": Store.s = blank(); Store.touch(); toast("Đã xóa toàn bộ tiến độ."); rerender(); break;
    case "sr-go": goResult(a); break;
    case "nav-open": openNav(); break;
    case "nav-close": closeNav(); break;
    case "dw-close": closeDrawer(); break;
    case "dw-done": if (drawerId) Store.toggleDone(drawerId); break;
    case "dw-review": if (drawerId) Store.toggleReview(drawerId); break;
    case "dw-prev": case "dw-next": { const sib = siblings(drawerId); const i = sib.indexOf(drawerId) + (act === "dw-next" ? 1 : -1); if (sib[i]) location.hash = sib[i]; break; }
    case "stopvoice": stopSpeak(); break;
    case "rate": setRate(Number(a.dataset.rate)); break;
  }
});
document.addEventListener("change", e => {
  const t = e.target;
  if (t.dataset.cando) { Store.setCando(t.dataset.cando, t.checked); return; }
  if (t.dataset.act === "pwrong") { UI.pWrong = t.checked; UI.pSet = null; saveUI(); rerender(); return; }
  if (t.dataset.rf) { UI[t.dataset.rf] = t.value; saveUI(); rerender(); return; }
  if (t.dataset.prof) { const P = Store.s.profile; P[t.dataset.prof] = t.dataset.prof === "weekly" ? Math.max(1, Number(t.value) || 8) : t.value; P.updated = Date.now(); Store.touch(); const o = $("#plan-out"); if (o) o.innerHTML = estimatePlan(P); return; }
  if (t.id === "co-lv") return;
});
document.addEventListener("input", e => {
  const t = e.target;
  if (t.id === "q") { renderSearch(t.value); return; }
  if (t.dataset && t.dataset.rub) { paintRubric(); return; }
  if (t.id === "co-text") { $("#co-count").textContent = t.value.split(/\s+/).filter(Boolean).length + " từ"; return; }
  if (t.id === "r-q") { UI.rQ = t.value; UI.rQfocus = true; saveUI(); clearTimeout(t._d); t._d = setTimeout(() => rerender(), 250); return; }
});
document.addEventListener("keydown", e => {
  const t = e.target;
  if (e.key === "Enter" && t.classList && t.classList.contains("q-in")) { e.preventDefault(); answerQuiz(t.closest(".quiz"), t.value); return; }
  if (t.id === "q") {
    const its = $$("#sr .sr-it");
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (!its.length) return; srSel = (srSel + (e.key === "ArrowDown" ? 1 : -1) + its.length) % its.length; its.forEach((b, i) => b.setAttribute("aria-selected", String(i === srSel))); its[srSel].scrollIntoView({block:"nearest"}); return; }
    if (e.key === "Enter") { e.preventDefault(); if (its[srSel]) goResult(its[srSel]); return; }
    if (e.key === "Escape") { e.preventDefault(); $("#sr").hidden = true; t.blur(); return; }
  }
  if (e.key === "Enter" && t.classList && t.classList.contains("fr") && t.dataset.say) { e.preventDefault(); speak(t.dataset.say); return; }
  if (e.key === "Escape" && drawerId) { e.preventDefault(); closeDrawer(); return; }
  if (e.key === "Escape" && document.body.classList.contains("nav-open")) { e.preventDefault(); closeNav(); return; }
  if ((e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(t.tagName)) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) { e.preventDefault(); $("#q").focus(); }
});
document.addEventListener("click", e => { if (!e.target.closest(".search")) $("#sr").hidden = true; }, true);
window.addEventListener("hashchange", route);

/* ---------- Boot ---------- */
function boot() {
  Store.init(); renderNav();
  $("#dw-close").innerHTML = I.close; $("#navbtn").innerHTML = I.menu; $(".search-ic").innerHTML = I.search; $("#stopvoice").innerHTML = I.stop + "<span>Dừng đọc</span>"; $(".sync-ic").innerHTML = I.cloud;
  $("#dw-prev").innerHTML = '<span aria-hidden="true">←</span> Trước'; $("#dw-next").innerHTML = 'Sau <span aria-hidden="true">→</span>';
  setRate(Voice.rate); setSync("local");
  route();
  initVoice(); initCaps(); Store.connect();
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
