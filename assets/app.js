/* ===========================================================
   LinguaStep — منطق برنامه
   مسیرها: #/home  #/path  #/lesson/<unitId>  #/review  #/tutor  #/settings
   داده‌ها در localStorage نگه داشته می‌شوند.
   =========================================================== */
(function () {
  "use strict";

  /* ================== وضعیت و ذخیره‌سازی ================== */
  var KEY = "linguastep.v1";
  var DEFAULT_SETTINGS = {
    goal: 50,
    rate: 0.95,
    aiMode: "auto",              /* auto | local | online */
    baseUrl: "https://api.openai.com/v1",
    model: "gpt-4o-mini",
    apiKey: ""
  };

  function freshState() {
    return {
      xp: 0, streak: 0, lastDay: "", today: "", todayXp: 0,
      done: [], cards: {}, chat: [],
      settings: Object.assign({}, DEFAULT_SETTINGS)
    };
  }

  function loadState() {
    var base = freshState();
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return base;
      var p = JSON.parse(raw) || {};
      ["xp", "streak", "lastDay", "today", "todayXp"].forEach(function (k) {
        if (typeof p[k] === typeof base[k]) base[k] = p[k];
      });
      if (Array.isArray(p.done)) base.done = p.done;
      if (Array.isArray(p.chat)) base.chat = p.chat;
      if (p.cards && typeof p.cards === "object") base.cards = p.cards;
      if (p.settings) base.settings = Object.assign({}, DEFAULT_SETTINGS, p.settings);
      return base;
    } catch (e) {
      return base;
    }
  }

  var S = loadState();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* حافظه پر است */ } }

  /* ================== ایندکس محتوا ================== */
  var CURRICULUM = window.CURRICULUM || [];
  var ALL_UNITS = [], UNIT_MAP = {}, WORDS = [], WORD_MAP = {};

  CURRICULUM.forEach(function (lv) {
    (lv.units || []).forEach(function (u) {
      var rec = { unit: u, level: lv };
      ALL_UNITS.push(rec);
      UNIT_MAP[u.id] = rec;
      (u.vocab || []).forEach(function (v) {
        var w = {
          key: u.id + "::" + v.w, w: v.w, fa: v.fa, pos: v.pos, ex: v.ex,
          unitId: u.id, unitTitle: u.title, level: lv.code
        };
        WORDS.push(w);
        WORD_MAP[w.key] = w;
      });
    });
  });

  /* ================== ابزارهای کوچک ================== */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function shuffle(a) {
    var r = a.slice();
    for (var i = r.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = r[i]; r[i] = r[j]; r[j] = t;
    }
    return r;
  }
  function uniq(a) {
    var out = [];
    a.forEach(function (x) { if (out.indexOf(x) < 0) out.push(x); });
    return out;
  }
  function sample(arr, n) { return shuffle(arr).slice(0, n); }
  function escapeRe(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function norm(s) {
    return String(s || "").toLowerCase()
      .replace(/[.,!?;:"'«»؟،]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }
  function dayKey(d) {
    d = d || new Date();
    var t = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
    return t.toISOString().slice(0, 10);
  }
  function faNum(n) {
    return String(n).replace(/[0-9]/g, function (d) { return "۰۱۲۳۴۵۶۷۸۹".charAt(Number(d)); });
  }

  var toastTimer = null;
  function toast(msg) {
    var t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.className = "toast show";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.className = "toast"; }, 2400);
  }

  /* ================== امتیاز، زنجیره، کارت‌ها ================== */
  function addXp(n) {
    var tk = dayKey();
    if (S.today !== tk) { S.today = tk; S.todayXp = 0; }
    S.todayXp += n;
    S.xp += n;
    if (S.lastDay !== tk) {
      var y = dayKey(new Date(Date.now() - 86400000));
      S.streak = (S.lastDay === y) ? (S.streak || 0) + 1 : 1;
      S.lastDay = tk;
    }
    save();
  }

  function ensureCard(key) {
    if (!S.cards[key]) S.cards[key] = { box: 0, due: Date.now(), seen: 0, ok: 0 };
  }

  function gradeCard(key, ok) {
    var c = S.cards[key];
    if (!c) { c = { box: 0, due: Date.now(), seen: 0, ok: 0 }; S.cards[key] = c; }
    var days = [0, 1, 2, 4, 8, 16];
    c.seen = (c.seen || 0) + 1;
    if (ok) {
      c.ok = (c.ok || 0) + 1;
      c.box = Math.min(5, (c.box || 0) + 1);
      c.due = Date.now() + days[c.box] * 86400000;
      addXp(3);
    } else {
      c.box = 0;
      c.due = Date.now() + 60000;
    }
    save();
  }

  function dueKeys() {
    var now = Date.now();
    return WORDS.filter(function (w) {
      var c = S.cards[w.key];
      return c && (c.due || 0) <= now;
    }).sort(function (a, b) {
      var ca = S.cards[a.key], cb = S.cards[b.key];
      return (ca.box - cb.box) || (ca.due - cb.due);
    }).map(function (w) { return w.key; });
  }

  /* ================== گفتار ================== */
  function pickVoice() {
    try {
      var vs = window.speechSynthesis.getVoices() || [];
      var i;
      for (i = 0; i < vs.length; i++) { if (/^en[-_]US/i.test(vs[i].lang)) return vs[i]; }
      for (i = 0; i < vs.length; i++) { if (/^en/i.test(vs[i].lang)) return vs[i]; }
    } catch (e) {}
    return null;
  }
  function speak(text) {
    try {
      if (!("speechSynthesis" in window) || !text) return;
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(String(text));
      u.lang = "en-US";
      u.rate = Number(S.settings.rate) || 0.95;
      var v = pickVoice();
      if (v) u.voice = v;
      window.speechSynthesis.speak(u);
    } catch (e) {
      toast("پخش صدا در این مرورگر ممکن نشد.");
    }
  }
  try { window.speechSynthesis && window.speechSynthesis.getVoices(); } catch (e) {}

  /* ================== مسیر و رندر ================== */
  var app = document.getElementById("app");
  var draft = "";
  var tutorBusy = false;
  var lesson = null;
  var reviewQueue = null;
  var reviewRevealed = false;
  var lastRouteKey = "";

  function currentRoute() {
    var h = (location.hash || "#/home").replace(/^#\/?/, "");
    var parts = h.split("/");
    return { name: parts[0] || "home", param: parts[1] || "" };
  }

  function render() {
    var r = currentRoute();
    if (!ALL_UNITS.length) {
      app.innerHTML = '<div class="page"><div class="card"><h2 class="card-title">محتوای درس‌ها بارگذاری نشد</h2>'
        + '<p class="muted small">فایل assets/data.js پیدا نشد یا خطا داشت. صفحه را دوباره باز کن.</p></div></div>';
      return;
    }
    var html;
    if (r.name === "path") html = viewPath();
    else if (r.name === "lesson") html = viewLesson(r.param);
    else if (r.name === "review") html = viewReview();
    else if (r.name === "tutor") html = viewTutor();
    else if (r.name === "settings") html = viewSettings();
    else html = viewHome();

    app.innerHTML = html;
    syncTabs(r.name);

    var rk = r.name + "/" + r.param;
    if (rk !== lastRouteKey) {
      lastRouteKey = rk;
      window.scrollTo(0, 0);
    }
    if (r.name === "tutor") {
      var chat = document.getElementById("chat");
      if (chat) window.scrollTo(0, document.body.scrollHeight);
    }
  }

  function syncTabs(name) {
    var map = { home: "home", path: "path", lesson: "path", review: "review", tutor: "tutor", settings: "settings" };
    var active = map[name] || "home";
    Array.prototype.forEach.call(document.querySelectorAll(".tab"), function (b) {
      b.classList.toggle("active", b.getAttribute("data-tab") === active);
    });
  }

  /* ================== محاسبات پیشرفت ================== */
  function nextUnitRec() {
    for (var i = 0; i < ALL_UNITS.length; i++) {
      if (S.done.indexOf(ALL_UNITS[i].unit.id) < 0) return ALL_UNITS[i];
    }
    return ALL_UNITS[ALL_UNITS.length - 1];
  }
  function lastLevelCode() {
    var code = "A1";
    ALL_UNITS.forEach(function (r) { if (S.done.indexOf(r.unit.id) >= 0) code = r.level.code; });
    return code;
  }
  function overallPct() {
    if (!ALL_UNITS.length) return 0;
    return Math.round(S.done.length / ALL_UNITS.length * 100);
  }
  function recIndex(unitId) {
    for (var i = 0; i < ALL_UNITS.length; i++) { if (ALL_UNITS[i].unit.id === unitId) return i; }
    return -1;
  }

  /* ================== خانه ================== */
  function statBox(label, value) {
    return '<div class="stat"><b>' + esc(value) + '</b><span>' + esc(label) + '</span></div>';
  }

  function viewHome() {
    var nu = nextUnitRec();
    var todayXp = (S.today === dayKey()) ? (S.todayXp || 0) : 0;
    var goal = Number(S.settings.goal) || 50;
    var goalPct = Math.min(100, Math.round(todayXp / goal * 100));
    var due = dueKeys().length;
    var learned = Object.keys(S.cards).length;
    var isRepeat = S.done.indexOf(nu.unit.id) >= 0;
    var h = "";

    h += '<div class="page">';
    h += '<div class="hero">'
      + '<div class="row between">'
      + '<div><div class="brand">LinguaStep</div>'
      + '<div class="muted small">انگلیسی از مبتدی تا حرفه‌ای، با مربی هوشمند</div></div>'
      + '<div class="ring" style="--p:' + goalPct + '"><span>' + faNum(goalPct) + '٪</span></div>'
      + '</div>'
      + '<div class="hero-stats">'
      + statBox("روز پیاپی", faNum(S.streak || 0))
      + statBox("امتیاز", faNum(S.xp || 0))
      + statBox("سطح", lastLevelCode())
      + '</div>'
      + '</div>';

    h += '<div class="card accent">'
      + '<div class="row between">'
      + '<span class="badge">' + esc(nu.level.code) + ' · ' + esc(nu.level.title) + '</span>'
      + '<span class="muted tiny">' + (isRepeat ? "مرور مسیر" : "درس بعدی تو") + '</span>'
      + '</div>'
      + '<h2 class="card-title">' + esc(nu.unit.title) + '</h2>'
      + '<p class="muted small">' + esc(nu.unit.goal) + '</p>'
      + '<div class="progress"><i style="width:' + overallPct() + '%"></i></div>'
      + '<button class="btn btn-primary btn-block" data-act="open-unit" data-unit="' + esc(nu.unit.id) + '">ادامه یادگیری</button>'
      + '</div>';

    h += '<div class="grid3">'
      + '<button class="tile" data-act="go" data-to="#/review">'
      + '<span class="tile-num">' + faNum(due) + '</span><span class="tile-label">کارت آماده مرور</span></button>'
      + '<button class="tile" data-act="go" data-to="#/tutor">'
      + '<span class="tile-num">AI</span><span class="tile-label">مکالمه با مربی</span></button>'
      + '<button class="tile" data-act="go" data-to="#/path">'
      + '<span class="tile-num">' + faNum(CURRICULUM.length) + '</span><span class="tile-label">سطح، A1 تا C2</span></button>'
      + '</div>';

    h += '<div class="stats-row">'
      + statBox("واژه در حافظه", faNum(learned))
      + statBox("درس کامل‌شده", faNum(S.done.length) + " / " + faNum(ALL_UNITS.length))
      + statBox("هدف امروز", faNum(todayXp) + " / " + faNum(goal))
      + '</div>';

    h += '<div class="card soft">'
      + '<div class="muted tiny">نکته‌ی درس بعدی</div>'
      + '<strong>' + esc(nu.unit.grammar.title) + '</strong>'
      + '<p class="muted small">' + esc(nu.unit.grammar.body.split(".").slice(0, 2).join(".") + ".") + '</p>'
      + '</div>';

    h += '</div>';
    return h;
  }

  /* ================== مسیر یادگیری ================== */
  function viewPath() {
    var nu = nextUnitRec();
    var h = '<div class="page">'
      + '<div class="page-head"><div><h1>مسیر یادگیری</h1>'
      + '<div class="muted small">' + faNum(CURRICULUM.length) + ' سطح · '
      + faNum(ALL_UNITS.length) + ' درس · ' + faNum(WORDS.length) + ' واژه</div></div>'
      + '<div class="pill">' + faNum(overallPct()) + '٪</div></div>';

    CURRICULUM.forEach(function (lv) {
      var total = lv.units.length;
      var done = lv.units.filter(function (u) { return S.done.indexOf(u.id) >= 0; }).length;
      h += '<div class="level-block">'
        + '<div class="level-head">'
        + '<div class="row"><span class="badge">' + esc(lv.code) + '</span><span>' + esc(lv.title) + '</span></div>'
        + '<span class="muted tiny">' + faNum(done) + '/' + faNum(total) + '</span></div>'
        + '<div class="muted tiny">' + esc(lv.desc) + '</div>'
        + '<div class="progress thin"><i style="width:' + Math.round(done / total * 100) + '%"></i></div>';

      lv.units.forEach(function (u) {
        var isDone = S.done.indexOf(u.id) >= 0;
        var isNext = nu.unit.id === u.id && !isDone;
        h += '<button class="unit-row" data-act="open-unit" data-unit="' + esc(u.id) + '">'
          + '<span class="unit-main"><span class="unit-title">' + esc(u.title) + '</span>'
          + '<span class="muted tiny">' + esc(u.goal) + '</span></span>'
          + '<span class="pill ' + (isDone ? "ok" : (isNext ? "next" : "")) + '">'
          + (isDone ? "تمام" : (isNext ? "بعدی" : "شروع")) + '</span>'
          + '</button>';
      });
      h += '</div>';
    });

    h += '</div>';
    return h;
  }

  /* ================== درس ================== */
  function initLesson(unitId) {
    var rec = UNIT_MAP[unitId];
    if (!rec) return;
    lesson = {
      unitId: unitId,
      stage: "intro",
      vocabIdx: 0,
      flipped: false,
      ex: buildExercises(rec.unit),
      exIdx: 0,
      ui: { sel: -1, checked: false, ok: false, order: [], typed: "" },
      correct: 0,
      finished: false
    };
  }

  function buildExercises(unit) {
    var ws = unit.vocab || [];
    var out = [];
    var faPool = uniq(ws.map(function (v) { return v.fa; }));
    var enPool = uniq(ws.map(function (v) { return v.w; }));

    var a = ws[0];
    out.push({
      type: "mc", q: "معنی این واژه چیست؟", head: a.w, sub: a.pos, ltr: true, enOpts: false,
      options: shuffle([a.fa].concat(sample(faPool.filter(function (x) { return x !== a.fa; }), 3))),
      answer: a.fa, note: a.ex
    });

    var b = ws[1] || a;
    out.push({
      type: "mc", q: "کدام واژه این معنا را دارد؟", head: b.fa, sub: "", ltr: false, enOpts: true,
      options: shuffle([b.w].concat(sample(enPool.filter(function (x) { return x !== b.w; }), 3))),
      answer: b.w, note: b.ex
    });

    var c = ws[2] || a;
    out.push({
      type: "mc", q: "گوش کن؛ کدام واژه را شنیدی؟", head: "", sub: "", ltr: true, enOpts: true,
      speak: c.w,
      options: shuffle([c.w].concat(sample(enPool.filter(function (x) { return x !== c.w; }), 3))),
      answer: c.w, note: c.fa
    });

    var gapWord = null;
    for (var i = 0; i < ws.length; i++) {
      if (ws[i].ex.toLowerCase().indexOf(ws[i].w.toLowerCase()) >= 0) { gapWord = ws[i]; break; }
    }
    if (!gapWord) gapWord = ws[0];
    var blanked = gapWord.ex.replace(new RegExp(escapeRe(gapWord.w), "i"), "____");
    out.push({
      type: "mc", q: "جای خالی را کامل کن:", head: blanked, sub: gapWord.fa, ltr: true, enOpts: true,
      options: shuffle([gapWord.w].concat(sample(enPool.filter(function (x) { return x !== gapWord.w; }), 3))),
      answer: gapWord.w, note: ""
    });

    var d = ws[3] || ws[0];
    out.push({
      type: "type", q: "این واژه را به انگلیسی بنویس:", head: d.fa, sub: "", ltr: false,
      answer: d.w, note: d.ex
    });

    var lines = unit.dialogue.filter(function (l) {
      var n = l.en.split(" ").length;
      return n >= 5 && n <= 9;
    });
    var line = (lines.length ? lines[0].en : unit.dialogue[0].en);
    var tokens = line.split(" ");
    var shuffled = shuffle(tokens);
    var guard = 0;
    while (shuffled.join(" ") === tokens.join(" ") && guard < 8) { shuffled = shuffle(tokens); guard++; }
    out.push({
      type: "order", q: "جمله را مرتب کن:", answer: line, tokens: shuffled,
      options: [], note: ""
    });

    return out;
  }

  function viewLesson(unitId) {
    var rec = UNIT_MAP[unitId];
    if (!rec) return viewPath();
    if (!lesson || lesson.unitId !== unitId) initLesson(unitId);
    if (!lesson) return viewPath();

    var u = rec.unit;
    var stage = lesson.stage;
    var pct = 5;
    if (stage === "vocab") pct = 10 + Math.round(lesson.vocabIdx / u.vocab.length * 35);
    else if (stage === "dialogue") pct = 50;
    else if (stage === "quiz") pct = 55 + Math.round(lesson.exIdx / lesson.ex.length * 40);
    else if (stage === "done") pct = 100;

    var h = '<div class="page">';
    h += '<div class="page-head">'
      + '<button class="icon-btn" data-act="go" data-to="#/path" aria-label="بازگشت">'
      + '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>'
      + '</button>'
      + '<div class="head-mid">'
      + '<div class="tiny muted">' + esc(rec.level.code) + ' · ' + esc(u.title) + '</div>'
      + '<div class="progress thin"><i style="width:' + pct + '%"></i></div>'
      + '</div>'
      + '<span class="pill">' + faNum(pct) + '٪</span>'
      + '</div>';

    if (stage === "intro") {
      h += '<div class="card">'
        + '<div class="muted tiny">نکته‌ی گرامری</div>'
        + '<h2 class="card-title">' + esc(u.grammar.title) + '</h2>'
        + '<p class="muted">' + esc(u.grammar.body) + '</p>'
        + '<div class="examples">'
        + u.grammar.examples.map(function (e) {
            return '<div class="ex"><div class="en">' + esc(e.en) + '</div>'
              + '<div class="muted tiny">' + esc(e.fa) + '</div></div>';
          }).join("")
        + '</div></div>'
        + '<div class="card soft"><div class="muted tiny">هدف این درس</div>'
        + '<strong>' + esc(u.goal) + '</strong></div>'
        + '<button class="btn btn-primary btn-block" data-act="stage" data-stage="vocab">شروع واژه‌ها</button>';
    }

    if (stage === "vocab") {
      var v = u.vocab[lesson.vocabIdx];
      h += '<div class="card flash">'
        + '<div class="muted tiny">واژه‌ی ' + faNum(lesson.vocabIdx + 1) + ' از ' + faNum(u.vocab.length) + '</div>'
        + '<div class="flash-word en">' + esc(v.w) + '</div>'
        + '<div class="muted tiny">' + esc(v.pos) + '</div>'
        + '<div class="row center-row"><button class="btn btn-ghost btn-sm" data-act="speak" data-text="' + esc(v.w) + '">شنیدن تلفظ</button></div>'
        + (lesson.flipped
          ? '<div class="flash-back"><div class="flash-fa">' + esc(v.fa) + '</div>'
            + '<div class="ex en">' + esc(v.ex) + '</div></div>'
          : '<button class="btn btn-soft btn-block" data-act="flip">نمایش معنی</button>')
        + '</div>'
        + '<div class="row between">'
        + '<button class="btn btn-ghost" data-act="vocab-prev"' + (lesson.vocabIdx === 0 ? " disabled" : "") + '>قبلی</button>'
        + '<button class="btn btn-primary" data-act="vocab-next">'
        + (lesson.vocabIdx === u.vocab.length - 1 ? "ادامه" : "بعدی") + '</button>'
        + '</div>';
    }

    if (stage === "dialogue") {
      h += '<div class="card">'
        + '<h2 class="card-title">مکالمه</h2>'
        + '<div class="lines">'
        + u.dialogue.map(function (l) {
            return '<div class="line">'
              + '<div class="row between"><span class="muted tiny">' + esc(l.who) + '</span>'
              + '<button class="icon-btn sm" data-act="speak" data-text="' + esc(l.en) + '" aria-label="پخش">'
              + '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M16 9a4 4 0 0 1 0 6"/></svg>'
              + '</button></div>'
              + '<div class="en line-en">' + esc(l.en) + '</div>'
              + '<div class="muted tiny">' + esc(l.fa) + '</div>'
              + '</div>';
          }).join("")
        + '</div></div>'
        + '<button class="btn btn-primary btn-block" data-act="stage" data-stage="quiz">برو به تمرین‌ها</button>';
    }

    if (stage === "quiz") {
      var ex = lesson.ex[lesson.exIdx];
      var ui = lesson.ui;
      var ansCls = (ex.type === "type" || ex.type === "order" || ex.enOpts) ? "en" : "";
      h += '<div class="card">'
        + '<div class="muted tiny">تمرین ' + faNum(lesson.exIdx + 1) + ' از ' + faNum(lesson.ex.length) + '</div>'
        + '<h3 class="q">' + esc(ex.q) + '</h3>';

      if (ex.type === "order") {
        var chosen = ui.order || [];
        h += '<div class="slot">';
        if (!chosen.length) h += '<span class="muted tiny">واژه‌ها را به ترتیب بچین</span>';
        chosen.forEach(function (idx) {
          h += '<button class="token on" data-act="token-remove" data-i="' + idx + '"' + (ui.checked ? " disabled" : "") + '>'
            + esc(ex.tokens[idx]) + '</button>';
        });
        h += '</div><div class="tokens">';
        ex.tokens.forEach(function (tok, idx) {
          if (chosen.indexOf(idx) < 0) {
            h += '<button class="token" data-act="token-add" data-i="' + idx + '"' + (ui.checked ? " disabled" : "") + '>'
              + esc(tok) + '</button>';
          }
        });
        h += '</div>';
      } else if (ex.type === "type") {
        h += '<div class="big-head">' + esc(ex.head) + '</div>'
          + '<input id="type-answer" class="input en" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="پاسخ انگلیسی…" value="' + esc(ui.typed || "") + '"' + (ui.checked ? " disabled" : "") + ' />';
        if (ui.checked) h += '<div class="muted tiny">پاسخ درست: <span class="en">' + esc(ex.answer) + '</span></div>';
      } else {
        if (ex.speak) {
          h += '<div class="row center-row"><button class="btn btn-ghost btn-sm" data-act="speak" data-text="' + esc(ex.speak) + '">پخش صدا</button></div>';
        }
        if (ex.head) {
          h += '<div class="big-head ' + (ex.ltr ? "en" : "") + '">' + esc(ex.head) + '</div>';
        }
        if (ex.sub) h += '<div class="muted tiny">' + esc(ex.sub) + '</div>';

        h += '<div class="options">';
        ex.options.forEach(function (o, idx) {
          var cls = "option";
          if (ui.checked) {
            if (o === ex.answer) cls += " correct";
            else if (idx === ui.sel) cls += " wrong";
            else cls += " dim";
          } else if (idx === ui.sel) {
            cls += " sel";
          }
          h += '<button class="' + cls + '" data-act="option" data-i="' + idx + '"' + (ui.checked ? " disabled" : "") + '>'
            + '<span class="' + (ex.enOpts ? "en" : "") + '">' + esc(o) + '</span></button>';
        });
        h += '</div>';
      }

      if (ui.checked) {
        h += '<div class="feedback ' + (ui.ok ? "ok" : "bad") + '">'
          + (ui.ok ? "درست بود." : 'پاسخ درست: <span class="' + ansCls + '">' + esc(ex.answer) + '</span>')
          + '</div>';
        if (ex.note) h += '<div class="muted tiny">' + esc(ex.note) + '</div>';
        h += '<button class="btn btn-primary btn-block" data-act="ex-next">'
          + (lesson.exIdx === lesson.ex.length - 1 ? "دیدن نتیجه" : "تمرین بعدی") + '</button>';
      } else {
        h += '<button class="btn btn-primary btn-block" data-act="ex-check">بررسی</button>';
      }
      h += '</div>';
    }

    if (stage === "done") {
      var score = lesson.ex.length ? Math.round(lesson.correct / lesson.ex.length * 100) : 0;
      var nextIdx = recIndex(unitId) + 1;
      var nextRec = ALL_UNITS[nextIdx];
      h += '<div class="card center">'
        + '<div class="ring big" style="--p:' + score + '"><span>' + faNum(score) + '٪</span></div>'
        + '<h2 class="card-title">درس تمام شد</h2>'
        + '<p class="muted small">' + faNum(lesson.correct) + ' از ' + faNum(lesson.ex.length)
        + ' پاسخ درست · واژه‌های این درس به جعبه‌ی مرور اضافه شدند.</p>'
        + '</div>'
        + '<button class="btn btn-soft btn-block" data-act="go" data-to="#/review">مرور کارت‌های امروز</button>'
        + (nextRec
          ? '<button class="btn btn-primary btn-block" data-act="open-unit" data-unit="' + esc(nextRec.unit.id) + '">درس بعدی: '
            + esc(nextRec.unit.title) + '</button>'
          : '<button class="btn btn-primary btn-block" data-act="go" data-to="#/path">همه‌ی درس‌ها را گذراندی</button>')
        + '<button class="btn btn-ghost btn-block" data-act="restart">تکرار این درس</button>';
    }

    h += '</div>';
    return h;
  }

  function finishLesson() {
    if (!lesson || lesson.finished) return;
    lesson.finished = true;
    var rec = UNIT_MAP[lesson.unitId];
    if (!rec) return;
    var isNew = S.done.indexOf(rec.unit.id) < 0;
    if (isNew) { S.done.push(rec.unit.id); addXp(20); }
    rec.unit.vocab.forEach(function (v) { ensureCard(rec.unit.id + "::" + v.w); });
    save();
  }

  /* ================== مرور (فلش‌کارت) ================== */
  function reviewList() {
    if (reviewQueue) {
      return reviewQueue.map(function (k) { return WORD_MAP[k]; }).filter(Boolean);
    }
    return dueKeys().map(function (k) { return WORD_MAP[k]; }).filter(Boolean);
  }

  function viewReview() {
    var list = reviewList();
    var total = Object.keys(S.cards).length;
    var h = '<div class="page"><div class="page-head"><div><h1>مرور</h1>'
      + '<div class="muted small">' + faNum(total) + ' واژه در حافظه · ' + faNum(list.length) + ' کارت در نوبت</div></div>'
      + '<span class="pill">مرور فاصله‌دار</span></div>';

    if (!list.length) {
      h += '<div class="card center">'
        + '<h2 class="card-title">همه‌چیز مرور شده است</h2>'
        + '<p class="muted small">کارت‌ها بر اساس فاصله‌ی زمانی برمی‌گردند تا در حافظه‌ی بلندمدت بمانند. حالا می‌توانی یک درس تازه شروع کنی.</p>'
        + '<button class="btn btn-primary btn-block" data-act="free-review"' + (total ? "" : " disabled") + '>تمرین آزاد با ۸ واژه</button>'
        + '<button class="btn btn-ghost btn-block" data-act="go" data-to="#/path">رفتن به مسیر</button>'
        + '</div>';
      h += '</div>';
      return h;
    }

    var w = list[0];
    h += '<div class="card flash">'
      + '<div class="muted tiny">' + esc(w.level) + ' · ' + esc(w.unitTitle) + '</div>'
      + '<div class="flash-word en">' + esc(w.w) + '</div>'
      + '<div class="muted tiny">' + esc(w.pos) + '</div>'
      + '<div class="row center-row"><button class="btn btn-ghost btn-sm" data-act="speak" data-text="' + esc(w.w) + '">شنیدن تلفظ</button></div>'
      + (reviewRevealed
        ? '<div class="flash-back"><div class="flash-fa">' + esc(w.fa) + '</div>'
          + '<div class="ex en">' + esc(w.ex) + '</div></div>'
        : '<button class="btn btn-soft btn-block" data-act="reveal">نمایش معنی</button>')
      + '</div>';

    if (reviewRevealed) {
      h += '<div class="grid2">'
        + '<button class="btn btn-ghost" data-act="grade" data-g="0">نمی‌دانستم</button>'
        + '<button class="btn btn-primary" data-act="grade" data-g="1">می‌دانستم</button>'
        + '</div>';
    }

    h += '</div>';
    return h;
  }

  /* ================== مربی ================== */
  function aiOnline() {
    var s = S.settings;
    if (s.aiMode === "local") return false;
    return !!(s.apiKey && s.baseUrl && s.model);
  }

  function rich(t) {
    var s = esc(t);
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/\n/g, "<br>");
    return s;
  }

  function systemPrompt() {
    return "تو یک مربی زبان انگلیسی برای فارسی‌زبان‌ها هستی. سطح فعلی یادگیرنده: " + lastLevelCode() + ". "
      + "همیشه فارسی توضیح بده و جمله‌های انگلیسی را کوتاه و طبیعی بده. "
      + "اگر کاربر انگلیسی نوشت، اول جمله‌اش را اصلاح کن، بعد در حداکثر دو خط نکته بده. "
      + "پاسخ‌ها را زیر ۸ خط نگه دار، از جدول و مقدمه‌چینی پرهیز کن، و اگر چیزی را مطمئن نیستی بگو نمی‌دانی.";
  }

  function apiReply() {
    var s = S.settings;
    var url = String(s.baseUrl || "").replace(/\/+$/, "") + "/chat/completions";
    var history = S.chat.slice(-12).map(function (m) {
      return { role: m.role === "ai" ? "assistant" : "user", content: m.text };
    });
    var body = {
      model: s.model,
      temperature: 0.6,
      max_tokens: 600,
      messages: [{ role: "system", content: systemPrompt() }].concat(history)
    };
    return fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": "Bearer " + s.apiKey },
      body: JSON.stringify(body)
    }).then(function (res) {
      if (!res.ok) {
        return res.text().then(function (txt) {
          throw new Error("HTTP " + res.status + " — " + txt.slice(0, 120));
        });
      }
      return res.json();
    }).then(function (data) {
      var msg = data && data.choices && data.choices[0] && data.choices[0].message;
      var txt = msg && msg.content ? String(msg.content).trim() : "";
      return txt || "پاسخی دریافت نشد.";
    });
  }

  function tutorReply(text) {
    return (window.Tutor && window.Tutor.reply) ? window.Tutor.reply(text) : null;
  }

  function sendTutor(text) {
    text = String(text || "").trim();
    if (!text) return;
    S.chat.push({ role: "user", text: text });
    if (S.chat.length > 60) S.chat = S.chat.slice(-60);
    draft = "";
    save();
    tutorBusy = true;
    render();

    var local = tutorReply(text);
    if (local) {
      setTimeout(function () {
        S.chat.push({ role: "ai", text: local });
        tutorBusy = false;
        save();
        render();
      }, 280);
      return;
    }

    if (aiOnline()) {
      apiReply().then(function (ans) {
        S.chat.push({ role: "ai", text: ans });
        tutorBusy = false;
        save();
        render();
      }).catch(function (err) {
        S.chat.push({
          role: "ai",
          text: "اتصال به سرویس هوش مصنوعی برقرار نشد (" + (err && err.message ? err.message : "خطای شبکه")
            + "). کلید، آدرس و نام مدل را در تنظیمات بررسی کن. در حالت محلی هم می‌توانم گرامر، معنی واژه و اصلاح جمله کمک کنم."
        });
        tutorBusy = false;
        save();
        render();
      });
      return;
    }

    setTimeout(function () {
      S.chat.push({
        role: "ai",
        text: "برای گفت‌وگوی آزاد به یک کلید API نیاز دارم؛ در «تنظیمات» واردش کن تا حالت آنلاین فعال شود. "
          + "همین حالا هم می‌توانم: جمله‌ی انگلیسی‌ات را اصلاح کنم، معنی واژه‌های درس‌ها را بگویم، "
          + "نکته‌ی گرامری توضیح بدهم و تمرین کوتاه بدهم."
      });
      tutorBusy = false;
      save();
      render();
    }, 280);
  }

  function viewTutor() {
    var online = aiOnline();
    var chips = [
      "معنی «evidence» چیست؟",
      "فرق present perfect و past simple چیست؟",
      "I go to school yesterday",
      "یک تمرین بده"
    ];
    var h = '<div class="page tutor-page">';
    h += '<div class="page-head"><div><h1>مربی هوشمند</h1>'
      + '<div class="muted small">' + (online ? "حالت آنلاین · " + esc(S.settings.model) : "حالت محلی · بدون کلید API")
      + '</div></div>'
      + '<button class="icon-btn" data-act="go" data-to="#/settings" aria-label="تنظیمات">'
      + '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2.5 12h3M18.5 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></svg>'
      + '</button></div>';

    h += '<div class="chat" id="chat">';
    if (!S.chat.length) {
      var hello = tutorReply("سلام")
        || "سلام! جمله‌ی انگلیسی‌ات را بنویس تا اصلاحش کنم، یا بپرس «یک تمرین بده».";
      h += '<div class="bubble ai" dir="auto">' + rich(hello) + '</div>';
    } else {
      S.chat.forEach(function (m) {
        h += '<div class="bubble ' + (m.role === "ai" ? "ai" : "user") + '" dir="auto">' + rich(m.text) + '</div>';
      });
    }
    if (tutorBusy) h += '<div class="bubble ai typing"><i></i><i></i><i></i></div>';
    h += '</div>';

    h += '<div class="chips">';
    chips.forEach(function (c) {
      h += '<button class="chip" data-act="chip" data-text="' + esc(c) + '">' + esc(c) + '</button>';
    });
    h += '</div>';

    h += '<div class="composer"><div class="composer-inner">'
      + '<input id="chat-input" class="chat-input" type="text" placeholder="انگلیسی بنویس یا به فارسی بپرس…" value="' + esc(draft) + '" autocomplete="off" />'
      + '<button class="icon-btn" data-act="mic" aria-label="میکروفون">'
      + '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>'
      + '</button>'
      + '<button class="btn btn-primary btn-sm" data-act="send">ارسال</button>'
      + '</div></div>';

    h += '</div>';
    return h;
  }

  /* ================== تنظیمات ================== */
  function viewSettings() {
    var s = S.settings;
    var h = '<div class="page"><div class="page-head"><div><h1>تنظیمات</h1>'
      + '<div class="muted small">همه‌چیز روی همین دستگاه ذخیره می‌شود</div></div></div>';

    h += '<div class="card">'
      + '<label class="field"><span>هدف روزانه (امتیاز)</span>'
      + '<select id="set-goal">'
      + [20, 50, 100, 150].map(function (n) {
          return '<option value="' + n + '"' + (Number(s.goal) === n ? " selected" : "") + '>' + faNum(n) + ' امتیاز</option>';
        }).join("")
      + '</select></label>'
      + '<label class="field"><span>سرعت گفتار تلفظ</span>'
      + '<input id="set-rate" type="range" min="0.6" max="1.2" step="0.05" value="' + esc(s.rate) + '" />'
      + '</label>'
      + '<label class="field" style="margin-bottom:0"><span>حالت مربی</span>'
      + '<select id="set-mode">'
      + '<option value="auto"' + (s.aiMode === "auto" ? " selected" : "") + '>خودکار (آنلاین اگر کلید باشد)</option>'
      + '<option value="local"' + (s.aiMode === "local" ? " selected" : "") + '>فقط محلی (بدون اینترنت)</option>'
      + '<option value="online"' + (s.aiMode === "online" ? " selected" : "") + '>فقط آنلاین</option>'
      + '</select></label>'
      + '</div>';

    h += '<div class="card">'
      + '<h2 class="card-title">اتصال به هوش مصنوعی</h2>'
      + '<p class="muted tiny">کلید فقط روی همین دستگاه می‌ماند و درخواست‌ها مستقیم از دستگاه به سرویس می‌رود. '
      + 'هر سرویس سازگار با OpenAI کار می‌کند (OpenAI، OpenRouter، Groq و…).</p>'
      + '<label class="field"><span>آدرس سرویس</span>'
      + '<input id="set-base" class="input en" type="text" value="' + esc(s.baseUrl) + '" placeholder="https://api.openai.com/v1" /></label>'
      + '<label class="field"><span>نام مدل</span>'
      + '<input id="set-model" class="input en" type="text" value="' + esc(s.model) + '" placeholder="gpt-4o-mini" /></label>'
      + '<label class="field"><span>کلید API</span>'
      + '<input id="set-key" class="input en" type="password" value="' + esc(s.apiKey) + '" placeholder="sk-..." autocomplete="off" /></label>'
      + '<button class="btn btn-soft btn-block" data-act="test-api">آزمودن اتصال</button>'
      + '<div class="muted tiny" id="api-status"></div>'
      + '</div>';

    h += '<div class="card">'
      + '<h2 class="card-title">درباره‌ی برنامه</h2>'
      + '<p class="muted small">LinguaStep یک مسیر کامل A1 تا C2 است: هر درس یک نکته‌ی گرامری، '
      + faNum(6) + ' واژه با مثال و یک مکالمه دارد و تمرین‌ها از همان محتوا ساخته می‌شوند. '
      + 'واژه‌ها با مرور فاصله‌دار به حافظه‌ی بلندمدت منتقل می‌شوند.</p>'
      + '<button class="btn btn-ghost btn-block" data-act="reset">پاک کردن پیشرفت و شروع از نو</button>'
      + '</div>';

    h += '</div>';
    return h;
  }

  /* ================== تعامل‌ها ================== */
  function onClick(e) {
    var t = e.target.closest ? e.target.closest("[data-act]") : null;
    if (!t) return;
    var act = t.getAttribute("data-act");

    if (act === "go") {
      var to = t.getAttribute("data-to");
      if (location.hash === to) render();
      else location.hash = to;
      return;
    }

    if (act === "open-unit") {
      var unitId = t.getAttribute("data-unit");
      if (!UNIT_MAP[unitId]) return;
      initLesson(unitId);
      if (location.hash === "#/lesson/" + unitId) render();
      else location.hash = "#/lesson/" + unitId;
      return;
    }

    if (act === "speak") {
      speak(t.getAttribute("data-text"));
      return;
    }

    /* --- درس --- */
    if (act === "stage") {
      if (!lesson) return;
      lesson.stage = t.getAttribute("data-stage");
      lesson.vocabIdx = 0;
      lesson.flipped = false;
      lesson.ui = { sel: -1, checked: false, ok: false, order: [], typed: "" };
      render();
      return;
    }
    if (act === "flip") {
      if (!lesson) return;
      lesson.flipped = true;
      render();
      return;
    }
    if (act === "vocab-next") {
      if (!lesson) return;
      var rec = UNIT_MAP[lesson.unitId];
      if (lesson.vocabIdx < rec.unit.vocab.length - 1) {
        lesson.vocabIdx++;
        lesson.flipped = false;
        render();
      } else {
        lesson.stage = "dialogue";
        render();
      }
      return;
    }
    if (act === "vocab-prev") {
      if (!lesson || lesson.vocabIdx === 0) return;
      lesson.vocabIdx--;
      lesson.flipped = false;
      render();
      return;
    }
    if (act === "option") {
      if (!lesson || lesson.ui.checked) return;
      lesson.ui.sel = Number(t.getAttribute("data-i"));
      render();
      return;
    }
    if (act === "token-add") {
      if (!lesson || lesson.ui.checked) return;
      lesson.ui.order.push(Number(t.getAttribute("data-i")));
      render();
      return;
    }
    if (act === "token-remove") {
      if (!lesson || lesson.ui.checked) return;
      var idx = Number(t.getAttribute("data-i"));
      lesson.ui.order = lesson.ui.order.filter(function (x) { return x !== idx; });
      render();
      return;
    }
    if (act === "ex-check") {
      if (!lesson) return;
      var ex = lesson.ex[lesson.exIdx];
      var ok = false;
      if (ex.type === "type") {
        var inp = document.getElementById("type-answer");
        var val = inp ? inp.value : (lesson.ui.typed || "");
        ok = norm(val) !== "" && norm(val) === norm(ex.answer);
        if (norm(val) === "") { toast("پاسخ را بنویس."); return; }
      } else if (ex.type === "order") {
        if (!lesson.ui.order.length) { toast("اول واژه‌ها را بچین."); return; }
        var built = lesson.ui.order.map(function (i) { return ex.tokens[i]; }).join(" ");
        ok = norm(built) === norm(ex.answer);
      } else {
        if (lesson.ui.sel < 0) { toast("یک گزینه را انتخاب کن."); return; }
        ok = (ex.options[lesson.ui.sel] === ex.answer);
      }
      lesson.ui.checked = true;
      lesson.ui.ok = ok;
      if (ok) { lesson.correct++; addXp(5); }
      save();
      render();
      return;
    }
    if (act === "ex-next") {
      if (!lesson) return;
      if (lesson.exIdx >= lesson.ex.length - 1) {
        lesson.stage = "done";
        finishLesson();
      } else {
        lesson.exIdx++;
        lesson.ui = { sel: -1, checked: false, ok: false, order: [], typed: "" };
      }
      render();
      return;
    }
    if (act === "restart") {
      if (!lesson) return;
      initLesson(lesson.unitId);
      render();
      return;
    }

    /* --- مرور --- */
    if (act === "reveal") {
      reviewRevealed = true;
      render();
      return;
    }
    if (act === "free-review") {
      var learned = WORDS.filter(function (w) { return !!S.cards[w.key]; });
      if (!learned.length) { toast("اول یک درس را کامل کن."); return; }
      reviewQueue = sample(learned, Math.min(8, learned.length)).map(function (w) { return w.key; });
      reviewRevealed = false;
      render();
      return;
    }
    if (act === "grade") {
      var list = reviewList();
      var w0 = list[0];
      if (w0) {
        gradeCard(w0.key, t.getAttribute("data-g") === "1");
        if (reviewQueue) {
          reviewQueue.shift();
          if (!reviewQueue.length) reviewQueue = null;
        }
      }
      reviewRevealed = false;
      render();
      return;
    }

    /* --- مربی --- */
    if (act === "chip") {
      sendTutor(t.getAttribute("data-text"));
      return;
    }
    if (act === "send") {
      var input = document.getElementById("chat-input");
      sendTutor(input ? input.value : draft);
      return;
    }
    if (act === "mic") {
      var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) { toast("تشخیص گفتار در این مرورگر پشتیبانی نمی‌شود."); return; }
      try {
        var rec2 = new SR();
        rec2.lang = "en-US";
        rec2.interimResults = false;
        rec2.maxAlternatives = 1;
        rec2.onresult = function (ev) {
          var txt = ev.results[0][0].transcript;
          draft = txt;
          var el = document.getElementById("chat-input");
          if (el) el.value = txt;
        };
        rec2.onerror = function () { toast("صدایی شنیده نشد."); };
        rec2.start();
        toast("انگلیسی صحبت کن…");
      } catch (err) {
        toast("دسترسی به میکروفون ممکن نشد.");
      }
      return;
    }

    /* --- تنظیمات --- */
    if (act === "test-api") {
      var st = document.getElementById("api-status");
      if (!aiOnline()) { if (st) st.textContent = "اول آدرس، مدل و کلید را وارد کن."; return; }
      if (st) st.textContent = "در حال بررسی…";
      apiReply().then(function () {
        if (st) st.textContent = "اتصال برقرار است.";
      }).catch(function (err) {
        if (st) st.textContent = "ناموفق: " + (err && err.message ? err.message : "خطای شبکه");
      });
      return;
    }
    if (act === "reset") {
      if (!window.confirm("همه‌ی پیشرفت، واژه‌ها و گفت‌وگوها پاک شود؟")) return;
      var settings = S.settings;
      S = freshState();
      S.settings = settings;
      save();
      lesson = null;
      reviewQueue = null;
      toast("پیشرفت پاک شد.");
      render();
      return;
    }
  }

  function onInput(e) {
    var t = e.target;
    if (!t || !t.id) return;
    if (t.id === "chat-input") { draft = t.value; return; }
    if (t.id === "type-answer") { if (lesson) lesson.ui.typed = t.value; return; }
    if (t.id === "set-goal") { S.settings.goal = Number(t.value) || 50; save(); return; }
    if (t.id === "set-rate") { S.settings.rate = Number(t.value) || 0.95; save(); return; }
    if (t.id === "set-mode") { S.settings.aiMode = t.value; save(); render(); return; }
    if (t.id === "set-base") { S.settings.baseUrl = t.value.trim(); save(); return; }
    if (t.id === "set-model") { S.settings.model = t.value.trim(); save(); return; }
    if (t.id === "set-key") { S.settings.apiKey = t.value.trim(); save(); return; }
  }

  function onKeyDown(e) {
    if (!e.target || e.target.id !== "chat-input") return;
    if (e.key === "Enter" || e.keyCode === 13) {
      e.preventDefault();
      sendTutor(e.target.value);
    }
  }

  /* ================== راه‌اندازی ================== */
  document.addEventListener("click", onClick);
  app.addEventListener("input", onInput);
  app.addEventListener("change", onInput);
  app.addEventListener("keydown", onKeyDown);
  window.addEventListener("hashchange", render);

  if (!location.hash) location.hash = "#/home";
  render();
})();
