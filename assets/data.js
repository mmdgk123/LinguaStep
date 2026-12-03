/* ===========================================================
   LinguaStep — آموزش انگلیسی از مبتدی تا حرفه‌ای
   داده‌های آموزشی: ۶ سطح (A1 → C2)، ۱۸ درس، ۱۰۸ واژه
   ساختار هر درس:
   { id, title, goal,
     grammar: { title, body, examples:[{en, fa}] },
     vocab:   [{ w, fa, pos, ex }],
     dialogue:[{ who, en, fa }] }
   =========================================================== */

window.CURRICULUM = [
  {
    id: "a1",
    code: "A1",
    title: "مبتدی",
    desc: "شروع از صفر: احوال‌پرسی، زندگی روزمره، خرید",
    units: [
      {
        id: "a1u1",
        title: "احوال‌پرسی و معرفی خود",
        goal: "خودت را معرفی کنی، بپرسی طرف مقابل کیست و از کجا آمده",
        grammar: {
          title: "فعل to be: am / is / are",
          body: "برای معرفی خود، گفتن ملیت، شغل و حالت از فعل to be استفاده می‌کنیم. با I از am، با he/she/it از is و با you/we/they از are استفاده می‌شود. در فارسی این فعل معمولاً ترجمه نمی‌شود: «من دانش‌آموز» = I am a student.",
          examples: [
            { en: "I am a student.", fa: "من دانش‌آموزم." },
            { en: "She is from Iran.", fa: "او اهل ایران است." },
            { en: "They are at home.", fa: "آن‌ها خانه هستند." }
          ]
        },
        vocab: [
          { w: "hello", fa: "سلام", pos: "interj.", ex: "Hello! My name is Ali." },
          { w: "name", fa: "نام", pos: "n.", ex: "What is your name?" },
          { w: "nice", fa: "خوب، دلپذیر", pos: "adj.", ex: "It is nice to meet you." },
          { w: "meet", fa: "ملاقات کردن", pos: "v.", ex: "Nice to meet you too." },
          { w: "friend", fa: "دوست", pos: "n.", ex: "She is my best friend." },
          { w: "goodbye", fa: "خداحافظ", pos: "interj.", ex: "Goodbye! See you tomorrow." }
        ],
        dialogue: [
          { who: "Sara", en: "Hi! I'm Sara. What's your name?", fa: "سلام! من سارا هستم. اسم تو چیه؟" },
          { who: "Reza", en: "Hello, Sara. I'm Reza. Nice to meet you.", fa: "سلام سارا. من رضا هستم. از آشنایی با تو خوشحالم." },
          { who: "Sara", en: "Nice to meet you too. Where are you from?", fa: "من هم خوشحالم. اهل کجایی؟" },
          { who: "Reza", en: "I'm from Tehran. And you?", fa: "من اهل تهرانم. تو چی؟" },
          { who: "Sara", en: "I'm from Shiraz. Welcome to our class!", fa: "من اهل شیرازم. به کلاس ما خوش آمدی!" }
        ]
      },
      {
        id: "a1u2",
        title: "روزمره‌ها و برنامه‌ی روز",
        goal: "درباره‌ی کارهای روزانه‌ات حرف بزنی و ساعت بگویی",
        grammar: {
          title: "حال ساده (Present Simple)",
          body: "برای عادت‌ها و کارهای تکراری از حال ساده استفاده می‌کنیم. فعل با I/you/we/they بدون تغییر می‌آید، اما با he/she/it به آخر فعل s (یا es) اضافه می‌شود. برای منفی و سؤالی از do/does کمک می‌گیریم.",
          examples: [
            { en: "I wake up at seven.", fa: "من ساعت هفت بیدار می‌شوم." },
            { en: "She works in a bank.", fa: "او در یک بانک کار می‌کند." },
            { en: "We don't work on Fridays.", fa: "ما جمعه‌ها کار نمی‌کنیم." }
          ]
        },
        vocab: [
          { w: "wake up", fa: "بیدار شدن", pos: "phr. v.", ex: "I wake up at seven every day." },
          { w: "breakfast", fa: "صبحانه", pos: "n.", ex: "I have breakfast at home." },
          { w: "work", fa: "کار کردن", pos: "v.", ex: "She works in a small office." },
          { w: "usually", fa: "معمولاً", pos: "adv.", ex: "I usually walk to work." },
          { w: "evening", fa: "عصر، شب", pos: "n.", ex: "We watch TV in the evening." },
          { w: "early", fa: "زود", pos: "adv.", ex: "He goes to bed early." }
        ],
        dialogue: [
          { who: "Ali", en: "What time do you usually wake up?", fa: "معمولاً چه ساعتی بیدار می‌شوی؟" },
          { who: "Mina", en: "I wake up at seven and have breakfast.", fa: "ساعت هفت بیدار می‌شوم و صبحانه می‌خورم." },
          { who: "Ali", en: "Do you work in the morning?", fa: "صبح‌ها کار می‌کنی؟" },
          { who: "Mina", en: "Yes, I work from nine to five. In the evening I study English.", fa: "بله، از نه تا پنج کار می‌کنم. عصرها انگلیسی می‌خوانم." }
        ]
      },
      {
        id: "a1u3",
        title: "خرید و پیدا کردن آدرس",
        goal: "قیمت بپرسی، بگویی گران است یا ارزان و جایی را نشان بدهی",
        grammar: {
          title: "a / an / the و there is / there are",
          body: "برای اسم قابل‌شمارش مفرد و نامشخص از a/an و برای اسم مشخص از the استفاده می‌کنیم. برای گفتن «وجود دارد» از there is (مفرد) و there are (جمع) استفاده می‌شود.",
          examples: [
            { en: "There is a market near my house.", fa: "یک بازار نزدیک خانه‌ی من هست." },
            { en: "There are two shops on this street.", fa: "در این خیابان دو مغازه هست." },
            { en: "The ticket is expensive.", fa: "بلیت گران است." }
          ]
        },
        vocab: [
          { w: "price", fa: "قیمت", pos: "n.", ex: "The price is too high." },
          { w: "cheap", fa: "ارزان", pos: "adj.", ex: "This shirt is cheap." },
          { w: "expensive", fa: "گران", pos: "adj.", ex: "That phone is expensive." },
          { w: "buy", fa: "خریدن", pos: "v.", ex: "I want to buy some bread." },
          { w: "near", fa: "نزدیک", pos: "adj./prep.", ex: "The market is near my house." },
          { w: "money", fa: "پول", pos: "n.", ex: "I don't have enough money." }
        ],
        dialogue: [
          { who: "Tom", en: "Excuse me, how much is this bag?", fa: "ببخشید، این کیف چند است؟" },
          { who: "Sara", en: "It's twenty dollars.", fa: "بیست دلار است." },
          { who: "Tom", en: "That's expensive. Is there a cheaper one?", fa: "گران است. ارزان‌تر هم هست؟" },
          { who: "Sara", en: "Yes, there is a small shop near the station.", fa: "بله، یک مغازه‌ی کوچک نزدیک ایستگاه هست." }
        ]
      }
    ]
  },
  {
    id: "a2",
    code: "A2",
    title: "پایه",
    desc: "گذشته، آینده و سفر: حرف زدن درباره‌ی اتفاقات",
    units: [
      {
        id: "a2u1",
        title: "دیروز چه کار کردی؟",
        goal: "درباره‌ی کارهای تمام‌شده در گذشته تعریف کنی",
        grammar: {
          title: "گذشته ساده (Past Simple)",
          body: "برای کارهایی که در گذشته تمام شده‌اند از گذشته ساده استفاده می‌کنیم. افعال باقاعده ed می‌گیرند (visit → visited) و افعال بی‌قاعده شکل خودشان را دارند (go → went, buy → bought). در منفی و سؤالی از did استفاده می‌کنیم و فعل به شکل ساده برمی‌گردد.",
          examples: [
            { en: "I visited my aunt yesterday.", fa: "دیروز خاله‌ام را دیدم." },
            { en: "She bought a new phone last week.", fa: "او هفته‌ی پیش یک گوشی نو خرید." },
            { en: "We didn't go to the party.", fa: "ما به مهمانی نرفتیم." }
          ]
        },
        vocab: [
          { w: "yesterday", fa: "دیروز", pos: "adv.", ex: "I visited my aunt yesterday." },
          { w: "visit", fa: "بازدید کردن", pos: "v.", ex: "We visited the museum last week." },
          { w: "bought", fa: "خرید (گذشته‌ی buy)", pos: "v.", ex: "She bought a new phone." },
          { w: "tired", fa: "خسته", pos: "adj.", ex: "I was tired after work." },
          { w: "ago", fa: "پیش", pos: "adv.", ex: "They moved here two years ago." },
          { w: "remember", fa: "به یاد آوردن", pos: "v.", ex: "I remember that day well." }
        ],
        dialogue: [
          { who: "Reza", en: "What did you do yesterday?", fa: "دیروز چه کار کردی؟" },
          { who: "Nina", en: "I visited my grandmother and we cooked together.", fa: "به دیدن مادربزرگم رفتم و با هم غذا پختیم." },
          { who: "Reza", en: "Did you buy anything?", fa: "چیزی خریدی؟" },
          { who: "Nina", en: "I bought a new book, but I didn't read it.", fa: "یک کتاب نو خریدم، اما آن را نخواندم." }
        ]
      },
      {
        id: "a2u2",
        title: "برنامه‌های آینده",
        goal: "قرار بگذاری و درباره‌ی برنامه‌های آینده حرف بزنی",
        grammar: {
          title: "will و be going to",
          body: "برای تصمیم لحظه‌ای، پیش‌بینی و وعده از will استفاده می‌کنیم. برای برنامه‌ای که از قبل تصمیم گرفته‌ای، be going to طبیعی‌تر است. هر دو با فعل ساده می‌آیند.",
          examples: [
            { en: "I'll call you tonight.", fa: "امشب بهت زنگ می‌زنم." },
            { en: "We are going to travel next month.", fa: "قرار است ماه آینده سفر کنیم." },
            { en: "It will probably rain tomorrow.", fa: "فردا احتمالاً باران می‌آید." }
          ]
        },
        vocab: [
          { w: "tomorrow", fa: "فردا", pos: "adv.", ex: "I will call you tomorrow." },
          { w: "plan", fa: "برنامه، برنامه‌ریزی کردن", pos: "n./v.", ex: "We plan to travel in June." },
          { w: "probably", fa: "احتمالاً", pos: "adv.", ex: "It will probably rain." },
          { w: "weekend", fa: "آخر هفته", pos: "n.", ex: "What are you doing this weekend?" },
          { w: "free", fa: "آزاد، بیکار", pos: "adj.", ex: "Are you free on Friday?" },
          { w: "meet up", fa: "قرار گذاشتن", pos: "phr. v.", ex: "Let's meet up after work." }
        ],
        dialogue: [
          { who: "Ben", en: "What are you going to do this weekend?", fa: "این آخر هفته چه کار می‌کنی؟" },
          { who: "Sara", en: "I'm going to visit my family. And you?", fa: "می‌روم خانواده‌ام را ببینم. تو چی؟" },
          { who: "Ben", en: "I'll probably stay home and study.", fa: "احتمالاً خانه می‌مانم و درس می‌خوانم." },
          { who: "Sara", en: "Let's meet up on Sunday if you're free.", fa: "اگر آزادی یکشنبه همدیگر را ببینیم." }
        ]
      },
      {
        id: "a2u3",
        title: "در سفر و فرودگاه",
        goal: "بلیت، بار و تأخیر پرواز را مدیریت کنی",
        grammar: {
          title: "حروف اضافه‌ی مکان و زمان: in / on / at",
          body: "برای زمان: at برای ساعت، on برای روز و in برای ماه و سال. برای مکان: at برای نقطه‌ی مشخص، on برای سطح و in برای فضای بسته. این‌ها را در بافت یاد بگیر، نه به‌صورت فهرست.",
          examples: [
            { en: "The flight is at 6 p.m.", fa: "پرواز ساعت ۶ بعدازظهر است." },
            { en: "We meet on Monday.", fa: "دوشنبه همدیگر را می‌بینیم." },
            { en: "The passport is in my bag.", fa: "گذرنامه در کیف من است." }
          ]
        },
        vocab: [
          { w: "ticket", fa: "بلیت", pos: "n.", ex: "I booked the ticket online." },
          { w: "luggage", fa: "چمدان و بار", pos: "n.", ex: "My luggage is very heavy." },
          { w: "airport", fa: "فرودگاه", pos: "n.", ex: "We arrived at the airport early." },
          { w: "delay", fa: "تأخیر", pos: "n.", ex: "There was a two-hour delay." },
          { w: "passport", fa: "گذرنامه", pos: "n.", ex: "Don't forget your passport." },
          { w: "arrive", fa: "رسیدن", pos: "v.", ex: "The train arrives at nine." }
        ],
        dialogue: [
          { who: "Guest", en: "Excuse me, where is the check-in desk?", fa: "ببخشید، باجه‌ی پذیرش کجاست؟" },
          { who: "Staff", en: "It's over there, near the gate.", fa: "آن‌طرف است، نزدیک درِ خروج." },
          { who: "Guest", en: "My flight has a delay, right?", fa: "پرواز من تأخیر دارد، درست است؟" },
          { who: "Staff", en: "Yes, it arrives at nine now. Please keep your passport ready.", fa: "بله، حالا ساعت نه می‌رسد. لطفاً گذرنامه‌تان آماده باشد." }
        ]
      }
    ]
  },
  {
    id: "b1",
    code: "B1",
    title: "متوسط",
    desc: "تجربه‌ها، نظر دادن و ایمیل کاری",
    units: [
      {
        id: "b1u1",
        title: "تجربه‌های زندگی",
        goal: "از تجربه‌هایت بگویی: تا حالا چه کرده‌ای و چه نکرده‌ای",
        grammar: {
          title: "حال کامل (Present Perfect)",
          body: "حال کامل گذشته را به حال وصل می‌کند: تجربه‌ها (بدون ذکر زمان دقیق)، کارهایی که همین حالا تمام شده‌اند و کارهایی که ادامه دارند. ساختار: have/has + قسمت سوم فعل. با since نقطه‌ی شروع و با for مدت زمان می‌آید.",
          examples: [
            { en: "I have never been abroad.", fa: "من هرگز خارج از کشور نبوده‌ام." },
            { en: "She has already finished her work.", fa: "او کارش را همین حالا تمام کرده است." },
            { en: "We have lived here for ten years.", fa: "ما ده سال است که اینجا زندگی می‌کنیم." }
          ]
        },
        vocab: [
          { w: "ever", fa: "تا به حال", pos: "adv.", ex: "Have you ever tried sushi?" },
          { w: "already", fa: "قبلاً، تا الان", pos: "adv.", ex: "She has already left." },
          { w: "yet", fa: "هنوز", pos: "adv.", ex: "I haven't finished yet." },
          { w: "abroad", fa: "خارج از کشور", pos: "adv.", ex: "He has never been abroad." },
          { w: "recently", fa: "اخیراً", pos: "adv.", ex: "We have recently moved." },
          { w: "experience", fa: "تجربه", pos: "n.", ex: "It was a great experience." }
        ],
        dialogue: [
          { who: "Mina", en: "Have you ever been abroad?", fa: "تا حالا خارج از کشور بوده‌ای؟" },
          { who: "Ali", en: "Yes, I have been to Turkey twice.", fa: "بله، دو بار ترکیه بوده‌ام." },
          { who: "Mina", en: "Have you tried the local food there?", fa: "غذای محلی آنجا را امتحان کرده‌ای؟" },
          { who: "Ali", en: "I have already tried almost everything. It was a great experience.", fa: "تقریباً همه‌چیز را امتحان کرده‌ام. تجربه‌ی خوبی بود." }
        ]
      },
      {
        id: "b1u2",
        title: "نظر دادن و مقایسه",
        goal: "نظرت را مؤدبانه بگویی، مقایسه کنی و مخالفت کنی",
        grammar: {
          title: "مقایسه و عبارت‌های نظر دادن",
          body: "برای صفت‌های کوتاه از -er/-est و برای صفت‌های بلند از more/most استفاده می‌کنیم (better و best بی‌قاعده‌اند). برای نظر دادن از I think, In my opinion و It seems to me استفاده کن؛ برای مخالفت نرم: I see your point, however…",
          examples: [
            { en: "This book is more interesting than that one.", fa: "این کتاب از آن یکی جذاب‌تر است." },
            { en: "Tehran is bigger than my city.", fa: "تهران از شهر من بزرگ‌تر است." },
            { en: "In my opinion, travelling is the best teacher.", fa: "به نظر من، سفر بهترین معلم است." }
          ]
        },
        vocab: [
          { w: "prefer", fa: "ترجیح دادن", pos: "v.", ex: "I prefer tea to coffee." },
          { w: "opinion", fa: "نظر", pos: "n.", ex: "In my opinion, this is the best option." },
          { w: "however", fa: "با این حال", pos: "adv.", ex: "It's cheap; however, the quality is low." },
          { w: "suggest", fa: "پیشنهاد کردن", pos: "v.", ex: "I suggest we start earlier." },
          { w: "boring", fa: "خسته‌کننده", pos: "adj.", ex: "The film was boring." },
          { w: "exciting", fa: "هیجان‌انگیز", pos: "adj.", ex: "The match was really exciting." }
        ],
        dialogue: [
          { who: "Sara", en: "In my opinion, this is the best option.", fa: "به نظر من این بهترین گزینه است." },
          { who: "Tom", en: "I see your point; however, it's quite expensive.", fa: "منظورت را می‌فهمم؛ با این حال، خیلی گران است." },
          { who: "Sara", en: "I suggest we compare the prices first.", fa: "پیشنهاد می‌کنم اول قیمت‌ها را مقایسه کنیم." },
          { who: "Tom", en: "Agreed. Let's compare the two plans before Friday.", fa: "موافقم. تا جمعه دو طرح را مقایسه کنیم." }
        ]
      },
      {
        id: "b1u3",
        title: "ایمیل کاری و جلسه",
        goal: "ایمیل مؤدبانه بنویسی و در جلسه درخواستت را بگویی",
        grammar: {
          title: "افعال کمکی: should / could / must",
          body: "should برای توصیه، could برای امکان یا درخواست مؤدبانه و must برای الزام قوی به کار می‌رود. بعد از این افعال فعل به شکل ساده می‌آید و s سوم‌شخص نمی‌گیرد.",
          examples: [
            { en: "You should reply to the email today.", fa: "بهتر است امروز به ایمیل جواب بدهی." },
            { en: "Could you send the file again?", fa: "می‌شود فایل را دوباره بفرستید؟" },
            { en: "We must meet the deadline.", fa: "ما باید مهلت را رعایت کنیم." }
          ]
        },
        vocab: [
          { w: "deadline", fa: "مهلت", pos: "n.", ex: "We must meet the deadline." },
          { w: "colleague", fa: "همکار", pos: "n.", ex: "My colleague will join the meeting." },
          { w: "attach", fa: "پیوست کردن", pos: "v.", ex: "Please attach the file to your email." },
          { w: "reply", fa: "پاسخ دادن", pos: "v.", ex: "I will reply to your email today." },
          { w: "meeting", fa: "جلسه", pos: "n.", ex: "The meeting starts at ten." },
          { w: "schedule", fa: "برنامه‌ی زمانی", pos: "n.", ex: "The schedule has changed." }
        ],
        dialogue: [
          { who: "Manager", en: "Could you attach the report to your email?", fa: "می‌شود گزارش را به ایمیلت پیوست کنی؟" },
          { who: "Sara", en: "Of course. I'll reply before the deadline.", fa: "حتماً. قبل از مهلت پاسخ می‌دهم." },
          { who: "Manager", en: "We must send it to the client today.", fa: "باید امروز آن را به مشتری بفرستیم." },
          { who: "Sara", en: "Understood. I'll ask my colleague to check the schedule.", fa: "فهمیدم. از همکارم می‌خواهم برنامه‌ی زمانی را بررسی کند." }
        ]
      }
    ]
  },
  {
    id: "b2",
    code: "B2",
    title: "متوسط بالا",
    desc: "شرطی‌ها، نقل قول خبری و زبان مجهول",
    units: [
      {
        id: "b2u1",
        title: "تصمیم و احتمال",
        goal: "درباره‌ی شرط‌ها، ریسک و فرصت‌ها دقیق حرف بزنی",
        grammar: {
          title: "شرطی نوع اول و دوم",
          body: "شرطی اول برای احتمال واقعی در آینده است: if + حال ساده، will + فعل. شرطی دوم برای وضعیت خیالی یا غیرواقعی: if + گذشته ساده، would + فعل. برای آرزو و حسرت از wish + گذشته استفاده می‌کنیم.",
          examples: [
            { en: "If you practise daily, you will improve.", fa: "اگر هر روز تمرین کنی، پیشرفت می‌کنی." },
            { en: "If I had more time, I would learn French.", fa: "اگر وقت بیشتری داشتم، فرانسه یاد می‌گرفتم." },
            { en: "I wish I spoke English fluently.", fa: "ای کاش انگلیسی را روان حرف می‌زدم." }
          ]
        },
        vocab: [
          { w: "unless", fa: "مگر اینکه", pos: "conj.", ex: "Unless you practise, you won't improve." },
          { w: "otherwise", fa: "وگرنه", pos: "adv.", ex: "Leave now; otherwise you'll be late." },
          { w: "risk", fa: "ریسک", pos: "n.", ex: "Every decision carries some risk." },
          { w: "decision", fa: "تصمیم", pos: "n.", ex: "It was a difficult decision." },
          { w: "depend", fa: "بستگی داشتن", pos: "v.", ex: "It depends on the budget." },
          { w: "opportunity", fa: "فرصت", pos: "n.", ex: "This is a great opportunity." }
        ],
        dialogue: [
          { who: "Ali", en: "If I had more time, I would take a course.", fa: "اگر وقت بیشتری داشتم، در یک دوره شرکت می‌کردم." },
          { who: "Nina", en: "But you don't have time, unless you change your schedule.", fa: "اما وقت نداری، مگر اینکه برنامه‌ات را عوض کنی." },
          { who: "Ali", en: "I know. Every decision carries a risk.", fa: "می‌دانم. هر تصمیمی ریسکی دارد." },
          { who: "Nina", en: "This is an opportunity, though. Don't waste it.", fa: "با این حال این یک فرصت است. هدرش نده." }
        ]
      },
      {
        id: "b2u2",
        title: "خبر، ادعا و شاهد",
        goal: "حرف دیگران را نقل کنی و بین ادعا و مدرک فرق بگذاری",
        grammar: {
          title: "نقل قول غیرمستقیم (Reported Speech)",
          body: "وقتی حرف کسی را نقل می‌کنیم، زمان یک قدم به عقب می‌رود: حال ساده → گذشته ساده، will → would، can → could. ضمیرها و قیدهای زمان هم تغییر می‌کنند (today → that day).",
          examples: [
            { en: "She said (that) she was tired.", fa: "او گفت خسته است." },
            { en: "He claimed the report was wrong.", fa: "او ادعا کرد گزارش اشتباه است." },
            { en: "They said they would call later.", fa: "آن‌ها گفتند بعداً تماس می‌گیرند." }
          ]
        },
        vocab: [
          { w: "claim", fa: "ادعا کردن", pos: "v.", ex: "They claim the results are accurate." },
          { w: "according to", fa: "به گفته‌ی", pos: "prep. phr.", ex: "According to the report, sales fell." },
          { w: "source", fa: "منبع", pos: "n.", ex: "The source of the data is unclear." },
          { w: "evidence", fa: "شاهد، مدرک", pos: "n.", ex: "There is strong evidence for this." },
          { w: "deny", fa: "انکار کردن", pos: "v.", ex: "He denied the accusation." },
          { w: "likely", fa: "محتمل", pos: "adj.", ex: "A delay is likely." }
        ],
        dialogue: [
          { who: "Reporter", en: "They claim the results are accurate.", fa: "آن‌ها ادعا می‌کنند نتایج دقیق است." },
          { who: "Editor", en: "According to our source, that's not true.", fa: "به گفته‌ی منبع ما، این درست نیست." },
          { who: "Reporter", en: "Do they have evidence?", fa: "مدرکی دارند؟" },
          { who: "Editor", en: "They denied the report and said a delay is likely.", fa: "گزارش را انکار کردند و گفتند تأخیر محتمل است." }
        ]
      },
      {
        id: "b2u3",
        title: "فرایندها و گزارش",
        goal: "توضیح بدهی کاری چطور انجام می‌شود، بدون اینکه فاعل مهم باشد",
        grammar: {
          title: "مجهول (Passive Voice)",
          body: "وقتی مهم‌تر است چه اتفاقی افتاده تا چه کسی آن را انجام داده، از مجهول استفاده می‌کنیم: be + قسمت سوم فعل. در نوشتار علمی و رسمی بسیار رایج است.",
          examples: [
            { en: "The report was written by the team.", fa: "گزارش توسط تیم نوشته شد." },
            { en: "Samples are measured twice.", fa: "نمونه‌ها دو بار اندازه‌گیری می‌شوند." },
            { en: "The results will be announced tomorrow.", fa: "نتایج فردا اعلام می‌شود." }
          ]
        },
        vocab: [
          { w: "produce", fa: "تولید کردن", pos: "v.", ex: "The factory produces 500 units a day." },
          { w: "process", fa: "فرایند", pos: "n.", ex: "The process takes three days." },
          { w: "measure", fa: "اندازه‌گیری کردن", pos: "v.", ex: "We measure the results every week." },
          { w: "maintain", fa: "حفظ کردن، نگه‌داشتن", pos: "v.", ex: "It is hard to maintain quality." },
          { w: "apply", fa: "به کار بردن", pos: "v.", ex: "We apply the same method to all samples." },
          { w: "result", fa: "نتیجه", pos: "n.", ex: "The results were surprising." }
        ],
        dialogue: [
          { who: "Student", en: "How is the experiment done?", fa: "آزمایش چطور انجام می‌شود؟" },
          { who: "Teacher", en: "The samples are measured twice a day.", fa: "نمونه‌ها روزی دو بار اندازه‌گیری می‌شوند." },
          { who: "Student", en: "And how long does the process take?", fa: "و این فرایند چقدر طول می‌کشد؟" },
          { who: "Teacher", en: "It takes three days, and the results are recorded in a report.", fa: "سه روز طول می‌کشد و نتایج در یک گزارش ثبت می‌شود." }
        ]
      }
    ]
  },
  {
    id: "c1",
    code: "C1",
    title: "پیشرفته",
    desc: "اصطلاح‌ها، نوشتار آکادمیک و مذاکره",
    units: [
      {
        id: "c1u1",
        title: "اصطلاح‌ها و همنشینی‌ها",
        goal: "طبیعی و بومی‌وار حرف بزنی، نه کتابی",
        grammar: {
          title: "Idioms & Collocations",
          body: "در سطح پیشرفته کلمه‌ها را در بسته‌های طبیعی یاد بگیر: make a decision (نه do)، heavy rain (نه strong rain). اصطلاح‌ها را در جمله و بافت حفظ کن، نه به‌صورت فهرست تنها؛ وگرنه در گفتار به کار نمی‌آیند.",
          examples: [
            { en: "Let's break the ice before the meeting.", fa: "بیا قبل از جلسه یخ را بشکنیم (فضا را گرم کنیم)." },
            { en: "We're all on the same page about the plan.", fa: "همه‌مان درباره‌ی طرح هم‌نظریم." },
            { en: "In the long run, quality matters more.", fa: "در بلندمدت کیفیت مهم‌تر است." }
          ]
        },
        vocab: [
          { w: "break the ice", fa: "یخ مجلس را آب کردن", pos: "idiom", ex: "A simple joke helped break the ice." },
          { w: "on the same page", fa: "هم‌سو و هم‌نظر بودن", pos: "idiom", ex: "Let's make sure we're on the same page." },
          { w: "cut corners", fa: "از کیفیت زدن برای صرفه‌جویی", pos: "idiom", ex: "Don't cut corners on safety." },
          { w: "get the hang of", fa: "دستش راه افتادن", pos: "idiom", ex: "It took a week to get the hang of it." },
          { w: "in the long run", fa: "در بلندمدت", pos: "idiom", ex: "In the long run, honesty pays." },
          { w: "take for granted", fa: "بدیهی دانستن", pos: "idiom", ex: "We take clean water for granted." }
        ],
        dialogue: [
          { who: "Coach", en: "Let's break the ice: tell us one thing about your work.", fa: "بیایید یخ را بشکنیم: یک چیز درباره‌ی کارتان بگویید." },
          { who: "Mina", en: "I cut corners once and it cost me a week.", fa: "یک بار از کیفیت زدم و یک هفته برایم آب خورد." },
          { who: "Coach", en: "Good example. In the long run, quality always wins.", fa: "مثال خوبی است. در بلندمدت کیفیت همیشه برنده است." },
          { who: "Mina", en: "Exactly. We shouldn't take that for granted.", fa: "دقیقاً. نباید این را بدیهی بدانیم." }
        ]
      },
      {
        id: "c1u2",
        title: "نوشتار آکادمیک",
        goal: "متن منسجم و محتاط بنویسی که در مقاله و گزارش معتبر باشد",
        grammar: {
          title: "Cohesion & Hedging",
          body: "در متن آکادمیک از پیوندواژه‌های رسمی (furthermore, nevertheless, consequently) و از زبان احتیاطی استفاده می‌کنیم تا ادعا دقیق‌تر شود: may suggest, appears to, tends to. هر پاراگراف یک ادعای اصلی داشته باشد و شاهد آن در همان پاراگراف بیاید.",
          examples: [
            { en: "The data suggest that the trend may continue.", fa: "داده‌ها نشان می‌دهند روند ممکن است ادامه یابد." },
            { en: "Nevertheless, the sample was small.", fa: "با این وجود، نمونه کوچک بود." },
            { en: "This framework has substantial implications for practice.", fa: "این چارچوب پیامدهای قابل توجهی برای عمل دارد." }
          ]
        },
        vocab: [
          { w: "furthermore", fa: "علاوه بر این", pos: "adv.", ex: "Furthermore, the sample was too small." },
          { w: "nevertheless", fa: "با این وجود", pos: "adv.", ex: "Nevertheless, the finding is important." },
          { w: "substantial", fa: "قابل توجه", pos: "adj.", ex: "There was a substantial increase." },
          { w: "framework", fa: "چارچوب", pos: "n.", ex: "The study uses a new framework." },
          { w: "implication", fa: "پیامد", pos: "n.", ex: "This has serious implications for policy." },
          { w: "coherent", fa: "منسجم", pos: "adj.", ex: "Her argument is coherent and clear." }
        ],
        dialogue: [
          { who: "Reviewer", en: "Furthermore, the sample size is small.", fa: "علاوه بر این، اندازه‌ی نمونه کوچک است." },
          { who: "Author", en: "Nevertheless, the framework is coherent.", fa: "با این وجود، چارچوب منسجم است." },
          { who: "Reviewer", en: "The implications are substantial, though.", fa: "اما پیامدها قابل توجه‌اند." },
          { who: "Author", en: "I agree. I'll add a section on limitations.", fa: "موافقم. بخشی درباره‌ی محدودیت‌ها اضافه می‌کنم." }
        ]
      },
      {
        id: "c1u3",
        title: "مذاکره‌ی حرفه‌ای",
        goal: "در محیط کار مخالفت کنی و به توافق برسی، بدون تنش",
        grammar: {
          title: "Softening & Negotiation",
          body: "برای مخالفت یا درخواست در محیط کاری از نرم‌کننده‌ها استفاده کن: I'm afraid…, it seems to me…, would it be possible to…, I wonder if we could…. این ساختارها همان معنا را با تنش کمتر منتقل می‌کنند.",
          examples: [
            { en: "I'm afraid we can't accept that price.", fa: "متأسفانه نمی‌توانیم آن قیمت را بپذیریم." },
            { en: "Would it be possible to extend the deadline?", fa: "امکان تمدید مهلت وجود دارد؟" },
            { en: "Could we find a compromise here?", fa: "می‌توانیم اینجا به یک سازش برسیم؟" }
          ]
        },
        vocab: [
          { w: "leverage", fa: "اهرم قرار دادن، بهره گرفتن", pos: "v./n.", ex: "We can leverage our network." },
          { w: "compromise", fa: "سازش", pos: "n.", ex: "Both sides accepted a compromise." },
          { w: "mutual", fa: "دوجانبه", pos: "adj.", ex: "We reached a mutual agreement." },
          { w: "clarify", fa: "روشن کردن", pos: "v.", ex: "Could you clarify the timeline?" },
          { w: "escalate", fa: "بالا گرفتن، ارجاع دادن", pos: "v.", ex: "Let's not escalate this issue." },
          { w: "align", fa: "هم‌راستا کردن", pos: "v.", ex: "We need to align our goals." }
        ],
        dialogue: [
          { who: "Client", en: "I'm afraid we can't accept this price.", fa: "متأسفانه نمی‌توانیم این قیمت را بپذیریم." },
          { who: "Vendor", en: "Could we clarify which part feels too high?", fa: "می‌شود روشن کنیم کدام بخش گران به نظر می‌رسد؟" },
          { who: "Client", en: "The support fee. It's hard to justify.", fa: "هزینه‌ی پشتیبانی. توجیهش سخت است." },
          { who: "Vendor", en: "Let's find a compromise that works for both sides.", fa: "بیایید سازشی پیدا کنیم که برای دو طرف کار کند." }
        ]
      }
    ]
  },
  {
    id: "c2",
    code: "C2",
    title: "حرفه‌ای",
    desc: "ظرافت معنا، استدلال و بیان تأثیرگذار",
    units: [
      {
        id: "c2u1",
        title: "ظرافت معنا و ثبت زبانی",
        goal: "بار معنایی و رسمی‌بودن واژه‌ها را دقیق انتخاب کنی",
        grammar: {
          title: "Nuance & Register",
          body: "در سطح C2 انتخاب واژه بار معنایی دارد: cheap و affordable هر دو «ارزان» هستند، اما یکی منفی و دیگری مثبت. ثبت زبانی یعنی زبان رسمی، نیمه‌رسمی و محاوره‌ای را در جای درست به کار ببری؛ در ایمیل کاری «get» به‌جای «obtain» ممکن است زیادی خودی باشد.",
          examples: [
            { en: "The word 'stubborn' carries a negative nuance.", fa: "واژه‌ی stubborn بار معنایی منفی دارد." },
            { en: "His tone was ostensibly friendly.", fa: "لحن او ظاهراً دوستانه بود." },
            { en: "Register matters more than grammar here.", fa: "اینجا ثبت زبانی از گرامر مهم‌تر است." }
          ]
        },
        vocab: [
          { w: "nuance", fa: "ظرافت معنا", pos: "n.", ex: "The translation loses some nuance." },
          { w: "ambiguity", fa: "ابهام", pos: "n.", ex: "The wording creates ambiguity." },
          { w: "ostensibly", fa: "ظاهراً", pos: "adv.", ex: "He resigned, ostensibly for personal reasons." },
          { w: "arguably", fa: "قابل بحث، به‌احتمال زیاد", pos: "adv.", ex: "This is arguably her best work." },
          { w: "discrepancy", fa: "ناهمخوانی", pos: "n.", ex: "There is a discrepancy between the two reports." },
          { w: "pervasive", fa: "فراگیر", pos: "adj.", ex: "The problem is pervasive in the industry." }
        ],
        dialogue: [
          { who: "Editor", en: "The word choice carries a negative nuance here.", fa: "انتخاب واژه اینجا بار معنایی منفی دارد." },
          { who: "Writer", en: "Arguably, it's the most accurate term.", fa: "به‌احتمال زیاد، دقیق‌ترین واژه است." },
          { who: "Editor", en: "There is a discrepancy between your title and the data.", fa: "بین عنوان و داده‌ها ناهمخوانی هست." },
          { who: "Writer", en: "Fair. I'll remove the ambiguity from the opening line.", fa: "درست است. ابهام را از جمله‌ی آغازین حذف می‌کنم." }
        ]
      },
      {
        id: "c2u2",
        title: "استدلال و رد ادعا",
        goal: "استدلالی بسازی که در برابر نقد بایستد",
        grammar: {
          title: "Argument & Nominalisation",
          body: "متن استدلالی قوی، ادعا را به شاهد و نتیجه پیوند می‌دهد. اسم‌سازی (decide → decision، implement → implementation) متن را فشرده و رسمی می‌کند، اما زیاده‌روی در آن خواندن را سخت می‌کند. همیشه ضعیف‌ترین حلقه‌ی استدلال را خودت پیدا و جوابش را بده.",
          examples: [
            { en: "The premise is plausible, but the evidence is thin.", fa: "مقدمه باورپذیر است، اما شواهد ضعیف است." },
            { en: "She refuted the claim with two studies.", fa: "او ادعا را با دو پژوهش رد کرد." },
            { en: "The implementation of the policy required consultation.", fa: "اجرای این سیاست نیازمند مشورت بود." }
          ]
        },
        vocab: [
          { w: "premise", fa: "مقدمه، فرض", pos: "n.", ex: "The argument rests on a false premise." },
          { w: "refute", fa: "رد کردن", pos: "v.", ex: "She refuted the claim convincingly." },
          { w: "advocate", fa: "طرفداری کردن", pos: "v.", ex: "He advocates a gradual reform." },
          { w: "plausible", fa: "باورپذیر", pos: "adj.", ex: "That is a plausible explanation." },
          { w: "fallacy", fa: "مغالطه", pos: "n.", ex: "The argument contains a logical fallacy." },
          { w: "concede", fa: "پذیرفتن (با اکراه)", pos: "v.", ex: "He conceded that the data were incomplete." }
        ],
        dialogue: [
          { who: "Speaker", en: "The argument rests on a plausible premise.", fa: "استدلال بر یک مقدمه‌ی باورپذیر تکیه دارد." },
          { who: "Critic", en: "But the second step is a fallacy.", fa: "اما گام دوم یک مغالطه است." },
          { who: "Speaker", en: "I concede that the evidence is thin.", fa: "می‌پذیرم که شواهد ضعیف است." },
          { who: "Critic", en: "Then refute the counter-example before you publish.", fa: "پس قبل از انتشار، مثال نقض را رد کن." }
        ]
      },
      {
        id: "c2u3",
        title: "بیان تأثیرگذار",
        goal: "در ارائه و مکالمه‌ی حرفه‌ای دقیق، کوتاه و اثرگذار باشی",
        grammar: {
          title: "Delivery & Emphasis",
          body: "برای تأکید، ساختار جمله را تغییر بده: جمله‌ی شکافته (It was the price that mattered) یا وارونگی (Not only did he apologise…). سبک را با مخاطب تنظیم کن: concise برای ایمیل، persuasive برای ارائه، و همیشه یک نکته‌ی اصلی در هر پیام.",
          examples: [
            { en: "Not only did she deliver on time, she improved the process.", fa: "نه تنها به‌موقع تحویل داد، فرایند را هم بهتر کرد." },
            { en: "It was the tone, not the words, that convinced them.", fa: "این لحن بود، نه کلمات، که آن‌ها را متقاعد کرد." },
            { en: "Keep it concise and adapt to your audience.", fa: "کوتاه نگهش دار و با مخاطبت تطبیق بده." }
          ]
        },
        vocab: [
          { w: "articulate", fa: "شفاف بیان کردن", pos: "v./adj.", ex: "She can articulate complex ideas clearly." },
          { w: "concise", fa: "مختصر", pos: "adj.", ex: "Keep the summary concise." },
          { w: "persuasive", fa: "متقاعدکننده", pos: "adj.", ex: "His presentation was persuasive." },
          { w: "tone", fa: "لحن", pos: "n.", ex: "The tone of the email felt cold." },
          { w: "adapt", fa: "تطبیق دادن", pos: "v.", ex: "Adapt your message to the audience." },
          { w: "engage", fa: "درگیر کردن", pos: "v.", ex: "Good speakers engage the room." }
        ],
        dialogue: [
          { who: "Coach", en: "Your message is persuasive, but not concise.", fa: "پیامت متقاعدکننده است، اما مختصر نیست." },
          { who: "Speaker", en: "Should I adapt it for a non-technical audience?", fa: "باید آن را برای مخاطب غیرفنی تطبیق بدهم؟" },
          { who: "Coach", en: "Yes. Change the tone and engage them with one story.", fa: "بله. لحن را عوض کن و با یک داستان درگیرشان کن." },
          { who: "Speaker", en: "Got it. I'll articulate the main point in one sentence.", fa: "فهمیدم. نکته‌ی اصلی را در یک جمله شفاف می‌گویم." }
        ]
      }
    ]
  }
];
