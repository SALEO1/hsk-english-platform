# 小林 · الشينوية + English ف 90 يوم

Platform ديال التعلم بالدارجة (مع الترجمة بالإنگليزية):

- **🇨🇳 الشينوية**: HSK1 → HSK3 ف 90 يوم (الكتابة بالستيلو، النطق والـ tones، السمع، الجواب، امتحانات تجريبية HSK).
- **🇬🇧 English**: B1 → B2 ف 90 يوم (الهضرة، السمع، dictation، الكتابة).
- **🇲🇦 Darija（达里贾语）**: 给中国朋友的摩洛哥阿拉伯语课程，界面是中文（字母书写、听力、对话）。
- **📚 المراجعة** (spaced repetition) باش ما تنساش.
- **💬 المحادثة**: سيناريوهات + 小林 (AI مجاني ف claude.ai).

## كيفاش تحلها
دوبل كليك على `start.bat` (خاص Python). كتتحل ف http://localhost:8090
ومن بعد تقدر تنصبها كـ app من Edge / Chrome (⊕ Install).

## الملفات
- `app/`: الـ platform (HTML / CSS / JS بلا build).
  - `app/js/data.js`: الدروس ديال الشينوية · `app/js/data-en.js`: الدروس ديال الإنگليزية
  - `app/js/exams.js`, `app/js/scenarios.js`, `app/js/mascot.js`
- `chat-partner/`: الصفحة ديال 小林 (claude.ai artifact).
- `00-برنامج-90-يوم.md`: البرنامج ديال 90 يوم.
