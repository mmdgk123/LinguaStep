/* ===========================================================
   LinguaStep — موتور «مربی» (حالت محلی)
   بدون اینترنت و بدون کلید API کار می‌کند:
   ۱) اصلاح جمله‌های انگلیسی
   ۲) معنی و مثال واژه‌های درس‌ها
   ۳) توضیح نکته‌های گرامری هر درس
   ۴) تمرین چهارگزینه‌ای کوتاه
   اگر کلید API در تنظیمات وارد شده باشد، پرسش‌های آزاد به مدل آنلاین می‌رود.
   =========================================================== */

window.Tutor = (function () {
  "use strict";

  var ALL = [];
  (window.CURRICULUM || []).forEach(function (lv) {
    lv.units.forEach(function (u) {
      u.vocab.forEach(function (v) {
        ALL.push({ w: v.w, fa: v.fa, pos: v.pos, ex: v.ex, unit: u, level: lv });
      });
    });
  });

  /* کلیدواژه‌ها → درس گرامری مربوطه (ترتیب مهم است: خاص‌ترها بالا) */
  var TOPICS = [
    { unit: "b1u1", keys: ["present perfect", "حال کامل", "have been", "has been", "since", "for"] },
    { unit: "c2u2", keys: ["argument", "استدلال", "fallacy", "مغالطه", "nominalisation", "اسم‌سازی"] },
    { unit: "c2u1", keys: ["nuance", "register", "connotation", "ظرافت", "بار معنایی"] },
    { unit: "c2u3", keys: ["rhetoric", "delivery", "سخنرانی", "تأکید", "emphasis", "inversion"] },
    { unit: "c1u1", keys: ["idiom", "اصطلاح", "collocation", "همنشینی"] },
    { unit: "c1u2", keys: ["academic", "آکادمیک", "hedging", "نوشتار", "cohesion", "پیوند"] },
    { unit: "c1u3", keys: ["negotiat", "مذاکره", "polite", "مؤدب", "softener"] },
    { unit: "b2u1", keys: ["conditional", "شرطی", "wish", "آرزو"] },
    { unit: "b2u2", keys: ["reported speech", "نقل قول", "reporting"] },
    { unit: "b2u3", keys: ["passive", "مجهول"] },
    { unit: "b1u2", keys: ["comparative", "superlative", "مقایسه", "تفضیلی", "نظر دادن"] },
    { unit: "b1u3", keys: ["modal", "should", "must", "could", "افعال کمکی", "باید"] },
    { unit: "a2u1", keys: ["past simple", "گذشته ساده", "گذشته", "did"] },
    { unit: "a2u2", keys: ["going to", "will", "آینده", "future"] },
    { unit: "a2u3", keys: ["preposition", "حروف اضافه", "in on at"] },
    { unit: "a1u3", keys: ["article", "حرف تعریف", "there is", "there are", "a an the"] },
    { unit: "a1u2", keys: ["present simple", "حال ساده", "simple present", "سوم شخص"] },
    { unit: "a1u1", keys: ["to be", "am is are", "am/is/are", "فعل بودن", "بودن"] }
  ];

  var pending = null;

  /* ---------- ابزارها ---------- */
  function norm(s) {
    return String(s || "").toLowerCase()
      .replace(/[.,!?;:"'«»؟،]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }
  function shuffle(a) {
    var r = a.slice();
    for (var i = r.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = r[i]; r[i] = r[j]; r[j] = t;
    }
    return r;
  }
  function pctLatin(s) {
    var l = (s.match(/[a-zA-Z]/g) || []).length;
    var p = (s.match(/[\u0600-\u06FF]/g) || []).length;
    return (l + p) ? l / (l + p) : 0;
  }
  function toWesternDigits(s) {
    var fa = "۰۱۲۳۴۵۶۷۸۹", ar = "٠١٢٣٤٥٦٧٨٩";
    return String(s).replace(/[۰-۹٠-٩]/g, function (ch) {
      var i = fa.indexOf(ch);
      if (i < 0) i = ar.indexOf(ch);
      return i >= 0 ? String(i) : ch;
    });
  }

  /* ---------- واژه‌نامه ---------- */
  function lookupEn(q) {
    var t = String(q).toLowerCase().replace(/[^a-z' -]/g, " ").replace(/\s+/g, " ").trim();
    if (!t) return null;
    var i, hit = null;
    for (i = 0; i < ALL.length; i++) { if (ALL[i].w.toLowerCase() === t) return ALL[i]; }
    for (i = 0; i < ALL.length; i++) { if (ALL[i].w.toLowerCase().indexOf(t) === 0) { hit = ALL[i]; break; } }
    if (hit) return hit;
    for (i = 0; i < ALL.length; i++) { if (ALL[i].w.toLowerCase().indexOf(t) >= 0) { hit = ALL[i]; break; } }
    return hit;
  }
  function lookupFa(q) {
    var t = String(q).trim();
    if (!t) return null;
    var i;
    for (i = 0; i < ALL.length; i++) { if (ALL[i].fa === t) return ALL[i]; }
    for (i = 0; i < ALL.length; i++) { if (ALL[i].fa.indexOf(t) >= 0) return ALL[i]; }
    return null;
  }

  /* ---------- اصلاح جمله ---------- */
  function correctEnglish(input) {
    var s = String(input).trim().replace(/\s+/g, " ");
    var notes = [];
    function add(n) { if (notes.indexOf(n) < 0) notes.push(n); }

    var rules = [
      { re: /\bi\b/g, to: "I", note: "ضمیر I همیشه با حرف بزرگ نوشته می‌شود." },
      { re: /\bI\s+is\b/g, to: "I am", note: "با I از am استفاده می‌کنیم." },
      { re: /\bI\s+are\b/g, to: "I am", note: "با I از am استفاده می‌کنیم." },
      { re: /\b(he|she|it)\s+are\b/gi, to: "$1 is", note: "با he/she/it فعل is می‌آید." },
      { re: /\b(you|we|they)\s+is\b/gi, to: "$1 are", note: "با you/we/they فعل are می‌آید." },
      { re: /\b(he|she|it)\s+don'?t\b/gi, to: "$1 doesn't", note: "در سوم‌شخص مفرد doesn't می‌آید، نه don't." },
      { re: /\b(he|she|it)\s+do\s+not\b/gi, to: "$1 does not", note: "در سوم‌شخص مفرد does not می‌آید." },
      { re: /\b(he|she|it)\s+have\b/gi, to: "$1 has", note: "با he/she/it از has استفاده می‌کنیم." },
      { re: /\bpeoples\b/gi, to: "people", note: "people خودش جمع است و s نمی‌گیرد." },
      { re: /\binformations\b/gi, to: "information", note: "information غیرقابل شمارش است." },
      { re: /\badvices\b/gi, to: "advice", note: "advice غیرقابل شمارش است." },
      { re: /\bmore\s+better\b/gi, to: "better", note: "better خودش صفت تفضیلی است." },
      { re: /\bdidn'?t\s+went\b/gi, to: "didn't go", note: "بعد از did/didn't فعل به شکل ساده می‌آید." },
      { re: /\bdid\s+not\s+went\b/gi, to: "did not go", note: "بعد از did فعل به شکل ساده می‌آید." },
      { re: /\bexplain\s+me\b/gi, to: "explain to me", note: "explain با to می‌آید: explain to me." },
      { re: /\bdiscuss\s+about\b/gi, to: "discuss", note: "discuss حرف اضافه نمی‌خواهد." },
      { re: /\bsince\s+([0-9]+)\s+years?\b/gi, to: "for $1 years", note: "برای مدت زمان for به کار می‌رود؛ since برای نقطه‌ی شروع است." },
      { re: /\bmany\s+(money|water|information|time)\b/gi, to: "much $1", note: "با اسم‌های غیرقابل شمارش much می‌آید." },
      { re: /\bI\s+am\s+agree\b/gi, to: "I agree", note: "agree خودش فعل است: I agree." },
      { re: /\bI\s+very\s+like\b/gi, to: "I really like", note: "برای فعل از really استفاده کن، نه very." },
      { re: /\b(he|she|it)\s+go\b/gi, to: "$1 goes", note: "سوم‌شخص مفرد s می‌گیرد: goes." },
      { re: /\bgood\s+in\b/gi, to: "good at", note: "ساختار درست good at است." }
    ];

    rules.forEach(function (r) {
      var test = new RegExp(r.re.source, r.re.flags);
      if (test.test(s)) {
        s = s.replace(new RegExp(r.re.source, r.re.flags), r.to);
        add(r.note);
      }
    });

    /* نکته‌های تشخیصی (بدون تغییر خودکار جمله) */
    if (/\b(yesterday|last night|last week|last month|last year)\b|\bago\b/i.test(s) &&
        /\b(go|see|eat|buy|come|take|make|do|say|get|visit|work|play)\b/i.test(s)) {
      add("نشانه‌ی زمان گذشته داری (yesterday / last week / ago)، اما فعل ساده است؛ شکل گذشته را به کار ببر: go → went، see → saw.");
    }
    if (/\bam\b|\bis\b|\bare\b/i.test(s) && /\bI\s+am\s+\w+ing\b/i.test(s) === false && /\byesterday\b/i.test(s)) {
      add("در جمله‌ی گذشته از was/were استفاده کن، نه am/is/are.");
    }

    if (s && /^[a-z]/.test(s)) s = s.charAt(0).toUpperCase() + s.slice(1);
    s = s.replace(/\benglish\b/gi, "English");
    if (s && !/[.!?]$/.test(s)) s += ".";
    if (/\.$/.test(s) && /^(what|where|when|why|who|whose|how|do|does|did|is|are|am|was|were|can|could|would|will|should|have|has)\b/i.test(s)) {
      s = s.replace(/\.$/, "?");
    }

    return { corrected: s, notes: notes };
  }

  /* ---------- پاسخ‌ها ---------- */
  function intro() {
    return "سلام! من مربی LinguaStep هستم. در حالت محلی (بدون اینترنت) این کارها را می‌کنم:\n"
      + "• جمله‌ی انگلیسی‌ات را اصلاح می‌کنم — کافی است انگلیسی بنویسی.\n"
      + "• معنی واژه‌های درس‌ها را با مثال می‌گویم: «معنی evidence چیست؟»\n"
      + "• نکته‌ی گرامری را توضیح می‌دهم: «فرق will و going to چیست؟»\n"
      + "• تمرین کوتاه می‌دهم: «یک تمرین بده».\n"
      + "برای گفت‌وگوی آزاد، کلید API را در تنظیمات وارد کن.";
  }

  function grammarReply(unitId) {
    var u = null;
    (window.CURRICULUM || []).forEach(function (lv) {
      lv.units.forEach(function (x) { if (x.id === unitId) u = x; });
    });
    if (!u) return null;
    var g = u.grammar;
    return "**" + g.title + "**\n" + g.body + "\n\nمثال‌ها:\n"
      + g.examples.map(function (e) { return "• " + e.en + " — " + e.fa; }).join("\n")
      + "\n\nدرس مربوطه: «" + u.title + "».";
  }

  function makeQuiz() {
    var w = ALL[Math.floor(Math.random() * ALL.length)];
    var opts = [w.fa];
    var pool = ALL.filter(function (x) { return x.fa !== w.fa; });
    var guard = 0;
    while (opts.length < 3 && pool.length && guard < 40) {
      guard++;
      var r = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
      if (opts.indexOf(r.fa) < 0) opts.push(r.fa);
    }
    opts = shuffle(opts);
    pending = { answer: w.fa, idx: opts.indexOf(w.fa) + 1, word: w.w };
    return "تمرین کوتاه — معنی **" + w.w + "** (" + w.pos + ") چیست؟\n"
      + opts.map(function (o, i) { return (i + 1) + ") " + o; }).join("\n")
      + "\nپاسخ را با شماره یا خودِ واژه بنویس.";
  }

  function grade(raw) {
    var t = toWesternDigits(raw);
    var n = parseInt(t.replace(/[^0-9]/g, ""), 10);
    if (!n) return null;
    if (n === pending.idx) return "درست است. آفرین — واژه‌ی " + pending.word + " را در حافظه ثبت کردم.";
    return "نه، پاسخ درست: **" + pending.answer + "**. یک بار دیگر مرور کن و بعد بپرس «یک تمرین بده».";
  }

  function correctReply(raw) {
    var r = correctEnglish(raw);
    if (!r.corrected) return "یک جمله‌ی انگلیسی بنویس تا اصلاحش کنم.";
    var out = "**جمله‌ی اصلاح‌شده:**\n" + r.corrected;
    if (r.notes.length) out += "\n\n**نکته‌ها:**\n" + r.notes.map(function (n) { return "• " + n; }).join("\n");
    else out += "\n\nمشکل واضحی پیدا نکردم؛ ساختارت خوب است. حالا همان جمله را با یک کلمه‌ی جدید از درس‌ها بازنویسی کن.";
    return out;
  }

  function translateReply(raw) {
    var m = raw.match(/[a-zA-Z][a-zA-Z' ]{1,40}/);
    if (m) {
      var words = m[0].trim().split(/\s+/);
      if (words.length > 3) return null; /* جمله است، نه واژه */
      var hit = lookupEn(m[0]);
      if (hit) {
        return "**" + hit.w + "** " + hit.pos + " — " + hit.fa
          + "\nمثال: " + hit.ex
          + "\n(سطح " + hit.level.code + " · درس «" + hit.unit.title + "»)";
      }
    }
    var cleaned = raw.replace(/ترجمه|معنی|یعنی|چیست|کن|کنی|کنید|کنم|به انگلیسی|انگلیسی|چی|است|را|از|؟|\?/g, " ").trim();
    var hit2 = lookupFa(cleaned);
    if (hit2) {
      return "«" + cleaned + "» به انگلیسی می‌شود **" + hit2.w + "** " + hit2.pos
        + ".\nمثال: " + hit2.ex
        + "\n(سطح " + hit2.level.code + ")";
    }
    return "این واژه را در واژه‌نامه‌ی درس‌ها پیدا نکردم. جمله را در بافت بفرست تا اصلاح و توضیح بدهم.";
  }

  /* آیا عبارت کلیدی در متن هست؟ برای کلیدواژه‌های لاتین مرز واژه رعایت می‌شود */
  function containsKey(text, key) {
    var k = norm(key);
    if (!k) return false;
    if (/^[a-z0-9 ']+$/.test(k)) {
      var re = new RegExp("(^|[^a-z])" + k + "([^a-z]|$)");
      return re.test(text);
    }
    return text.indexOf(k) >= 0;
  }

  /* ---------- API عمومی ---------- */
  function reply(text) {
    var raw = String(text || "").trim();
    if (!raw) return null;
    var t = norm(raw);

    if (pending) {
      var g = grade(raw);
      if (g) { pending = null; return g; }
      pending = null;
    }

    var latinWords = raw.match(/[a-zA-Z']+/g) || [];
    var wantsTranslate = /(ترجمه|معنی|یعنی|translate|meaning)/.test(t);

    if (wantsTranslate) {
      var tr = translateReply(raw);
      if (tr) return tr;
      if (latinWords.length >= 3) return correctReply(raw);
    }

    var wantsCorrection = /(درست|اصلاح|تصحیح|غلط|correct)/.test(t);
    if (wantsCorrection || (pctLatin(raw) > 0.8 && latinWords.length >= 3)) {
      return correctReply(raw);
    }

    for (var i = 0; i < TOPICS.length; i++) {
      var tp = TOPICS[i];
      for (var k = 0; k < tp.keys.length; k++) {
        if (containsKey(t, tp.keys[k])) {
          var gr = grammarReply(tp.unit);
          if (gr) return gr;
        }
      }
    }

    if (/(تمرین|آزمون|کوییز|امتحان|بده|quiz|test)/.test(t)) return makeQuiz();

    if (/^(سلام|درود|hi|hello|hey)(\s|$)/.test(t)) return intro();
    if (/(کمک|چه کار|چیکار|help|قابلیت|چی میتونی|چه میتونی)/.test(t)) return intro();

    return null;
  }

  return {
    reply: reply,
    correct: correctEnglish,
    hasPending: function () { return !!pending; }
  };
})();
