/* Course content. To add a day: push a new object into LESSONS (same shape as day 1). */
window.COURSE = (() => {

const OUTLINE = [
  { level: 'HSK1', weeks: [
    { n: 1, from: 1, to: 7, title: 'Pinyin، الأعداد، التحية' },
    { n: 2, from: 8, to: 14, title: 'الناس والحوايج' },
    { n: 3, from: 15, to: 21, title: 'الوقت والأفعال' },
    { n: 4, from: 22, to: 30, title: 'الطلاقة + امتحان HSK1' },
  ]},
  { level: 'HSK2', weeks: [
    { n: 5, from: 31, to: 37, title: 'المقارنة، الألوان، الملابس' },
    { n: 6, from: 38, to: 44, title: '过、着، السفر' },
    { n: 7, from: 45, to: 51, title: '因为…所以…، الصحة' },
    { n: 8, from: 52, to: 60, title: '得 + امتحان HSK2' },
  ]},
  { level: 'HSK3', weeks: [
    { n: 9, from: 61, to: 67, title: '把 و 被' },
    { n: 10, from: 68, to: 74, title: 'Complements' },
    { n: 11, from: 75, to: 81, title: 'الروابط + القراية' },
    { n: 12, from: 82, to: 86, title: 'الكتابة' },
    { n: 13, from: 87, to: 90, title: 'امتحان HSK3' },
  ]},
];

// Tone trainer: same syllable, 4 tones
const TONE_SET = [
  ['妈', 'mā', 'ماما', 1, 'mom'], ['麻', 'má', 'القنب', 2, 'hemp'], ['马', 'mǎ', 'العود', 3, 'horse'], ['骂', 'mà', 'سب', 4, 'to scold'],
  ['八', 'bā', '8', 1, 'eight'], ['拔', 'bá', 'جبد', 2, 'to pull out'], ['把', 'bǎ', 'المقبض', 3, 'handle'], ['爸', 'bà', 'بابا', 4, 'dad'],
  ['一', 'yī', '1', 1, 'one'], ['姨', 'yí', 'الخالة', 2, 'aunt'], ['椅', 'yǐ', 'الكرسي', 3, 'chair'], ['意', 'yì', 'المعنى', 4, 'meaning'],
  ['诗', 'shī', 'الشعر', 1, 'poem'], ['十', 'shí', '10', 2, 'ten'], ['使', 'shǐ', 'خلّى', 3, 'to make / cause'], ['是', 'shì', 'هو / كان', 4, 'to be'],
  ['汤', 'tāng', 'الحريرة / الصوبة', 1, 'soup'], ['糖', 'táng', 'السكر', 2, 'sugar'], ['躺', 'tǎng', 'تكّا', 3, 'to lie down'], ['烫', 'tàng', 'سخون بزاف', 4, 'very hot'],
  ['温', 'wēn', 'دافي', 1, 'warm'], ['文', 'wén', 'الكتابة', 2, 'writing'], ['问', 'wèn', 'سول', 4, 'to ask'], ['我', 'wǒ', 'أنا', 3, 'I / me'],
  ['天', 'tiān', 'السما / النهار', 1, 'sky / day'], ['田', 'tián', 'الفدان', 2, 'field'], ['舔', 'tiǎn', 'لحس', 3, 'to lick'], ['电', 'diàn', 'الضو', 4, 'electricity'],
  ['书', 'shū', 'الكتاب', 1, 'book'], ['熟', 'shú', 'طايب', 2, 'ripe / cooked'], ['水', 'shuǐ', 'الما', 3, 'water'], ['树', 'shù', 'الشجرة', 4, 'tree'],
].map(([hz, py, ar, tone, en]) => ({ hz, py, ar, tone, en }));

const w = (hz, py, ar, en, say) => ({ hz, py, ar, en, ...(say ? { say } : {}) });
const c = (hz, py, ar, en, tip) => ({ hz, py, ar, en, ...(tip ? { tip } : {}) });

const LESSONS = [
/* ======================= DAY 1 ======================= */
{
  id: 1, level: 'HSK1',
  title: 'الـ Tones + التحية 你好',
  intro: `
    <h3 style="margin-top:0">الشينوية مكتوبة بجوج طرق</h3>
    <p><b class="zh">汉字</b> (الحروف) هي الكتابة الحقيقية. و <b>Pinyin</b> كيعلمك <b>كيفاش تنطق</b> الحرف.
    كل syllable فيه 3 أجزاء: <span class="py">m + a + ˇ = mǎ</span></p>
    <h3>الـ 4 Tones ⚠️ (كليكي على كل حرف باش تسمعو)</h3>
    <table>
      <tr><th>Tone</th><th>كيفاش</th><th>مثال</th></tr>
      <tr><td>1 · ā</td><td>عالي ومستوي، بحال نوطة طويلة</td><td><span class="zh" data-say="妈">妈 mā</span> ماما</td></tr>
      <tr><td>2 · á</td><td>طالع، بحال "هاه؟"</td><td><span class="zh" data-say="麻">麻 má</span> القنب</td></tr>
      <tr><td>3 · ǎ</td><td>هابط ومن بعد طالع</td><td><span class="zh" data-say="马">马 mǎ</span> العود</td></tr>
      <tr><td>4 · à</td><td>هابط بقوة، بحال "لا!"</td><td><span class="zh" data-say="骂">骂 mà</span> سب</td></tr>
      <tr><td>0 · a</td><td>خفيف وقصير</td><td><span class="zh" data-say="吗">吗 ma</span> (السؤال)</td></tr>
    </table>
    <p class="note">🎵 دير 2 دقايق ديال <a href="#tones">تدريب الـ tones</a> كل نهار ف هاد الأسبوع.</p>
    <h3>الأصوات الصعاب على المغاربة</h3>
    <table>
      <tr><th>Pinyin</th><th>كيفاش</th><th>مثال</th></tr>
      <tr><td>h</td><td>بحال <b>خ</b> خفيفة</td><td><span class="zh" data-say="好">好 hǎo</span></td></tr>
      <tr><td>x</td><td>بين <b>ش</b> و <b>س</b>، والشفايف مبتاسمين</td><td><span class="zh" data-say="谢谢">谢谢 xièxie</span></td></tr>
      <tr><td>q</td><td><b>تش</b> مع نفَس</td><td><span class="zh" data-say="七">七 qī</span></td></tr>
      <tr><td>j</td><td><b>دج</b> رقيقة</td><td><span class="zh" data-say="叫">叫 jiào</span></td></tr>
      <tr><td>zh / ch / sh</td><td>اللسان مرجوع لور</td><td><span class="zh" data-say="是">是 shì</span></td></tr>
      <tr><td>z / c</td><td><b>دز</b> / <b>تس</b> + نفَس</td><td><span class="zh" data-say="再见">再见 zàijiàn</span></td></tr>
      <tr><td>r</td><td>بين <b>j</b> ديال الفرنسية و r الإنگليزية</td><td><span class="zh" data-say="人">人 rén</span></td></tr>
      <tr><td>ü</td><td>بحال <b>u</b> ف الفرنسية (tu)</td><td><span class="zh" data-say="女">女 nǚ</span></td></tr>
      <tr><td>b / d / g</td><td>p / t / k <b>بلا نفَس</b></td><td><span class="zh" data-say="大">大 dà</span></td></tr>
      <tr><td>p / t / k</td><td><b>بنفَس قوي</b></td><td><span class="zh" data-say="他">他 tā</span></td></tr>
    </table>`,
  words: [
    w('你', 'nǐ', 'نتا / نتي', 'you'),
    w('我', 'wǒ', 'أنا', 'I / me'),
    w('他', 'tā', 'هو', 'he / him'),
    w('她', 'tā', 'هي', 'she / her'),
    w('好', 'hǎo', 'مزيان', 'good'),
    w('你好', 'nǐ hǎo', 'السلام', 'hello'),
    w('谢谢', 'xièxie', 'شكرا', 'thank you'),
    w('不客气', 'bú kèqi', 'بلا جميل', 'you\'re welcome'),
    w('再见', 'zàijiàn', 'بسلامة', 'goodbye'),
    w('叫', 'jiào', 'تسمّى', 'to be called'),
    w('什么', 'shénme', 'شنو', 'what'),
    w('名字', 'míngzi', 'السمية', 'name'),
    w('呢', 'ne', 'و نتا؟ (أداة)', 'and you? (particle)'),
    w('很', 'hěn', 'بزاف / جدا', 'very'),
    w('高兴', 'gāoxìng', 'فرحان', 'happy'),
    w('认识', 'rènshi', 'عرف (شي حد)', 'to know (someone)'),
    w('也', 'yě', 'حتى / تا', 'also / too'),
  ],
  dialogue: [
    { who: 'A', hz: '你好！', py: 'Nǐ hǎo!', ar: 'السلام!', en: 'Hello!' },
    { who: 'B', hz: '你好！', py: 'Nǐ hǎo!', ar: 'السلام!', en: 'Hello!' },
    { who: 'A', hz: '你叫什么名字？', py: 'Nǐ jiào shénme míngzi?', ar: 'شنو سميتك؟', en: 'What\'s your name?' },
    { who: 'B', hz: '我叫萨拉赫丁。你呢？', py: 'Wǒ jiào Sàlāhèdīng. Nǐ ne?', ar: 'سميتي صلاح الدين. ونتا؟', en: 'My name is Salah-eddine. And you?' },
    { who: 'A', hz: '我叫王明。很高兴认识你。', py: 'Wǒ jiào Wáng Míng. Hěn gāoxìng rènshi nǐ.', ar: 'سميتي وانگ مينگ. فرحان بالتعرف عليك.', en: 'My name is Wang Ming. Nice to meet you.' },
    { who: 'B', hz: '我也很高兴认识你。谢谢！', py: 'Wǒ yě hěn gāoxìng rènshi nǐ. Xièxie!', ar: 'حتى أنا فرحان بالتعرف عليك. شكرا!', en: 'Nice to meet you too. Thank you!' },
    { who: 'A', hz: '不客气！再见！', py: 'Bú kèqi! Zàijiàn!', ar: 'بلا جميل! بسلامة!', en: 'You\'re welcome! Goodbye!' },
  ],
  grammar: `
    <h3 style="margin-top:0">1. ترتيب الجملة: الفاعل + الفعل + المفعول</h3>
    <pre>我    叫     王明。
أنا   تسمّى   وانگ مينگ</pre>
    <h3>2. السؤال بـ 什么: الترتيب ما كيتبدلش</h3>
    <p>كتحط 什么 ف البلاصة ديال الجواب:</p>
    <pre>你  叫  什么名字？   ← السؤال
我  叫  王明。        ← الجواب</pre>
    <h3>3. 也 كتجي ديما قبل الفعل</h3>
    <pre>我 也 很高兴。  ✅
也 我 很高兴。  ❌</pre>
    <h3>4. تبديل الـ tones</h3>
    <ul>
      <li><b>3 + 3 → 2 + 3</b>: <span class="zh" data-say="你好">你好</span> كيتكتب nǐ hǎo ولكن كيتنطق <b>ní hǎo</b>.</li>
      <li><b>不 + tone 4 → bú</b>: <span class="zh" data-say="不客气">不客气</span> = <b>bú</b> kèqi.</li>
    </ul>
    <h3>5. 呢 = "ونتا؟"</h3>
    <p>من بعد ما تجاوب، كتقدر ترجع نفس السؤال بـ <span class="zh" data-say="你呢？">你呢？</span></p>`,
  chars: [
    c('一', 'yī', '1', 'one (1)', 'خط واحد من اليسار لليمين (عكس العربية!)'),
    c('二', 'èr', '2', 'two (2)', 'القصير الفوقاني هو الأول'),
    c('三', 'sān', '3', 'three (3)', 'الوسطاني هو القصير'),
    c('人', 'rén', 'بنادم', 'person', 'جوج رجلين كيتمشاو'),
    c('口', 'kǒu', 'الفم', 'mouth', 'الفوق واليمين ف خط واحد، والتحت هو الأخير'),
    c('大', 'dà', 'كبير', 'big', 'بنادم 人 حال يديه 一 = كبير'),
    c('你', 'nǐ', 'نتا', 'you', '亻(بنادم) + 尔: البنادم لي قدامي'),
    c('好', 'hǎo', 'مزيان', 'good', '女 (مرا) + 子 (ولد): مرا مع ولدها = مزيان ❤️'),
    c('我', 'wǒ', 'أنا', 'I / me', '7 خطوط، كتب بشوية'),
  ],
  listening: [
    { say: '你好！', py: 'Nǐ hǎo!', q: 'شنو گال؟ · What did they say?', options: ['السلام', 'شكرا', 'بسلامة'], optionsEn: ['Hello', 'Thank you', 'Goodbye'], answer: 0 },
    { say: '马', py: 'mǎ', ar: 'العود', en: 'horse', q: 'أشمن tone؟ · Which tone?', options: ['mā', 'má', 'mǎ', 'mà'], answer: 2 },
    { say: '谢谢！', py: 'Xièxie!', q: 'شنو گال؟ · What did they say?', options: ['بلا جميل', 'شكرا', 'السلام'], optionsEn: ["You're welcome", 'Thank you', 'Hello'], answer: 1 },
    { say: '妈', py: 'mā', ar: 'ماما', en: 'mom', q: 'أشمن tone؟ · Which tone?', options: ['mā', 'má', 'mǎ', 'mà'], answer: 0 },
    { say: '你叫什么名字？', py: 'Nǐ jiào shénme míngzi?', ar: 'شنو سميتك؟', en: 'What\'s your name?', q: 'شنو سولك؟ · What did they ask?', options: ['شنو سميتك؟', 'لاباس عليك؟', 'فين ساكن؟'], optionsEn: ["What's your name?", 'How are you?', 'Where do you live?'], answer: 0 },
    { say: '骂', py: 'mà', ar: 'سب', en: 'to scold', q: 'أشمن tone؟ · Which tone?', options: ['mā', 'má', 'mǎ', 'mà'], answer: 3 },
    { say: '我叫王明。', py: 'Wǒ jiào Wáng Míng.', q: 'شنو سميتو؟ · What is his name?', options: ['王明', '李明', '王红'], answer: 0 },
    { say: '麻', py: 'má', ar: 'القنب', en: 'hemp', q: 'أشمن tone؟ · Which tone?', options: ['mā', 'má', 'mǎ', 'mà'], answer: 1 },
    { say: '我也很高兴认识你。', py: 'Wǒ yě hěn gāoxìng rènshi nǐ.', ar: 'حتى أنا فرحان بالتعرف عليك.', en: 'Nice to meet you too.', q: 'شنو المعنى؟ · What does it mean?', options: ['حتى أنا فرحان بالتعرف عليك', 'أنا ما فرحانش', 'شكرا بزاف'], optionsEn: ['Nice to meet you too', "I'm not happy", 'Thanks a lot'], answer: 0 },
    { say: '再见！', py: 'Zàijiàn!', q: 'شنو گال؟ · What did they say?', options: ['السلام', 'بسلامة', 'شكرا'], optionsEn: ['Hello', 'Goodbye', 'Thank you'], answer: 1 },
  ],
  respond: [
    { say: '你好！', py: 'Nǐ hǎo!', ar: 'السلام!', en: 'Hello!', ok: ['你好', '您好'], okPy: ['nihao', 'ninhao'], examples: ['你好！'] },
    { say: '你叫什么名字？', py: 'Nǐ jiào shénme míngzi?', ar: 'شنو سميتك؟', en: 'What\'s your name?', ok: ['我叫', '叫'], okPy: ['wojiao', 'jiao'], examples: ['我叫萨拉赫丁。'], hint: 'گولو سميتك' },
    { say: '谢谢！', py: 'Xièxie!', ar: 'شكرا!', en: 'Thank you!', ok: ['不客气', '不用谢'], okPy: ['bukeqi', 'buyongxie'], examples: ['不客气！'] },
    { say: '我叫王明。你呢？', py: 'Wǒ jiào Wáng Míng. Nǐ ne?', ar: 'سميتي وانگ مينگ. ونتا؟', en: 'My name is Wang Ming. And you?', ok: ['我叫'], okPy: ['wojiao'], examples: ['我叫萨拉赫丁。'] },
    { say: '很高兴认识你。', py: 'Hěn gāoxìng rènshi nǐ.', ar: 'فرحان بالتعرف عليك.', en: 'Nice to meet you.', ok: ['也很高兴', '高兴认识'], okPy: ['yehengaoxing', 'gaoxingrenshi'], examples: ['我也很高兴认识你。'] },
    { say: '再见！', py: 'Zàijiàn!', ar: 'بسلامة!', en: 'Goodbye!', ok: ['再见', '拜拜'], okPy: ['zaijian', 'baibai'], examples: ['再见！'] },
  ],
},

/* ======================= DAY 2 ======================= */
{
  id: 2, level: 'HSK1',
  title: 'الأعداد 1→99 + 是 / 不是 + 吗',
  intro: `
    <h3 style="margin-top:0">الأعداد ساهلين بزاف 🎉</h3>
    <p>كتعلم غير 1 حتى 10، والباقي كتركبو بحال الليگو:</p>
    <table>
      <tr><th>الرقم</th><th>كيفاش</th><th>الشينوية</th></tr>
      <tr><td>11</td><td>10 + 1</td><td><span class="zh" data-say="十一">十一 shíyī</span></td></tr>
      <tr><td>20</td><td>2 × 10</td><td><span class="zh" data-say="二十">二十 èrshí</span></td></tr>
      <tr><td>35</td><td>3 × 10 + 5</td><td><span class="zh" data-say="三十五">三十五 sānshíwǔ</span></td></tr>
      <tr><td>99</td><td>9 × 10 + 9</td><td><span class="zh" data-say="九十九">九十九 jiǔshíjiǔ</span></td></tr>
    </table>
    <p class="note">✋ ف الشين كيحسبو حتى 10 بيد وحدة! قلب على "Chinese hand numbers" باش تشوف الإشارات.</p>
    <h3>الـ Initials (البداية ديال الـ syllable)</h3>
    <p>كليكي على كل مثال وعاودو:</p>
    <table>
      <tr><th>الشفايف</th><td><span class="zh" data-say="八">b 八</span> · <span class="zh" data-say="怕">p 怕</span> · <span class="zh" data-say="妈">m 妈</span> · <span class="zh" data-say="发">f 发</span></td></tr>
      <tr><th>اللسان الفوق</th><td><span class="zh" data-say="大">d 大</span> · <span class="zh" data-say="他">t 他</span> · <span class="zh" data-say="你">n 你</span> · <span class="zh" data-say="六">l 六</span></td></tr>
      <tr><th>الحلق</th><td><span class="zh" data-say="个">g 个</span> · <span class="zh" data-say="开">k 开</span> · <span class="zh" data-say="好">h 好</span></td></tr>
      <tr><th>رقيقين</th><td><span class="zh" data-say="九">j 九</span> · <span class="zh" data-say="七">q 七</span> · <span class="zh" data-say="谢">x 谢</span></td></tr>
      <tr><th>اللسان مرجوع</th><td><span class="zh" data-say="中">zh 中</span> · <span class="zh" data-say="吃">ch 吃</span> · <span class="zh" data-say="是">sh 是</span> · <span class="zh" data-say="人">r 人</span></td></tr>
      <tr><th>الأسنان</th><td><span class="zh" data-say="再">z 再</span> · <span class="zh" data-say="菜">c 菜</span> · <span class="zh" data-say="三">s 三</span></td></tr>
    </table>`,
  words: [
    w('一', 'yī', '1', 'one (1)'), w('二', 'èr', '2', 'two (2)'), w('三', 'sān', '3', 'three (3)'), w('四', 'sì', '4', 'four (4)'), w('五', 'wǔ', '5', 'five (5)'),
    w('六', 'liù', '6', 'six (6)'), w('七', 'qī', '7', 'seven (7)'), w('八', 'bā', '8', 'eight (8)'), w('九', 'jiǔ', '9', 'nine (9)'), w('十', 'shí', '10', 'ten (10)'),
    w('是', 'shì', 'هو / كان (to be)', 'to be (am / is / are)'),
    w('不', 'bù', 'لا / ماشي', 'not / no'),
    w('吗', 'ma', 'واش؟ (أداة السؤال)', 'question particle (yes/no?)'),
    w('老师', 'lǎoshī', 'الأستاذ', 'teacher'),
    w('学生', 'xuésheng', 'الطالب / التلميذ', 'student'),
    w('中国', 'Zhōngguó', 'الشين', 'China'),
    w('人', 'rén', 'بنادم', 'person'),
    w('中国人', 'Zhōngguó rén', 'شينوي', 'Chinese (person)'),
    w('摩洛哥人', 'Mòluògē rén', 'مغربي', 'Moroccan (person)'),
  ],
  dialogue: [
    { who: 'A', hz: '你好！你是老师吗？', py: 'Nǐ hǎo! Nǐ shì lǎoshī ma?', ar: 'السلام! واش نتا أستاذ؟', en: 'Hello! Are you a teacher?' },
    { who: 'B', hz: '不是，我不是老师。我是学生。', py: 'Bú shì, wǒ bú shì lǎoshī. Wǒ shì xuésheng.', ar: 'لا، أنا ماشي أستاذ. أنا طالب.', en: 'No, I\'m not a teacher. I\'m a student.' },
    { who: 'A', hz: '你是中国人吗？', py: 'Nǐ shì Zhōngguó rén ma?', ar: 'واش نتا شينوي؟', en: 'Are you Chinese?' },
    { who: 'B', hz: '不是，我是摩洛哥人。你呢？', py: 'Bú shì, wǒ shì Mòluògē rén. Nǐ ne?', ar: 'لا، أنا مغربي. ونتا؟', en: 'No, I\'m Moroccan. And you?' },
    { who: 'A', hz: '我是中国人。我是老师。', py: 'Wǒ shì Zhōngguó rén. Wǒ shì lǎoshī.', ar: 'أنا شينوي. أنا أستاذ.', en: 'I\'m Chinese. I\'m a teacher.' },
  ],
  grammar: `
    <h3 style="margin-top:0">1. 是 = "هو / كان" بين جوج أسماء</h3>
    <pre>我  是  学生。
أنا (هو) طالب</pre>
    <p class="note">⚠️ 是 كتربط غير بين جوج <b>أسماء</b>. ما كتگولش 我是好 ❌، كتگول <span class="zh" data-say="我很好">我很好</span> ✅ (مع الصفات كنستعملو 很).</p>
    <h3>2. النفي: 不 قبل الفعل</h3>
    <pre>我  不是  老师。   ← أنا ماشي أستاذ</pre>
    <p>وتفكر: <b>不 + tone 4 → bú</b>، إذن <span class="zh" data-say="不是">不是</span> = <b>bú shì</b>.</p>
    <h3>3. السؤال بـ 吗: زيد 吗 ف اللخر وصافي</h3>
    <pre>你是学生。     ← نتا طالب.
你是学生吗？   ← واش نتا طالب؟</pre>
    <h3>4. الجواب على 吗</h3>
    <p>ما كاينش "إيه" و "لا" بحال عندنا. كتعاود الفعل:</p>
    <pre>你是老师吗？
是。/ 是，我是老师。     ← إيه
不是。/ 不是，我是学生。 ← لا</pre>`,
  chars: [
    c('四', 'sì', '4', 'four (4)', 'السكات (口) هو الأول، والداخل من بعد، والتحت هو الأخير'),
    c('五', 'wǔ', '5', 'five (5)'),
    c('六', 'liù', '6', 'six (6)', 'النقطة الفوق هي الأولى'),
    c('七', 'qī', '7', 'seven (7)', 'الخط الأفقي هو الأول'),
    c('八', 'bā', '8', 'eight (8)', 'جوج خطوط بحال 人 مفرقين'),
    c('九', 'jiǔ', '9', 'nine (9)'),
    c('十', 'shí', '10', 'ten (10)', 'الأفقي قبل العمودي'),
    c('是', 'shì', 'هو / كان', 'to be (am / is / are)', '日 (الشمس) الفوق + 正 التحت'),
    c('不', 'bù', 'لا', 'not / no'),
    c('中', 'zhōng', 'الوسط', 'middle', '口 + خط ف الوسط = الوسط. 中国 = "بلاد الوسط"'),
  ],
  listening: [
    { type: 'number', say: '七', py: 'qī', q: 'كتب الرقم لي سمعتي · Type the number you hear', answer: 7 },
    { type: 'number', say: '十二', py: 'shí\'èr', q: 'كتب الرقم · Type the number', answer: 12 },
    { type: 'number', say: '二十五', py: 'èrshíwǔ', q: 'كتب الرقم · Type the number', answer: 25 },
    { type: 'number', say: '四十八', py: 'sìshíbā', q: 'كتب الرقم · Type the number', answer: 48 },
    { type: 'number', say: '九十九', py: 'jiǔshíjiǔ', q: 'كتب الرقم · Type the number', answer: 99 },
    { type: 'number', say: '六十三', py: 'liùshísān', q: 'كتب الرقم · Type the number', answer: 63 },
    { say: '我不是老师。', py: 'Wǒ bú shì lǎoshī.', q: 'شنو گال؟ · What did they say?', options: ['أنا ماشي أستاذ', 'أنا أستاذ', 'واش نتا أستاذ؟'], optionsEn: ["I'm not a teacher", "I'm a teacher", 'Are you a teacher?'], answer: 0 },
    { say: '你是学生吗？', py: 'Nǐ shì xuésheng ma?', q: 'شنو گال؟ · What did they say?', options: ['أنا طالب', 'واش نتا طالب؟', 'نتا ماشي طالب'], optionsEn: ["I'm a student", 'Are you a student?', "You're not a student"], answer: 1 },
    { say: '他是中国人。', py: 'Tā shì Zhōngguó rén.', q: 'شنو گال؟ · What did they say?', options: ['هو ماشي شينوي', 'واش هو شينوي؟', 'هو شينوي'], optionsEn: ["He isn't Chinese", 'Is he Chinese?', 'He is Chinese'], answer: 2 },
    { say: '我是摩洛哥人。', py: 'Wǒ shì Mòluògē rén.', q: 'منين هو؟ · Where is he from?', options: ['من الشين', 'من المغرب', 'ما گالش'], optionsEn: ['From China', 'From Morocco', "He didn't say"], answer: 1 },
  ],
  respond: [
    { say: '你好吗？', py: 'Nǐ hǎo ma?', ar: 'لاباس عليك؟', en: 'How are you?', ok: ['很好', '还可以', '不太好', '好'], okPy: ['henhao', 'haikeyi', 'butaihao', 'hao'], examples: ['我很好，谢谢！你呢？', '还可以。'] },
    { say: '你是老师吗？', py: 'Nǐ shì lǎoshī ma?', ar: 'واش نتا أستاذ؟', en: 'Are you a teacher?', ok: ['不是', '是'], okPy: ['bushi', 'shi'], examples: ['不是，我是学生。', '是，我是老师。'] },
    { say: '你是中国人吗？', py: 'Nǐ shì Zhōngguó rén ma?', ar: 'واش نتا شينوي؟', en: 'Are you Chinese?', ok: ['不是', '摩洛哥'], okPy: ['bushi', 'moluoge'], examples: ['不是，我是摩洛哥人。'] },
    { say: '你是学生吗？', py: 'Nǐ shì xuésheng ma?', ar: 'واش نتا طالب؟', en: 'Are you a student?', ok: ['是', '不是'], okPy: ['shi', 'bushi'], examples: ['是，我是学生。', '不是，我不是学生。'] },
    { say: '我是中国人。你呢？', py: 'Wǒ shì Zhōngguó rén. Nǐ ne?', ar: 'أنا شينوي. ونتا؟', en: 'I\'m Chinese. And you?', ok: ['摩洛哥', '我是'], okPy: ['moluoge', 'woshi'], examples: ['我是摩洛哥人。'] },
  ],
},
];

return { LESSONS, OUTLINE, TONE_SET };
})();

// Register the Chinese course next to the English one (js/data-en.js).
window.COURSES = window.COURSES || {};
window.COURSES.zh = Object.assign(window.COURSE, {
  id: 'zh', name: 'الشينوية', flag: '🇨🇳', lang: 'zh-CN',
  brand: '<span class="zh">中文</span> HSK 1→3', title: '中文 · HSK 1→3 ف 90 يوم',
  heroTitle: '你好！👋 مرحبا بيك',
  heroText: 'كور كامل من الصفر حتى HSK3 ف 90 يوم: <b>الكتابة، النطق، السمع، والجواب.</b>',
  voiceTest: '你好！我是你的中文老师。',
});
