/* Mock exams in the official HSK format (written for practice, not official papers).
   HSK1: listening 20 + reading 20, 40 minutes, 200 points, pass = 120.
   Answers: tf → true/false; everything else → option index (0 = A). */
window.EXAMS = [
{
  id: 'hsk1-1', level: 'HSK1', title: 'HSK1 · امتحان تجريبي 1', minutes: 40, pass: 120,
  sections: [
    {
      key: 'listen', title: '一、听力 · السمع', parts: [
        {
          type: 'tf-audio', title: '第一部分 · الجزء 1 (1–5)',
          intro: 'سمع الكلمة (كتقدر تسمعها جوج مرات)، وگول واش التصويرة مطابقة ✓ ولا لا ✗.',
          items: [
            { say: '看书', py: 'kàn shū', pic: '📖', answer: true, ar: 'قرا كتاب', en: 'read a book' },
            { say: '小猫', py: 'xiǎo māo', pic: '🐶', answer: false, ar: 'مش صغير', en: 'kitten' },
            { say: '打电话', py: 'dǎ diànhuà', pic: '📞', answer: true, ar: 'عيّط ف التيليفون', en: 'make a phone call' },
            { say: '下雨', py: 'xià yǔ', pic: '☀️', answer: false, ar: 'كتصب الشتا', en: 'to rain' },
            { say: '医生', py: 'yīshēng', pic: '🧑‍⚕️', answer: true, ar: 'الطبيب', en: 'doctor' },
          ],
        },
        {
          type: 'pic-choice', title: '第二部分 · الجزء 2 (6–10)',
          intro: 'سمع الجملة واختار التصويرة المناسبة.',
          items: [
            { say: '我喜欢吃苹果。', py: 'Wǒ xǐhuan chī píngguǒ.', pics: ['🍎', '🍚', '🍵'], answer: 0, ar: 'كنبغي ناكل التفاح.', en: 'I like eating apples.' },
            { say: '我坐出租车去学校。', py: 'Wǒ zuò chūzūchē qù xuéxiào.', pics: ['✈️', '🚕', '📖'], answer: 1, ar: 'كنمشي للمدرسة ف الطاكسي.', en: 'I take a taxi to school.' },
            { say: '她在睡觉呢。', py: 'Tā zài shuìjiào ne.', pics: ['📺', '🍽️', '😴'], answer: 2, ar: 'هي ناعسة دابا.', en: 'She is sleeping.' },
            { say: '今天天气很冷。', py: 'Jīntiān tiānqì hěn lěng.', pics: ['❄️', '☀️', '🌧️'], answer: 0, ar: 'اليوم الجو بارد بزاف.', en: "It's very cold today." },
            { say: '我爸爸在电脑前面工作。', py: 'Wǒ bàba zài diànnǎo qiánmiàn gōngzuò.', pics: ['💻', '📞', '🐱'], answer: 0, ar: 'بابا كيخدم قدام البيسي.', en: 'My dad works in front of the computer.' },
          ],
        },
        {
          type: 'match-audio', title: '第三部分 · الجزء 3 (11–15)',
          intro: 'سمع الحوار واختار التصويرة المناسبة (A–F). كاينة تصويرة وحدة زايدة.',
          options: ['🏥', '🎬', '✈️', '🤝', '🛍️', '🍚'],
          items: [
            { lines: [{ who: '女', hz: '你好！你叫什么名字？' }, { who: '男', hz: '我叫李明，很高兴认识你。' }], py: 'Nǐ hǎo! Nǐ jiào shénme míngzi? — Wǒ jiào Lǐ Míng, hěn gāoxìng rènshi nǐ.', answer: 3, ar: 'السلام! شنو سميتك؟ — سميتي لي مينگ، فرحان بالتعرف عليك.', en: "Hello! What's your name? — I'm Li Ming, nice to meet you." },
            { lines: [{ who: '男', hz: '你想吃什么？' }, { who: '女', hz: '我想吃米饭和菜。' }], py: 'Nǐ xiǎng chī shénme? — Wǒ xiǎng chī mǐfàn hé cài.', answer: 5, ar: 'شنو بغيتي تاكل؟ — بغيت ناكل الروز والخضرة.', en: 'What do you want to eat? — I want rice and vegetables.' },
            { lines: [{ who: '女', hz: '这个杯子多少钱？' }, { who: '男', hz: '二十块。' }], py: 'Zhège bēizi duōshao qián? — Èrshí kuài.', answer: 4, ar: 'بشحال هاد الكاس؟ — 20 يوان.', en: 'How much is this cup? — 20 yuan.' },
            { lines: [{ who: '男', hz: '你明天去医院吗？' }, { who: '女', hz: '是，我去看医生。' }], py: 'Nǐ míngtiān qù yīyuàn ma? — Shì, wǒ qù kàn yīshēng.', answer: 0, ar: 'واش غدا غتمشي للسبيطار؟ — إيه، غنمشي عند الطبيب.', en: 'Are you going to the hospital tomorrow? — Yes, I am seeing a doctor.' },
            { lines: [{ who: '女', hz: '我们下午去看电影，好吗？' }, { who: '男', hz: '好的。' }], py: 'Wǒmen xiàwǔ qù kàn diànyǐng, hǎo ma? — Hǎo de.', answer: 1, ar: 'نمشيو العشية نشوفو فيلم، واخا؟ — واخا.', en: "Let's go see a movie this afternoon, OK? — OK." },
          ],
        },
        {
          type: 'text-choice', title: '第四部分 · الجزء 4 (16–20)',
          intro: 'سمع الجملة والسؤال، واختار الجواب الصحيح.',
          items: [
            { say: '我叫王小月，我是学生，我在北京学习。', q: '她在哪儿学习？', py: 'Wǒ jiào Wáng Xiǎoyuè, wǒ shì xuésheng, wǒ zài Běijīng xuéxí. — Tā zài nǎr xuéxí?', options: [{ hz: '北京', py: 'Běijīng' }, { hz: '商店', py: 'shāngdiàn' }, { hz: '医院', py: 'yīyuàn' }], answer: 0, ar: 'سميتي وانگ شياويوي، أنا طالبة، كنقرا ف بكين. — فين كتقرا؟', en: "I'm Wang Xiaoyue, a student studying in Beijing. — Where does she study?" },
            { say: '现在是下午三点，我四点去商店。', q: '现在几点？', py: 'Xiànzài shì xiàwǔ sān diǎn, wǒ sì diǎn qù shāngdiàn. — Xiànzài jǐ diǎn?', options: [{ hz: '三点', py: 'sān diǎn' }, { hz: '四点', py: 'sì diǎn' }, { hz: '十点', py: 'shí diǎn' }], answer: 0, ar: 'دابا الثلاثة ديال العشية، غنمشي للحانوت مع الربعة. — شحال الساعة دابا؟', en: "It's 3 pm now, I'm going to the shop at 4. — What time is it now?" },
            { say: '我有一个女儿，她今年七岁了。', q: '他女儿几岁？', py: "Wǒ yǒu yí ge nǚ'ér, tā jīnnián qī suì le. — Tā nǚ'ér jǐ suì?", options: [{ hz: '六岁', py: 'liù suì' }, { hz: '七岁', py: 'qī suì' }, { hz: '十岁', py: 'shí suì' }], answer: 1, ar: 'عندي بنت، عندها 7 سنين هاد العام. — شحال ف عمر بنتو؟', en: 'I have a daughter, she is 7 this year. — How old is his daughter?' },
            { say: '昨天我和朋友去饭店吃饭了。', q: '他昨天和谁吃饭了？', py: 'Zuótiān wǒ hé péngyou qù fàndiàn chīfàn le. — Tā zuótiān hé shéi chīfàn le?', options: [{ hz: '妈妈', py: 'māma' }, { hz: '老师', py: 'lǎoshī' }, { hz: '朋友', py: 'péngyou' }], answer: 2, ar: 'البارح مشيت مع صاحبي للريسطورون وكلينا. — مع من كلا البارح؟', en: 'Yesterday I ate at a restaurant with a friend. — Who did he eat with?' },
            { say: '这是我的桌子，那是我同学的椅子。', q: '那是谁的椅子？', py: 'Zhè shì wǒ de zhuōzi, nà shì wǒ tóngxué de yǐzi. — Nà shì shéi de yǐzi?', options: [{ hz: '他的', py: 'tā de' }, { hz: '同学的', py: 'tóngxué de' }, { hz: '老师的', py: 'lǎoshī de' }], answer: 1, ar: 'هادي الطبلة ديالي، وداك الكرسي ديال صاحبي ف القسم. — ديال من داك الكرسي؟', en: "This is my desk, that is my classmate's chair. — Whose chair is that?" },
          ],
        },
      ],
    },
    {
      key: 'read', title: '二、阅读 · القراية', parts: [
        {
          type: 'tf-pic', title: '第一部分 · الجزء 1 (21–25)',
          intro: 'شوف التصويرة والكلمة: واش متطابقين ✓ ولا لا ✗؟',
          items: [
            { pic: '🐱', hz: '猫', py: 'māo', answer: true, ar: 'المش', en: 'cat' },
            { pic: '🍎', hz: '米饭', py: 'mǐfàn', answer: false, ar: 'الروز', en: 'rice' },
            { pic: '✈️', hz: '飞机', py: 'fēijī', answer: true, ar: 'الطيارة', en: 'airplane' },
            { pic: '📺', hz: '电脑', py: 'diànnǎo', answer: false, ar: 'البيسي', en: 'computer' },
            { pic: '👕', hz: '衣服', py: 'yīfu', answer: true, ar: 'الحوايج', en: 'clothes' },
          ],
        },
        {
          type: 'match', title: '第二部分 · الجزء 2 (26–30)',
          intro: 'اختار التصويرة المناسبة لكل جملة (A–F). كاينة وحدة زايدة.',
          options: ['🍵', '✈️', '🐶', '🍎', '✍️', '🌧️'],
          items: [
            { hz: '我很喜欢这个小狗。', py: 'Wǒ hěn xǐhuan zhège xiǎo gǒu.', answer: 2, ar: 'كنبغي بزاف هاد الكلب الصغير.', en: 'I really like this puppy.' },
            { hz: '你看，下雨了。', py: 'Nǐ kàn, xià yǔ le.', answer: 5, ar: 'شوف، بدات الشتا.', en: "Look, it's raining." },
            { hz: '他在写字。', py: 'Tā zài xiě zì.', answer: 4, ar: 'هو كيكتب.', en: 'He is writing characters.' },
            { hz: '请喝茶。', py: 'Qǐng hē chá.', answer: 0, ar: 'تفضل، شرب أتاي.', en: 'Please have some tea.' },
            { hz: '我们坐飞机去北京。', py: 'Wǒmen zuò fēijī qù Běijīng.', answer: 1, ar: 'غنمشيو لبكين ف الطيارة.', en: "We're flying to Beijing." },
          ],
        },
        {
          type: 'match', title: '第三部分 · الجزء 3 (31–35)',
          intro: 'لقى الجواب المناسب لكل سؤال (A–F). كاين جواب واحد زايد.',
          options: [
            { hz: '没关系。', py: 'Méi guānxi.' },
            { hz: '明天上午。', py: 'Míngtiān shàngwǔ.' },
            { hz: '我喜欢喝茶。', py: 'Wǒ xǐhuan hē chá.' },
            { hz: '我是中国人。', py: 'Wǒ shì Zhōngguó rén.' },
            { hz: '会，我会说一点儿。', py: 'Huì, wǒ huì shuō yìdiǎnr.' },
            { hz: '三口人：爸爸、妈妈和我。', py: 'Sān kǒu rén: bàba, māma hé wǒ.' },
          ],
          items: [
            { hz: '你是哪国人？', py: 'Nǐ shì nǎ guó rén?', answer: 3, ar: 'منين نتا (أشمن بلاد)؟', en: 'What country are you from?' },
            { hz: '你家有几口人？', py: 'Nǐ jiā yǒu jǐ kǒu rén?', answer: 5, ar: 'شحال ديال الناس ف داركم؟', en: 'How many people are in your family?' },
            { hz: '你什么时候回家？', py: 'Nǐ shénme shíhou huí jiā?', answer: 1, ar: 'إمتى غترجع للدار؟', en: 'When are you going home?' },
            { hz: '对不起！', py: 'Duìbuqǐ!', answer: 0, ar: 'سمح ليا!', en: 'Sorry!' },
            { hz: '你会说汉语吗？', py: 'Nǐ huì shuō Hànyǔ ma?', answer: 4, ar: 'واش كتعرف تهضر الشينوية؟', en: 'Can you speak Chinese?' },
          ],
        },
        {
          type: 'fill', title: '第四部分 · الجزء 4 (36–40)',
          intro: 'عمّر الفراغ بالكلمة المناسبة (A–F). كاينة كلمة وحدة زايدة.',
          options: [
            { hz: '名字', py: 'míngzi' }, { hz: '哪儿', py: 'nǎr' }, { hz: '岁', py: 'suì' },
            { hz: '喜欢', py: 'xǐhuan' }, { hz: '本', py: 'běn' }, { hz: '下雨', py: 'xià yǔ' },
          ],
          items: [
            { hz: '我很（ ）吃米饭。', py: 'Wǒ hěn ( ) chī mǐfàn.', answer: 3, ar: 'كنبغي بزاف ناكل الروز.', en: 'I really like eating rice.' },
            { hz: '你叫什么（ ）？', py: 'Nǐ jiào shénme ( )?', answer: 0, ar: 'شنو سميتك؟', en: "What's your name?" },
            { hz: '我儿子今年五（ ）了。', py: 'Wǒ érzi jīnnián wǔ ( ) le.', answer: 2, ar: 'ولدي عندو 5 سنين هاد العام.', en: 'My son is five this year.' },
            { hz: '你住在（ ）？', py: 'Nǐ zhù zài ( )?', answer: 1, ar: 'فين ساكن؟', en: 'Where do you live?' },
            { hz: '我买了三（ ）书。', py: 'Wǒ mǎile sān ( ) shū.', answer: 4, ar: 'شريت 3 كتوبا.', en: 'I bought three books.' },
          ],
        },
      ],
    },
  ],
},
];
