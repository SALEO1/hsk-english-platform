/* English course (intermediate → fluent, B1 → B2). Same lesson shape as the Chinese course:
   hz = the English word or sentence, py = pronunciation (IPA), ar = Darija, en = simple English meaning. */
(() => {
const w = (hz, py, ar, en) => ({ hz, py, ar, en });

const OUTLINE = [
  { level: 'Month 1 · B1', weeks: [
    { n: 1, from: 1, to: 7, title: 'نهضرو على راسنا والروتين' },
    { n: 2, from: 8, to: 14, title: 'نحكيو قصص: past simple & continuous' },
    { n: 3, from: 15, to: 21, title: 'البلانات والمستقبل' },
    { n: 4, from: 22, to: 30, title: 'التجارب: present perfect' },
  ]},
  { level: 'Month 2 · B1+', weeks: [
    { n: 5, from: 31, to: 37, title: 'الوصف والمقارنة' },
    { n: 6, from: 38, to: 44, title: 'النصيحة والقواعد: modals' },
    { n: 7, from: 45, to: 51, title: 'Conditionals: إلا…' },
    { n: 8, from: 52, to: 60, title: 'Passive voice' },
  ]},
  { level: 'Month 3 · B2', weeks: [
    { n: 9, from: 61, to: 67, title: 'Reported speech' },
    { n: 10, from: 68, to: 74, title: 'Phrasal verbs & idioms' },
    { n: 11, from: 75, to: 81, title: 'الرأي والنقاش: linking words' },
    { n: 12, from: 82, to: 86, title: 'Emails والكتابة الرسمية' },
    { n: 13, from: 87, to: 90, title: 'مراجعة والطلاقة' },
  ]},
];

const LESSONS = [
/* ======================= DAY 1 ======================= */
{
  id: 1, level: 'B1',
  title: 'عرّف براسك بطريقة طبيعية',
  intro: `
    <h3 style="margin-top:0">الهدف ديال اليوم</h3>
    <p>كتعرف تقول "I'm a student" و "I like football". اليوم غنزيدو الطريقة لي كيهضرو بيها الناس بصح:
    <span dir="ltr" data-say="I'm really into football.">I'm really into football</span> بلاصت <i dir="ltr">I like football very much</i>.</p>
    <h3>⚠️ أخطاء كيديروها بزاف ديال المغاربة</h3>
    <table>
      <tr><th>❌ غالط</th><th>✅ صحيح</th><th>علاش</th></tr>
      <tr><td dir="ltr">I have 25 years.</td><td dir="ltr" data-say="I'm 25.">I'm 25.</td><td>العمر بـ <b>be</b> ماشي بـ have (بحال الفرنسية "j'ai")</td></tr>
      <tr><td dir="ltr">I am agree.</td><td dir="ltr" data-say="I agree.">I agree.</td><td><b>agree</b> فعل، ما كيحتاجش am</td></tr>
      <tr><td dir="ltr">I'm student.</td><td dir="ltr" data-say="I'm a student.">I'm a student.</td><td>الخدمة ديما بـ <b>a / an</b></td></tr>
      <tr><td dir="ltr">Actually I live in Rabat. (= حاليا)</td><td dir="ltr" data-say="Currently, I live in Rabat.">Currently, I live in Rabat.</td><td><b>actually</b> = في الحقيقة، ماشي "actuellement"</td></tr>
      <tr><td dir="ltr">I'm interesting in music.</td><td dir="ltr" data-say="I'm interested in music.">I'm interested in music.</td><td><b>interested</b> = أنا مهتم. <b>interesting</b> = الحاجة مثيرة</td></tr>
    </table>
    <h3>🗣️ النطق: th</h3>
    <p>حط اللسان بين السنان: <span dir="ltr" data-say="think, three, thanks">think · three · thanks</span> (بحال ث)، و <span dir="ltr" data-say="this, that, the other">this · that · the other</span> (بحال ذ). ما تقولهاش "s" ولا "z".</p>`,
  words: [
    w('nice to meet you', '/naɪs tə miːt juː/', 'متشرفين', 'what you say when you meet someone for the first time'),
    w("I'm based in", '/aɪm beɪst ɪn/', 'أنا ساكن / كنخدم ف', 'I live or work in (a place)'),
    w('for a living', '/fər ə ˈlɪvɪŋ/', 'كخدمة (باش كتعيش)', 'as your job: "What do you do for a living?"'),
    w("I'm into", '/aɪm ˈɪntuː/', 'كيعجبني بزاف', 'I really like (a hobby or topic)'),
    w('spare time', '/speə(r) taɪm/', 'وقت الفراغ', 'free time, when you are not working'),
    w('keen on', '/kiːn ɒn/', 'مهتم بـ / كيعجبني', 'interested in, liking something'),
    w('to get to know', '/ɡet tə nəʊ/', 'تتعرف على', 'to slowly learn about a person'),
    w('pretty', '/ˈprɪti/', 'شوية بزاف / مزيان', 'quite, fairly: "pretty good"'),
    w('actually', '/ˈæktʃuəli/', 'في الحقيقة', 'in fact (not "now")'),
    w('currently', '/ˈkʌrəntli/', 'دابا / حاليا', 'now, at this time'),
    w('fluent in', '/ˈfluːənt ɪn/', 'كيهضر بطلاقة', 'able to speak a language very well'),
    w('How about you?', '/haʊ əˈbaʊt juː/', 'ونتا؟', 'and you? (ask the same question back)'),
  ],
  dialogue: [
    { who: 'A', hz: "Hi, I'm Sarah. Nice to meet you!", py: '', ar: 'السلام، أنا سارة. متشرفين!' },
    { who: 'B', hz: "Nice to meet you too. I'm Salah.", py: '', ar: 'حتى أنا متشرف. أنا صلاح.' },
    { who: 'A', hz: 'So, where are you from?', py: '', ar: 'إذن، منين نتا؟' },
    { who: 'B', hz: "I'm from Morocco. I'm currently based in Rabat.", py: '', ar: 'أنا من المغرب. دابا ساكن ف الرباط.' },
    { who: 'A', hz: 'Oh nice! What do you do for a living?', py: '', ar: 'زوين! شنو كتخدم؟' },
    { who: 'B', hz: "I'm a student, actually. And in my spare time, I'm learning Chinese.", py: '', ar: 'في الحقيقة أنا طالب. وف وقت الفراغ كنتعلم الشينوية.' },
    { who: 'A', hz: "Chinese? That's impressive! Is it hard?", py: '', ar: 'الشينوية؟ واعرة! واش صعيبة؟' },
    { who: 'B', hz: "It's pretty hard, but I'm really into it. How about you?", py: '', ar: 'صعيبة شوية، ولكن كتعجبني بزاف. ونتي؟' },
    { who: 'A', hz: "I work in marketing. I'm keen on languages too. I'm fluent in Spanish.", py: '', ar: 'كنخدم ف الماركتينگ. حتى أنا كتعجبني اللغات. كنهضر الإسبانية بطلاقة.' },
  ],
  grammar: `
    <h3 style="margin-top:0">Present simple ولا present continuous؟</h3>
    <table>
      <tr><th></th><th>Present simple</th><th>Present continuous</th></tr>
      <tr><td>إمتى</td><td>حوايج دايمة، عادات، حقائق</td><td>دابا، ولا هاد الأيام (مؤقت)</td></tr>
      <tr><td>مثال</td><td dir="ltr" data-say="I work in marketing.">I work in marketing.</td><td dir="ltr" data-say="I'm learning Chinese these days.">I'm learning Chinese these days.</td></tr>
      <tr><td>السؤال</td><td dir="ltr">What do you do? (= شنو الخدمة ديالك)</td><td dir="ltr">What are you doing? (= شنو كدير دابا)</td></tr>
    </table>
    <p class="note">💡 <b dir="ltr">What do you do?</b> كيسولك على الخدمة، ماشي على شنو كدير دابا.</p>`,
  listening: [
    { say: 'What do you do for a living?', py: '', ar: 'شنو كتخدم؟', q: 'شنو سولك؟', options: ['شنو كتخدم؟', 'فين ساكن؟', 'شنو كيعجبك؟'], answer: 0 },
    { say: "I'm currently based in Rabat.", py: '', ar: 'دابا ساكن ف الرباط.', q: 'شنو گال؟', options: ['كان ساكن ف الرباط', 'دابا ساكن ف الرباط', 'بغا يمشي للرباط'], answer: 1 },
    { say: "Actually, I'm a teacher.", py: '', ar: 'في الحقيقة، أنا أستاذ.', q: 'شنو المعنى؟', options: ['دابا أنا أستاذ', 'كنت أستاذ', 'في الحقيقة، أنا أستاذ'], answer: 2 },
    { say: "I'm really into football.", py: '', ar: 'كتعجبني الكورة بزاف.', q: 'شنو گال؟', options: ['كتعجبو الكورة بزاف', 'كيلعب الكورة دابا', 'ما كتعجبوش الكورة'], answer: 0 },
    { say: 'In my spare time, I read a lot.', py: '', ar: 'ف وقت الفراغ كنقرا بزاف.', q: 'إمتى كيقرا؟', options: ['ف الخدمة', 'ف وقت الفراغ', 'ما عندوش الوقت'], answer: 1 },
    { say: "She's fluent in three languages.", py: '', ar: 'كتهضر 3 لغات بطلاقة.', q: 'شنو گال عليها؟', options: ['كتعلم 3 لغات', 'كتهضر لغة وحدة', 'كتهضر 3 لغات بطلاقة'], answer: 2 },
  ],
  respond: [
    { say: 'Hi! Nice to meet you.', py: '', ar: 'السلام! متشرفين.', ok: ['nice to meet you', 'you too', 'pleasure'], examples: ['Nice to meet you too!'] },
    { say: 'Where are you from?', py: '', ar: 'منين نتا؟', ok: ['from', 'morocco'], examples: ["I'm from Morocco."] },
    { say: 'What do you do for a living?', py: '', ar: 'شنو كتخدم؟', ok: ['student', 'work', "i'm a", 'i am a', 'job', 'engineer', 'teacher'], examples: ["I'm a student.", 'I work in IT.'] },
    { say: 'What are you into?', py: '', ar: 'شنو كيعجبك؟', ok: ['into', 'like', 'love', 'enjoy', 'keen'], examples: ["I'm really into football and languages."] },
    { say: 'What do you do in your spare time?', py: '', ar: 'شنو كدير ف وقت الفراغ؟', ok: ['play', 'read', 'watch', 'learn', 'go', 'listen', 'study', 'spend', 'meet'], examples: ['In my spare time, I learn Chinese and play football.'] },
    { say: 'How old are you?', py: '', ar: 'شحال ف عمرك؟', hint: 'رد البال: ماشي I have…', ok: ["i'm", 'i am', 'years old'], examples: ["I'm 25.", "I'm 25 years old."] },
  ],
  writing: [
    { en: "Introduce yourself in 4–5 sentences: your name, where you're from, what you do, and what you're into.", ar: 'عرّف براسك ف 4–5 جمل: السمية، منين نتا، شنو كتدير، وشنو كيعجبك.' },
    { en: 'Write 3 sentences in the present simple (permanent things) and 3 in the present continuous (things happening these days).', ar: 'كتب 3 جمل بالـ present simple (حوايج دايمة) و 3 بالـ present continuous (حوايج كتوقع هاد الأيام).' },
  ],
},

/* ======================= DAY 2 ======================= */
{
  id: 2, level: 'B1',
  title: 'الروتين ديال النهار والعادات',
  intro: `
    <h3 style="margin-top:0">الهدف ديال اليوم</h3>
    <p>توصف النهار ديالك بحال native speaker: إمتى كتفيق، كيفاش كتمشي للقراية ولا الخدمة، وشحال من مرة كدير الحوايج.</p>
    <h3>⚠️ أخطاء كيديروها بزاف</h3>
    <table>
      <tr><th>❌ غالط</th><th>✅ صحيح</th><th>علاش</th></tr>
      <tr><td dir="ltr">I go always to the gym.</td><td dir="ltr" data-say="I always go to the gym.">I always go to the gym.</td><td>الـ adverb قبل الفعل</td></tr>
      <tr><td dir="ltr">She work in a bank.</td><td dir="ltr" data-say="She works in a bank.">She works in a bank.</td><td>he / she / it → زيد <b>-s</b></td></tr>
      <tr><td dir="ltr">I am usually wake up at 7.</td><td dir="ltr" data-say="I usually wake up at 7.">I usually wake up at 7.</td><td>ما كتجمعش am مع فعل عادي</td></tr>
      <tr><td dir="ltr">He don't eat breakfast.</td><td dir="ltr" data-say="He doesn't eat breakfast.">He doesn't eat breakfast.</td><td>he / she / it → <b>doesn't</b></td></tr>
    </table>
    <h3>🗣️ النطق: الـ -s ف اللخر</h3>
    <p><span dir="ltr" data-say="works, stops, likes">works · stops · likes</span> = /s/ ·
    <span dir="ltr" data-say="plays, goes, reads">plays · goes · reads</span> = /z/ ·
    <span dir="ltr" data-say="watches, washes, uses">watches · washes · uses</span> = /ɪz/ (syllable زايد)</p>`,
  words: [
    w('usually', '/ˈjuːʒuəli/', 'عادة', 'most of the time, normally'),
    w('hardly ever', '/ˈhɑːdli ˈevə(r)/', 'تقريبا عمري', 'almost never'),
    w('once in a while', '/wʌns ɪn ə waɪl/', 'مرة مرة', 'sometimes, but not often'),
    w('most of the time', '/məʊst əv ðə taɪm/', 'أغلب الوقت', 'usually'),
    w('on weekdays', '/ɒn ˈwiːkdeɪz/', 'من الاثنين للجمعة', 'Monday to Friday'),
    w('to commute', '/kəˈmjuːt/', 'نمشي ونجي للخدمة / للقراية', 'to travel to work or school every day'),
    w('to get ready', '/ɡet ˈredi/', 'نوجد راسي', 'to prepare: wash, dress, etc.'),
    w('to grab a bite', '/ɡræb ə baɪt/', 'ناكل شي حاجة بالزربة', 'to eat something quickly'),
    w('to run errands', '/rʌn ˈerəndz/', 'نقضي شي غراض', 'to do small jobs like shopping or the post office'),
    w('to stay up late', '/steɪ ʌp leɪt/', 'نبقى فايق حتى معطل', 'to go to bed late'),
    w('to take a nap', '/teɪk ə næp/', 'ناخد شي نعسة', 'to sleep for a short time in the day'),
    w('a busy day', '/ə ˈbɪzi deɪ/', 'نهار عامر', 'a day with a lot to do'),
  ],
  dialogue: [
    { who: 'A', hz: 'What does a normal day look like for you?', py: '', ar: 'كيداير النهار العادي ديالك؟' },
    { who: 'B', hz: 'On weekdays, I usually get up at seven and get ready for class.', py: '', ar: 'من الاثنين للجمعة، عادة كنفيق مع السبعة وكنوجد راسي للقراية.' },
    { who: 'A', hz: 'How do you commute?', py: '', ar: 'كيفاش كتمشي؟' },
    { who: 'B', hz: 'I take the tram. It takes about twenty minutes.', py: '', ar: 'كناخد الطرامواي. كياخد تقريبا 20 دقيقة.' },
    { who: 'A', hz: 'Do you have lunch at home?', py: '', ar: 'واش كتغدى ف الدار؟' },
    { who: 'B', hz: 'Hardly ever. I just grab a bite near the university.', py: '', ar: 'تقريبا عمري. غير كناكل شي حاجة بالزربة حدا الجامعة.' },
    { who: 'A', hz: 'And in the evening?', py: '', ar: 'وف العشية؟' },
    { who: 'B', hz: 'I run some errands, then I study Chinese. I often stay up late, so once in a while I take a nap in the afternoon.', py: '', ar: 'كنقضي شي غراض، ومن بعد كنقرا الشينوية. بزاف ديال المرات كنبقى فايق حتى معطل، داكشي علاش مرة مرة كناخد شي نعسة ف العشية.' },
  ],
  grammar: `
    <h3 style="margin-top:0">فين كتحط always / usually / often / never؟</h3>
    <table>
      <tr><th>القاعدة</th><th>مثال</th></tr>
      <tr><td><b>قبل</b> الفعل العادي</td><td dir="ltr" data-say="I usually take the tram.">I usually take the tram.</td></tr>
      <tr><td><b>من بعد</b> am / is / are</td><td dir="ltr" data-say="I'm always tired on Mondays.">I'm always tired on Mondays.</td></tr>
      <tr><td>العبارات الطوال ف <b>اللخر</b> ولا ف <b>الأول</b></td><td dir="ltr" data-say="Once in a while, I take a nap.">Once in a while, I take a nap.</td></tr>
    </table>
    <p>الترتيب من ديما حتى عمري: <span dir="ltr">always → usually → often → sometimes → hardly ever → never</span></p>`,
  listening: [
    { say: 'I hardly ever eat breakfast.', py: '', ar: 'تقريبا عمري كنفطر.', q: 'شحال من مرة كيفطر؟', options: ['ديما', 'مرة مرة', 'تقريبا عمرو'], answer: 2 },
    { say: 'She commutes by bus.', py: '', ar: 'كتمشي للخدمة بالطوبيس.', q: 'شنو گال؟', options: ['كتمشي وتجي بالطوبيس', 'خدامة ف الطوبيس', 'بغات تشري طوبيس'], answer: 0 },
    { say: 'I stayed up late last night.', py: '', ar: 'بقيت فايق حتى معطل البارح.', q: 'شنو وقع البارح؟', options: ['نعس بكري', 'بقا فايق حتى معطل', 'فاق بكري'], answer: 1 },
    { say: "Let's grab a bite.", py: '', ar: 'يلاه ناكلو شي حاجة بالزربة.', q: 'شنو بغا؟', options: ['يشري شي حاجة', 'يمشي للدار', 'ياكل شي حاجة بالزربة'], answer: 2 },
    { say: 'Once in a while, I go to the cinema.', py: '', ar: 'مرة مرة كنمشي للسينما.', q: 'شحال من مرة كيمشي للسينما؟', options: ['مرة مرة', 'ديما', 'عمرو'], answer: 0 },
    { say: 'He usually works on weekdays.', py: '', ar: 'عادة كيخدم من الاثنين للجمعة.', q: 'إمتى كيخدم؟', options: ['غير السبت والحد', 'من الاثنين للجمعة', 'عمرو ما خدم'], answer: 1 },
  ],
  respond: [
    { say: 'What time do you usually get up?', py: '', ar: 'مع شحال عادة كتفيق؟', ok: ['get up', 'wake up', 'at ', "o'clock", 'oclock'], examples: ['I usually get up at seven.'] },
    { say: 'How do you commute?', py: '', ar: 'كيفاش كتمشي للخدمة / للقراية؟', ok: ['bus', 'tram', 'car', 'taxi', 'walk', 'train', 'foot', 'bike'], examples: ['I take the tram.', 'I walk.'] },
    { say: 'Do you ever stay up late?', py: '', ar: 'واش كتبقى فايق حتى معطل؟', ok: ['yes', 'no', 'sometimes', 'often', 'never', 'usually', 'stay up'], examples: ['Yes, I often stay up late.'] },
    { say: 'What do you usually do on weekends?', py: '', ar: 'شنو عادة كدير ف الويكاند؟', ok: ['usually', 'go', 'play', 'watch', 'visit', 'stay', 'sleep', 'meet'], examples: ['I usually meet my friends and play football.'] },
    { say: 'How often do you study English?', py: '', ar: 'شحال من مرة كتقرا الإنگليزية؟', ok: ['every', 'day', 'times', 'week', 'often', 'usually', 'sometimes'], examples: ['I study English every day.'] },
  ],
  writing: [
    { en: 'Describe your typical weekday from morning to night in 6–8 sentences. Use at least four frequency words (usually, hardly ever, once in a while…).', ar: 'وصف النهار العادي ديالك من الصباح حتى الليل ف 6–8 جمل. استعمل على الأقل 4 ديال الكلمات ديال التكرار.' },
    { en: 'Write about one habit you want to change, and why.', ar: 'كتب على عادة وحدة بغيتي تبدلها، وعلاش.' },
  ],
},
];

const SCENARIOS = [
{
  id: 'coffee', icon: '☕', level: 'Week 1',
  title: 'Coffee shop · ف القهوة',
  steps: [
    { bot: 'Hi there! What can I get you?', py: '', ar: 'مرحبا! شنو نجيب ليك؟', ok: ['can i', 'could i', "i'd like", 'i would like', 'coffee', 'tea', 'please', "i'll have"], examples: ["Can I have a coffee, please?", "I'd like a tea, please."] },
    { bot: 'Sure. Small, medium or large?', py: '', ar: 'واخا. صغير، متوسط ولا كبير؟', ok: ['small', 'medium', 'large'], examples: ['Medium, please.'] },
    { bot: 'For here or to go?', py: '', ar: 'تشربو هنا ولا تديه معاك؟', ok: ['here', 'to go', 'take away'], examples: ['For here, please.', 'To go, please.'] },
    { bot: "That's four fifty, please.", py: '', ar: 'هادي 4.50 عافاك.', ok: ['here you', 'card', 'cash', 'thank', 'there you'], examples: ['Here you go.', 'Can I pay by card?'] },
    { bot: 'Thanks! Have a nice day!', py: '', ar: 'شكرا! نهارك مبروك!', ok: ['you too', 'thanks', 'thank', 'bye'], examples: ['Thanks, you too!'] },
  ],
},
{
  id: 'directions', icon: '🗺️', level: 'Week 1',
  title: 'Asking for directions · سول على الطريق',
  steps: [
    { bot: 'Excuse me, you look a bit lost. Can I help?', py: '', ar: 'سمح ليا، باين عليك تالف شوية. نعاونك؟', ok: ['yes', 'looking for', 'where', 'please', 'thank', 'how do i get'], examples: ["Yes, please. I'm looking for the train station."] },
    { bot: 'The station? Go straight on, then turn left at the traffic lights.', py: '', ar: 'لاگار؟ سير نيشان، ومن بعد دور على اليسر ف الضو.', ok: ['thank', 'how far', 'far', 'left', 'straight', 'ok', 'got it'], examples: ['Thanks! Is it far?'] },
    { bot: "It's about a ten-minute walk.", py: '', ar: 'تقريبا 10 دقايق على رجليك.', ok: ['thank', 'great', 'cheers', 'appreciate', 'perfect'], examples: ['Great, thanks a lot!'] },
    { bot: 'No problem. Enjoy your trip!', py: '', ar: 'ماشي مشكل. استمتع بالرحلة!', ok: ['thank', 'bye', 'you too', 'cheers'], examples: ['Thanks, bye!'] },
  ],
},
{
  id: 'interview', icon: '💼', level: 'Week 4',
  title: 'Job interview · مقابلة ديال الخدمة',
  steps: [
    { bot: 'Thanks for coming in. Could you tell me a bit about yourself?', py: '', ar: 'شكرا على المجي. تقدر تهضر لي شوية على راسك؟', ok: ["i'm", 'i am', 'my name', 'i have', 'i studied', 'i work'], examples: ["Sure. I'm Salah, I'm from Morocco and I studied computer science."] },
    { bot: 'Why do you want this job?', py: '', ar: 'علاش بغيتي هاد الخدمة؟', ok: ['because', 'want', 'interested', 'love', 'passionate', 'excited', 'opportunity'], examples: ["Because I'm really interested in this field and I want to grow."] },
    { bot: 'What would you say are your strengths?', py: '', ar: 'شنو هوما نقاط القوة ديالك؟', ok: ["i'm", 'i am', 'good at', 'strength', 'i can'], examples: ["I'm hard-working and I'm good at solving problems."] },
    { bot: 'Do you have any questions for us?', py: '', ar: 'واش عندك شي سؤال لينا؟', ok: ['yes', 'no', 'what', 'when', 'how', 'team', 'could you'], examples: ['Yes. What does a typical day look like in this role?'] },
    { bot: "Great, thank you. We'll be in touch.", py: '', ar: 'مزيان، شكرا. غنتواصلو معاك.', ok: ['thank', 'looking forward', 'great', 'bye'], examples: ['Thank you. I look forward to hearing from you.'] },
  ],
},
];

window.COURSES = window.COURSES || {};
window.COURSES.en = {
  id: 'en', name: 'English', flag: '🇬🇧', lang: 'en-US',
  brand: '<span class="zh">English</span> B1→B2', title: 'English · B1→B2 ف 90 يوم',
  heroTitle: 'Hi! 👋 مرحبا بيك ف الإنگليزية',
  heroText: 'من B1 حتى B2 ف 90 يوم: <b>الهضرة، السمع، الكتابة، والكلمات لي كيستعملو الناس بصح.</b>',
  voiceTest: "Hi! I'm your English teacher. Let's practise together.",
  LESSONS, OUTLINE, SCENARIOS,
};
})();
