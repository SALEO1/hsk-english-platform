/* Darija (Moroccan Arabic) course for Chinese speakers. Same lesson shape as the other courses:
   hz = Darija in Arabic script, py = Arabizi (Latin letters + 3/7/9), ar = 中文 meaning, en = English.
   The interface is shown in Chinese (js/i18n-zh.js). */
(() => {
const w = (hz, py, ar, en) => ({ hz, py, ar, en });
const L = (hz, name, py, ar, en, forms, word, wordPy, wordMeaning, tip) => ({ hz, name, py, ar, en, forms, word, wordPy, wordMeaning, tip, say: word });

const OUTLINE = [
  { level: '第一个月 · A1', weeks: [
    { n: 1, from: 1, to: 7, title: '问候、自我介绍、字母' },
    { n: 2, from: 8, to: 14, title: '数字、买东西、钱' },
    { n: 3, from: 15, to: 21, title: '家庭和朋友' },
    { n: 4, from: 22, to: 30, title: '吃饭：餐馆和薄荷茶' },
  ]},
  { level: '第二个月 · A2', weeks: [
    { n: 5, from: 31, to: 37, title: '城市、问路、出租车' },
    { n: 6, from: 38, to: 44, title: '时间和日常生活' },
    { n: 7, from: 45, to: 51, title: '过去时：昨天做了什么' },
    { n: 8, from: 52, to: 60, title: '将来时：计划' },
  ]},
  { level: '第三个月 · B1', weeks: [
    { n: 9, from: 61, to: 67, title: '工作和学习' },
    { n: 10, from: 68, to: 74, title: '摩洛哥文化和节日' },
    { n: 11, from: 75, to: 81, title: '表达意见和感受' },
    { n: 12, from: 82, to: 90, title: '复习和流利对话' },
  ]},
];

const LESSONS = [
/* ======================= DAY 1 ======================= */
{
  id: 1, level: 'A1',
  title: '问候和自我介绍 · السلام',
  intro: `
    <h3 style="margin-top:0">什么是达里贾语（Darija）？</h3>
    <p><b>达里贾语</b>是摩洛哥人每天说的阿拉伯语。它和标准阿拉伯语（新闻、书本）很不一样，里面有阿拉伯语、柏柏尔语（Amazigh）、法语和西班牙语的词。</p>
    <h3>两种写法</h3>
    <p>1）<b>阿拉伯字母</b>，从右往左写：<span class="ar-word" data-say="السلام عليكم">السلام عليكم</span><br>
       2）网上和手机上常用 <b>Arabizi</b>（拉丁字母 + 数字）：<span class="py">salam 3alikom</span></p>
    <table>
      <tr><th>Arabizi</th><th>字母</th><th>怎么发音</th></tr>
      <tr><td class="py">3</td><td class="ar-form">ع</td><td>喉咙深处的音，中文里没有。先试着压紧喉咙说“啊”。</td></tr>
      <tr><td class="py">7</td><td class="ar-form">ح</td><td>很用力的 h，像对着玻璃哈气。</td></tr>
      <tr><td class="py">kh</td><td class="ar-form">خ</td><td>像“喝”的 h，但更粗，喉咙发出摩擦声。</td></tr>
      <tr><td class="py">gh</td><td class="ar-form">غ</td><td>像法语的 r，喉咙里漱口的声音。</td></tr>
      <tr><td class="py">9</td><td class="ar-form">ق</td><td>比 k 更靠后的 k。</td></tr>
      <tr><td class="py">ch</td><td class="ar-form">ش</td><td>像“诗”的 sh。</td></tr>
      <tr><td class="py">r</td><td class="ar-form">ر</td><td>弹舌的 r（像西班牙语）。</td></tr>
    </table>
    <p class="note">💡 摩洛哥人见面常常问好几遍“你好吗？家人好吗？”，回答几乎总是 <span class="ar-word" data-say="الحمد لله">الحمد لله</span>（感谢真主）。</p>`,
  words: [
    w('السلام عليكم', 'salam 3alikom', '你好（正式问候）', 'hello (peace be upon you)'),
    w('وعليكم السلام', 'wa 3alikom salam', '你好（回答）', 'hello (the reply)'),
    w('سلام', 'salam', '你好（随便一点）', 'hi'),
    w('لاباس؟', 'labas?', '你好吗？还好吧？', 'how are you? all good?'),
    w('لاباس، الحمد لله', 'labas, l7amdulillah', '很好，感谢真主', "fine, thank God"),
    w('بخير', 'bikhir', '很好', 'well, fine'),
    w('شنو سميتك؟', 'chno smitek?', '你叫什么名字？', "what's your name?"),
    w('سميتي', 'smiti', '我叫……', 'my name is …'),
    w('متشرفين', 'metcharfin', '很高兴认识你', 'nice to meet you'),
    w('مرحبا', 'mer7ba', '欢迎', 'welcome'),
    w('شكرا', 'choukran', '谢谢', 'thank you'),
    w('بلا جميل', 'bla jmil', '不客气', "you're welcome"),
    w('عافاك', '3afak', '请', 'please'),
    w('واخا', 'wakha', '好的，行', 'OK'),
    w('إيه', 'iyeh', '是', 'yes'),
    w('لا', 'la', '不，不是', 'no'),
    w('بسلامة', 'bslama', '再见', 'goodbye'),
  ],
  dialogue: [
    { who: 'A', hz: 'السلام عليكم!', py: 'salam 3alikom!', ar: '你好！', en: 'Hello!' },
    { who: 'B', hz: 'وعليكم السلام. لاباس؟', py: 'wa 3alikom salam. labas?', ar: '你好。你好吗？', en: 'Hello. How are you?' },
    { who: 'A', hz: 'لاباس، الحمد لله. ونتا؟', py: 'labas, l7amdulillah. w nta?', ar: '很好，谢谢。你呢？', en: 'Fine, thank God. And you?' },
    { who: 'B', hz: 'بخير. شنو سميتك؟', py: 'bikhir. chno smitek?', ar: '很好。你叫什么名字？', en: "Fine. What's your name?" },
    { who: 'A', hz: 'سميتي لي وي. ونتا؟', py: 'smiti Li Wei. w nta?', ar: '我叫李伟。你呢？', en: 'My name is Li Wei. And you?' },
    { who: 'B', hz: 'سميتي يوسف. متشرفين!', py: 'smiti Youssef. metcharfin!', ar: '我叫优素福。很高兴认识你！', en: 'My name is Youssef. Nice to meet you!' },
    { who: 'A', hz: 'متشرفين. بسلامة!', py: 'metcharfin. bslama!', ar: '很高兴认识你。再见！', en: 'Nice to meet you. Bye!' },
    { who: 'B', hz: 'بسلامة!', py: 'bslama!', ar: '再见！', en: 'Bye!' },
  ],
  grammar: `
    <h3 style="margin-top:0">人称代词</h3>
    <table>
      <tr><th>达里贾语</th><th>Arabizi</th><th>中文</th></tr>
      <tr><td class="ar-form" data-say="أنا">أنا</td><td class="py">ana</td><td>我</td></tr>
      <tr><td class="ar-form" data-say="نتا">نتا</td><td class="py">nta</td><td>你（对男的）</td></tr>
      <tr><td class="ar-form" data-say="نتي">نتي</td><td class="py">nti</td><td>你（对女的）</td></tr>
      <tr><td class="ar-form" data-say="هو">هو</td><td class="py">huwa</td><td>他</td></tr>
      <tr><td class="ar-form" data-say="هي">هي</td><td class="py">hiya</td><td>她</td></tr>
    </table>
    <p>💡 达里贾语现在时 <b>没有“是”</b>：<span class="ar-word" data-say="أنا لي وي">أنا لي وي</span> = 我（是）李伟。</p>
    <p>💡 “你”分男女：问男生 <span class="ar-word" data-say="ونتا؟">ونتا؟</span> (w nta?)，问女生 <span class="ar-word" data-say="ونتي؟">ونتي؟</span> (w nti?)。</p>`,
  letters: [
    L('ا', 'ألف', 'alif · a', '发“啊”的长音', 'long a', 'ا ا ـا ـا', 'أنا', 'ana', '我', '只和右边连，不和左边的字母连。'),
    L('ب', 'باء', 'ba · b', '像拼音 b', 'b', 'ب بـ ـبـ ـب', 'بابا', 'baba', '爸爸', '一个点在下面。'),
    L('ت', 'تاء', 'ta · t', '像拼音 d/t', 't', 'ت تـ ـتـ ـت', 'بنت', 'bent', '女孩', '两个点在上面。'),
    L('ل', 'لام', 'lam · l', '像拼音 l', 'l', 'ل لـ ـلـ ـل', 'لا', 'la', '不', 'ل 和 ا 连在一起写成 لا。'),
    L('م', 'ميم', 'mim · m', '像拼音 m', 'm', 'م مـ ـمـ ـم', 'ماما', 'mama', '妈妈', '小圆圈，词尾有一条尾巴往下。'),
    L('ن', 'نون', 'noun · n', '像拼音 n', 'n', 'ن نـ ـنـ ـن', 'نتا', 'nta', '你（男）', '一个点在上面，单独写时像碗。'),
  ],
  listening: [
    { say: 'السلام عليكم', py: 'salam 3alikom', q: '他说了什么？', options: ['你好', '谢谢', '再见'], optionsEn: ['Hello', 'Thank you', 'Goodbye'], answer: 0 },
    { say: 'شكرا', py: 'choukran', q: '他说了什么？', options: ['请', '谢谢', '好的'], optionsEn: ['Please', 'Thank you', 'OK'], answer: 1 },
    { say: 'شنو سميتك؟', py: 'chno smitek?', q: '他问了什么？', options: ['你好吗？', '你叫什么名字？', '你是哪里人？'], optionsEn: ['How are you?', "What's your name?", 'Where are you from?'], answer: 1 },
    { say: 'بسلامة', py: 'bslama', q: '他说了什么？', options: ['再见', '欢迎', '是'], optionsEn: ['Goodbye', 'Welcome', 'Yes'], answer: 0 },
    { say: 'واخا', py: 'wakha', q: '他说了什么？', options: ['不', '好的', '请'], optionsEn: ['No', 'OK', 'Please'], answer: 1 },
    { say: 'لاباس؟', py: 'labas?', q: '他问了什么？', options: ['你好吗？', '多少钱？', '你叫什么？'], optionsEn: ['How are you?', 'How much?', "What's your name?"], answer: 0 },
  ],
  respond: [
    { say: 'السلام عليكم!', py: 'salam 3alikom!', ar: '你好！', en: 'Hello!', ok: ['وعليكم السلام', 'السلام', 'سلام'], okPy: ['salam', 'alikom', 'alikoum', 'alaykum'], examples: ['وعليكم السلام!'] },
    { say: 'لاباس؟', py: 'labas?', ar: '你好吗？', en: 'How are you?', ok: ['لاباس', 'بخير', 'الحمد لله', 'مزيان'], okPy: ['labas', 'bikhir', 'bkhir', 'hamdulillah', 'hamdolilah', 'mzyan', 'mzian'], examples: ['لاباس، الحمد لله.', 'بخير، الحمد لله.'] },
    { say: 'شنو سميتك؟', py: 'chno smitek?', ar: '你叫什么名字？', en: "What's your name?", ok: ['سميتي', 'أنا'], okPy: ['smiti', 'ana'], examples: ['سميتي لي وي.'], hint: '说你的名字' },
    { say: 'متشرفين!', py: 'metcharfin!', ar: '很高兴认识你！', en: 'Nice to meet you!', ok: ['متشرفين', 'تشرفنا'], okPy: ['metcharfin', 'mtcharfin', 'tcharfna', 'metcharfine'], examples: ['متشرفين!'] },
    { say: 'شكرا!', py: 'choukran!', ar: '谢谢！', en: 'Thank you!', ok: ['بلا جميل', 'العفو', 'مرحبا'], okPy: ['blajmil', 'lafw', 'marhba', 'merhba', 'mrhba'], examples: ['بلا جميل!'], hint: '回答“不客气”' },
    { say: 'بسلامة!', py: 'bslama!', ar: '再见！', en: 'Bye!', ok: ['بسلامة', 'الله يسلمك'], okPy: ['bslama', 'beslama', 'llahysalmek', 'allahysalmek'], examples: ['بسلامة!', 'الله يسلمك!'] },
  ],
},

/* ======================= DAY 2 ======================= */
{
  id: 2, level: 'A1',
  title: '数字和买东西 · شحال؟',
  intro: `
    <h3 style="margin-top:0">今天的目标</h3>
    <p>会数 1 到 10，会问 <span class="ar-word" data-say="شحال؟">شحال؟</span>（多少钱？），会说自己是哪里人。在摩洛哥的市场（souk）里，<b>讲价</b>很正常！</p>
    <p class="note">💡 摩洛哥的钱叫 <span class="ar-word" data-say="درهم">درهم</span>（dirham，迪拉姆）。很多人也用老说法 “ريال” (ryal)：1 迪拉姆 = 20 ryal，所以听到大数字不要怕！</p>
    <p class="note">💡 “二”在达里贾语里是 <span class="ar-word" data-say="جوج">جوج</span> (jouj)，不是标准阿拉伯语的 اثنان。</p>`,
  words: [
    w('واحد', 'wa7ed', '一', 'one'),
    w('جوج', 'jouj', '二', 'two'),
    w('تلاتة', 'tlata', '三', 'three'),
    w('ربعة', 'reb3a', '四', 'four'),
    w('خمسة', 'khamsa', '五', 'five'),
    w('ستة', 'setta', '六', 'six'),
    w('سبعة', 'seb3a', '七', 'seven'),
    w('تمنية', 'tmenya', '八', 'eight'),
    w('تسعود', 'tes3oud', '九', 'nine'),
    w('عشرة', '3achra', '十', 'ten'),
    w('شحال؟', 'ch7al?', '多少？多少钱？', 'how much?'),
    w('درهم', 'derhem', '迪拉姆（摩洛哥钱）', 'dirham'),
    w('غالي', 'ghali', '贵', 'expensive'),
    w('رخيص', 'rkhis', '便宜', 'cheap'),
    w('بزاف', 'bzaf', '很，很多', 'a lot, very'),
    w('شوية', 'chwiya', '一点', 'a little'),
    w('منين نتا؟', 'mnin nta?', '你是哪里人？（对男）', 'where are you from? (to a man)'),
    w('أنا من الشينوا', 'ana mn chinwa', '我来自中国', "I'm from China"),
    w('المغرب', 'lmeghrib', '摩洛哥', 'Morocco'),
    w('بغيت', 'bghit', '我想要', 'I want'),
  ],
  dialogue: [
    { who: 'A', hz: 'السلام، شحال هادا؟', py: 'salam, ch7al hada?', ar: '你好，这个多少钱？', en: 'Hi, how much is this?' },
    { who: 'B', hz: 'عشرة دراهم.', py: '3achra drahem.', ar: '十迪拉姆。', en: 'Ten dirhams.' },
    { who: 'A', hz: 'غالي بزاف!', py: 'ghali bzaf!', ar: '太贵了！', en: 'Too expensive!' },
    { who: 'B', hz: 'منين نتا؟', py: 'mnin nta?', ar: '你是哪里人？', en: 'Where are you from?' },
    { who: 'A', hz: 'أنا من الشينوا.', py: 'ana mn chinwa.', ar: '我来自中国。', en: "I'm from China." },
    { who: 'B', hz: 'مرحبا بيك! خودها بتمنية.', py: 'mer7ba bik! khodha b tmenya.', ar: '欢迎你！八块拿走吧。', en: 'Welcome! Take it for eight.' },
    { who: 'A', hz: 'واخا، شكرا!', py: 'wakha, choukran!', ar: '好的，谢谢！', en: 'OK, thanks!' },
  ],
  grammar: `
    <h3 style="margin-top:0">“这个”分男女</h3>
    <table>
      <tr><th>达里贾语</th><th>中文</th><th>例子</th></tr>
      <tr><td class="ar-form" data-say="هادا">هادا</td><td>这个（阳性）</td><td class="ar-form" data-say="شحال هادا؟">شحال هادا؟</td></tr>
      <tr><td class="ar-form" data-say="هادي">هادي</td><td>这个（阴性）</td><td class="ar-form" data-say="شحال هادي؟">شحال هادي؟</td></tr>
    </table>
    <h3>“我来自……”</h3>
    <p><span class="ar-word" data-say="أنا من">أنا من</span> + 地方：<span class="ar-word" data-say="أنا من بيكين">أنا من بيكين</span>（我来自北京）。</p>
    <p>💡 “中国人”：男 <span class="ar-word" data-say="شينوي">شينوي</span> (chinwi)，女 <span class="ar-word" data-say="شينوية">شينوية</span> (chinwiya)。</p>`,
  letters: [
    L('د', 'دال', 'dal · d', '像拼音 d', 'd', 'د د ـد ـد', 'دار', 'dar', '家，房子', '只和右边连。'),
    L('ر', 'راء', 'ra · r', '弹舌的 r', 'rolled r', 'ر ر ـر ـر', 'راس', 'ras', '头', '只和右边连，尾巴往下。'),
    L('ز', 'زاي', 'zay · z', '像英语 z', 'z', 'ز ز ـز ـز', 'زوين', 'zwin', '漂亮', '和 ر 一样，多一个点。'),
    L('س', 'سين', 'sin · s', '像拼音 s', 's', 'س سـ ـسـ ـس', 'سلام', 'salam', '你好', '三个小牙齿。'),
    L('ش', 'شين', 'chin · ch', '像拼音 sh', 'sh', 'ش شـ ـشـ ـش', 'شكرا', 'choukran', '谢谢', '和 س 一样，上面三个点。'),
    L('ع', 'عين', '3ayn · 3', '喉咙深处的音（Arabizi 写成 3）', 'deep throat sound', 'ع عـ ـعـ ـع', 'عافاك', '3afak', '请', '中文里没有这个音，多听多模仿。'),
  ],
  listening: [
    { type: 'number', say: 'خمسة', py: 'khamsa', q: '写出你听到的数字', answer: 5 },
    { type: 'number', say: 'تمنية', py: 'tmenya', q: '写出你听到的数字', answer: 8 },
    { type: 'number', say: 'جوج', py: 'jouj', q: '写出你听到的数字', answer: 2 },
    { type: 'number', say: 'عشرة', py: '3achra', q: '写出你听到的数字', answer: 10 },
    { say: 'منين نتا؟', py: 'mnin nta?', q: '他问了什么？', options: ['你是哪里人？', '多少钱？', '你叫什么名字？'], optionsEn: ['Where are you from?', 'How much?', "What's your name?"], answer: 0 },
    { say: 'غالي بزاف', py: 'ghali bzaf', q: '他说了什么？', options: ['太贵了', '很便宜', '很漂亮'], optionsEn: ['Too expensive', 'Very cheap', 'Very beautiful'], answer: 0 },
  ],
  respond: [
    { say: 'منين نتا؟', py: 'mnin nta?', ar: '你是哪里人？', en: 'Where are you from?', ok: ['من', 'الشينوا', 'الصين', 'شينوي'], okPy: ['mn', 'men', 'chinwa', 'chinwi'], examples: ['أنا من الشينوا.'] },
    { say: 'واش نتا شينوي؟', py: 'wach nta chinwi?', ar: '你是中国人吗？', en: 'Are you Chinese?', ok: ['إيه', 'لا', 'شينوي', 'شينوية'], okPy: ['iyeh', 'iyah', 'chinwi', 'chinwiya'], examples: ['إيه، أنا شينوي.'] },
    { say: 'بغيتي شي حاجة؟', py: 'bghiti chi 7aja?', ar: '你想要什么吗？', en: 'Do you want something?', ok: ['بغيت', 'إيه', 'عافاك'], okPy: ['bghit', 'iyeh', 'afak'], examples: ['إيه، بغيت هادا عافاك.'] },
    { say: 'هادا بعشرة دراهم.', py: 'hada b 3achra drahem.', ar: '这个十迪拉姆。', en: 'This is ten dirhams.', ok: ['غالي', 'بزاف', 'واخا', 'شكرا'], okPy: ['ghali', 'bzaf', 'wakha', 'choukran', 'chokran', 'shukran'], examples: ['غالي بزاف!', 'واخا، شكرا.'], hint: '说“太贵了！”或者“好的”' },
    { say: 'شحال بغيتي؟', py: 'ch7al bghiti?', ar: '你要多少（个）？', en: 'How many do you want?', ok: ['واحد', 'جوج', 'تلاتة', 'ربعة', 'خمسة'], okPy: ['wahed', 'jouj', 'tlata', 'reba', 'khamsa'], examples: ['جوج عافاك.'] },
  ],
},
];

const SCENARIOS = [
{
  id: 'atay', icon: '🍵', level: '第1周',
  title: 'في القهوة · 在咖啡馆',
  steps: [
    { bot: 'مرحبا! شنو بغيتي؟', py: 'mer7ba! chno bghiti?', ar: '欢迎！你想要什么？', en: 'Welcome! What would you like?', ok: ['أتاي', 'قهوة', 'بغيت', 'عافاك'], okPy: ['atay', 'qahwa', 'kahwa', 'bghit', 'afak'], examples: ['بغيت أتاي عافاك.', 'قهوة عافاك.'] },
    { bot: 'بالسكر ولا بلا سكر؟', py: 'b sokkar wla bla sokkar?', ar: '加糖还是不加糖？', en: 'With sugar or without?', ok: ['بالسكر', 'بلا سكر', 'شوية'], okPy: ['bsokkar', 'blasokkar', 'sokar', 'chwiya'], examples: ['بلا سكر عافاك.', 'شوية ديال السكر.'] },
    { bot: 'تفضل. شي حاجة أخرى؟', py: 'tfeddel. chi 7aja khra?', ar: '请。还要别的吗？', en: 'Here you go. Anything else?', ok: ['لا', 'شكرا', 'إيه', 'بغيت'], okPy: ['la', 'choukran', 'iyeh', 'bghit'], examples: ['لا، شكرا.'] },
    { bot: 'عشرة دراهم.', py: '3achra drahem.', ar: '十迪拉姆。', en: 'Ten dirhams.', ok: ['تفضل', 'هاك', 'شكرا', 'واخا'], okPy: ['tfeddel', 'tfadal', 'hak', 'choukran', 'wakha'], examples: ['تفضل. شكرا!'] },
    { bot: 'بالصحة! بسلامة.', py: 'bse77a! bslama.', ar: '祝你健康（请慢用）！再见。', en: 'Enjoy! Goodbye.', ok: ['بسلامة', 'الله يسلمك', 'شكرا'], okPy: ['bslama', 'llahysalmek', 'choukran'], examples: ['الله يسلمك، بسلامة!'] },
  ],
},
{
  id: 'taxi', icon: '🚕', level: '第5周',
  title: 'الطاكسي · 坐出租车',
  steps: [
    { bot: 'السلام. فين غادي؟', py: 'salam. fin ghadi?', ar: '你好。你去哪儿？', en: 'Hi. Where are you going?', ok: ['ل', 'غادي', 'المدينة', 'بغيت نمشي'], okPy: ['ghadi', 'mdina', 'bghit', 'lmdina'], examples: ['غادي للمدينة القديمة عافاك.'] },
    { bot: 'واخا، طلع.', py: 'wakha, tle3.', ar: '好，上车吧。', en: 'OK, get in.', ok: ['شحال', 'شكرا', 'واخا'], okPy: ['chhal', 'choukran', 'wakha'], examples: ['شحال؟'] },
    { bot: 'عشرين درهم.', py: '3ichrin derhem.', ar: '二十迪拉姆。', en: 'Twenty dirhams.', ok: ['غالي', 'واخا', 'شوية', 'كونطور'], okPy: ['ghali', 'wakha', 'chwiya', 'kontor', 'compteur'], examples: ['غالي بزاف! شغل الكونطور عافاك.'], hint: '讲价，或者要求打表（الكونطور）' },
    { bot: 'وصلنا. هنا مزيان؟', py: 'wselna. hna mzyan?', ar: '到了。这里可以吗？', en: "We've arrived. Is here fine?", ok: ['إيه', 'مزيان', 'شكرا', 'هنا'], okPy: ['iyeh', 'mzyan', 'mzian', 'choukran', 'hna'], examples: ['إيه، هنا مزيان. شكرا!'] },
  ],
},
];

window.COURSES = window.COURSES || {};
window.COURSES.dar = {
  id: 'dar', name: 'Darija · 达里贾语', flag: '🇲🇦', lang: 'ar-MA', ui: 'zh',
  brand: '<span class="zh">الدارجة</span> Darija', title: 'Darija · 摩洛哥阿拉伯语 90 天',
  heroTitle: 'مرحبا! 👋 欢迎学习摩洛哥阿拉伯语',
  heroText: '90 天从零开始学达里贾语（摩洛哥阿拉伯语）：<b>听、说、读、写</b>，每个词都有中文和英文解释。',
  voiceTest: 'السلام عليكم! مرحبا بيك.',
  LESSONS, OUTLINE, SCENARIOS,
};
})();
