/* Free conversation scenarios (no AI). The bot says `bot`, then waits for an answer that
   contains one of `ok` (characters) or `okPy` (pinyin without tones). `examples` are shown
   when the answer isn't accepted. Add a scenario by copying one of these. */
window.SCENARIOS = [
{
  id: 'meet', icon: '🤝', level: 'اليوم 1–2',
  title: '认识新朋友 · تعرّف على صاحب جديد',
  en: 'Meeting a new friend',
  steps: [
    { bot: '你好！', py: 'Nǐ hǎo!', ar: 'السلام!', en: 'Hello!',
      ok: ['你好', '您好'], okPy: ['nihao', 'ninhao'], examples: ['你好！'] },
    { bot: '你叫什么名字？', py: 'Nǐ jiào shénme míngzi?', ar: 'شنو سميتك؟', en: "What's your name?",
      ok: ['我叫', '叫'], okPy: ['wojiao', 'jiao'], examples: ['我叫萨拉赫丁。'] },
    { bot: '很高兴认识你！我叫小林。', py: 'Hěn gāoxìng rènshi nǐ! Wǒ jiào Xiǎo Lín.', ar: 'فرحان بالتعرف عليك! سميتي شياو لين.', en: "Nice to meet you! I'm Xiao Lin.",
      ok: ['也很高兴', '高兴', '认识'], okPy: ['yehengaoxing', 'gaoxing'], examples: ['我也很高兴认识你。'] },
    { bot: '你是中国人吗？', py: 'Nǐ shì Zhōngguó rén ma?', ar: 'واش نتا شينوي؟', en: 'Are you Chinese?',
      ok: ['不是', '摩洛哥'], okPy: ['bushi', 'moluoge'], examples: ['不是，我是摩洛哥人。'] },
    { bot: '你是学生吗？', py: 'Nǐ shì xuésheng ma?', ar: 'واش نتا طالب؟', en: 'Are you a student?',
      ok: ['是', '不是'], okPy: ['shi', 'bushi'], examples: ['是，我是学生。', '不是，我不是学生。'] },
    { bot: '好的！再见！', py: 'Hǎo de! Zàijiàn!', ar: 'واخا! بسلامة!', en: 'OK! Goodbye!',
      ok: ['再见', '拜拜'], okPy: ['zaijian', 'baibai'], examples: ['再见！'] },
  ],
},
{
  id: 'restaurant', icon: '🍽️', level: 'الأسبوع 3',
  title: '在饭店 · ف الريسطورون',
  en: 'At the restaurant',
  steps: [
    { bot: '你好！请坐。', py: 'Nǐ hǎo! Qǐng zuò.', ar: 'السلام! تفضل گلس.', en: 'Hello! Please sit down.',
      ok: ['谢谢', '你好'], okPy: ['xiexie', 'nihao'], examples: ['谢谢！'] },
    { bot: '你想喝什么？茶还是水？', py: 'Nǐ xiǎng hē shénme? Chá háishi shuǐ?', ar: 'شنو بغيتي تشرب؟ أتاي ولا الما؟', en: 'What would you like to drink? Tea or water?',
      ok: ['茶', '水'], okPy: ['cha', 'shui'], examples: ['我想喝茶。', '水，谢谢。'] },
    { bot: '好的。你想吃什么？', py: 'Hǎo de. Nǐ xiǎng chī shénme?', ar: 'واخا. شنو بغيتي تاكل؟', en: 'OK. What would you like to eat?',
      ok: ['米饭', '菜', '吃'], okPy: ['mifan', 'cai', 'chi'], examples: ['我想吃米饭和菜。'] },
    { bot: '米饭和菜，三十五块。', py: 'Mǐfàn hé cài, sānshíwǔ kuài.', ar: 'الروز والخضرة، 35 يوان.', en: 'Rice and vegetables, 35 yuan.',
      ok: ['好', '谢谢', '三十五'], okPy: ['hao', 'xiexie', 'sanshiwu'], examples: ['好的，谢谢！'] },
    { bot: '不客气！再见！', py: 'Bú kèqi! Zàijiàn!', ar: 'بلا جميل! بسلامة!', en: "You're welcome! Goodbye!",
      ok: ['再见'], okPy: ['zaijian'], examples: ['再见！'] },
  ],
},
{
  id: 'shop', icon: '🛍️', level: 'الأسبوع 3',
  title: '在商店 · ف الحانوت',
  en: 'At the shop',
  steps: [
    { bot: '你好！你想买什么？', py: 'Nǐ hǎo! Nǐ xiǎng mǎi shénme?', ar: 'السلام! شنو بغيتي تشري؟', en: 'Hello! What would you like to buy?',
      ok: ['买', '苹果', '水果', '杯子', '书', '衣服'], okPy: ['mai', 'pingguo', 'shuiguo', 'beizi', 'shu', 'yifu'], examples: ['我想买苹果。'] },
    { bot: '好的。你买几个？', py: 'Hǎo de. Nǐ mǎi jǐ ge?', ar: 'واخا. شحال بغيتي؟', en: 'OK. How many?',
      ok: ['个', '一', '两', '三', '四', '五', '六', '七', '八', '九', '十'], okPy: ['ge', 'liang', 'san', 'wu', 'shi'], examples: ['三个。', '我买五个。'] },
    { bot: '十块钱。', py: 'Shí kuài qián.', ar: '10 يوان.', en: 'Ten yuan.',
      ok: ['好', '谢谢', '太'], okPy: ['hao', 'xiexie', 'tai'], examples: ['好的，谢谢。'] },
    { bot: '谢谢！再见！', py: 'Xièxie! Zàijiàn!', ar: 'شكرا! بسلامة!', en: 'Thank you! Goodbye!',
      ok: ['再见', '不客气'], okPy: ['zaijian', 'bukeqi'], examples: ['不客气！再见！'] },
  ],
},
];
