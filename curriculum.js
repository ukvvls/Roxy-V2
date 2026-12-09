export const EXAM_DATE = new Date('2027-06-15T09:00:00');
export const PLAN_START_DATE = '2026-12-09';
export const DAILY_MAX_MINUTES = 180;
export const LOW_ENERGY_MAX_MINUTES = 75;

export const OFFICIAL_MINISTRY_PORTAL = {
  name: 'المكتبة الإلكترونية للكتب الدراسية — وزارة التربية والتعليم',
  booksUrl: 'http://studentbooks.moe.gov.eg/',
  secBooksUrl: 'https://studentbooks.moe.gov.eg/books/Books-sec/'
};

export const SUBJECTS = [
  {
    id: 'chemistry',
    name: 'الكيمياء',
    teacher: 'مستر خالد صقر',
    primaryBook: 'كتاب الوزارة الرسمي',
    externalBook: 'كتاب الامتحان أو مندليف (نسخة واحدة فقط)',
    whenBook: 'من بداية الانتقال للمنهج والتدريب ومراجعات مارس'
  },
  {
    id: 'physics',
    name: 'الفيزياء',
    teacher: 'مستر محمد عبد المعبود',
    primaryBook: 'كتاب الوزارة الرسمي',
    externalBook: 'كتاب الامتحان (نسخة واحدة فقط)',
    whenBook: 'من بداية الانتقال للمنهج والتدريب ومراجعات مارس'
  },
  {
    id: 'biology',
    name: 'الأحياء',
    teacher: 'مدرس مجاني ثابت (مقارنة: الباز / د. محمد أيمن / الجوهري)',
    primaryBook: 'كتاب الوزارة الرسمي',
    externalBook: 'كتاب الامتحان (نسخة واحدة فقط)',
    whenBook: 'من بداية الانتقال للمنهج والتدريب ومراجعات مارس'
  },
  {
    id: 'arabic',
    name: 'اللغة العربية',
    teacher: 'أ. محمد صلاح',
    primaryBook: 'كتاب الوزارة الرسمي',
    externalBook: 'كتاب الامتحان أو كيان (نسخة واحدة فقط)',
    whenBook: 'من بداية التطبيق على الفروع والأسئلة ومراجعات مارس'
  },
  {
    id: 'english',
    name: 'اللغة الإنجليزية',
    teacher: 'جينو',
    primaryBook: 'كتاب الوزارة الرسمي',
    externalBook: 'كتاب المعاصر (نسخة واحدة فقط)',
    whenBook: 'من بداية التدريب على القواعد والكلمات والترجمة ومراجعات مارس'
  }
];

export const WEEKLY_SCHEDULE = [
  { day: 'السبت', plan: 'كيمياء (75 د) + أحياء (55 د) + عربي (50 د) = 180 د' },
  { day: 'الأحد', plan: 'فيزياء (75 د) + إنجليزي (55 د) + مراجعة متباعدة وأخطاء (50 د) = 180 د' },
  { day: 'الإثنين', plan: 'كيمياء (70 د) + فيزياء (65 د) + أحياء (45 د) = 180 د' },
  { day: 'الثلاثاء', plan: 'عربي (65 د) + إنجليزي (65 د) + مراجعة متباعدة (50 د) = 180 د' },
  { day: 'الأربعاء', plan: 'فيزياء (75 د) + كيمياء (65 د) + أحياء (40 د) = 180 د' },
  { day: 'الخميس', plan: 'عربي (60 د) + إنجليزي (60 د) + اختبار قصير وأخطاء (60 د) = 180 د' },
  { day: 'الجمعة', plan: 'يوم مرن / تعويضي (حتى 120–180 د) أو راحة لو ملتزم تمامًا' }
];

export const INITIAL_LESSONS = [
  // التأسيس من الصفر (9 ديسمبر 2026 - 9 يناير 2027)
  {
    id: 'chem-f-1',
    subject: 'chemistry',
    stage: 'foundation',
    chapter: 'تأسيس من الصفر',
    title: 'تأسيس الكيمياء — الرموز والتكافؤ والصيغ الكيميائية',
    teacher: 'مستر خالد صقر',
    duration: 'محاضرة تأسيسية (قسّمها 45 د/جلسة)',
    url: 'https://www.youtube.com/watch?v=ZxSLUTfXFCM',
    prereq: 'لا يوجد متطلب سابق — نقطة بداية من الصفر بعد الانقطاع.',
    afterWatch: 'فرّق بين الذرة والأيون والجزئ، واكتب رموز وتكافؤات أساسية وحل أمثلة بسيطة.',
    notes: ''
  },
  {
    id: 'chem-f-2',
    subject: 'chemistry',
    stage: 'foundation',
    chapter: 'تأسيس من الصفر',
    title: 'المحاضرة التأسيسية في الكيمياء 2027 — المعادلات والحسابات',
    teacher: 'مستر خالد صقر',
    duration: '4:50:54 (مقسمة على جلسات 45 د)',
    url: 'https://www.youtube.com/watch?v=E7t_cckA8ck',
    prereq: 'متطلب سابق: الرموز والتكافؤات والصيغ الكيميائية.',
    afterWatch: 'تدرب على وزن معادلات بسيطة ثم متدرجة دون تغيير الصيغ.',
    notes: ''
  },
  // منهج الكيمياء 3 ثانوي مرتب حسب الأبواب ودروس كل باب
  {
    id: 'chem-b1-d1',
    subject: 'chemistry',
    stage: 'curriculum',
    chapter: 'الباب الأول: العناصر الانتقالية',
    title: 'الدرس 1: العناصر الانتقالية وموقعها وخواصها العامة',
    teacher: 'مستر خالد صقر (مصدر شرح منهج 2027)',
    duration: 'حسب جدول المنهج',
    url: 'https://www.youtube.com/watch?v=E7t_cckA8ck',
    prereq: 'متطلب سابق: التوزيع الإلكتروني والعدد الذري والتكافؤ.',
    afterWatch: 'افهم خواص السلسلة الانتقالية الأولى (الكتلة الذرية، نصف القطر، المغناطيسية، النشاط الحفزي) وحل أسئلة.',
    notes: ''
  },
  {
    id: 'chem-b1-d2',
    subject: 'chemistry',
    stage: 'curriculum',
    chapter: 'الباب الأول: العناصر الانتقالية',
    title: 'الدرس 2: الحديد وأكاسيده واستخلاصه ومعادلاته',
    teacher: 'مستر خالد صقر',
    duration: 'حسب جدول المنهج',
    url: 'https://www.youtube.com/watch?v=E7t_cckA8ck',
    prereq: 'متطلب سابق: أعداد التأكسد والمعادلة الكيميائية ووزنها.',
    afterWatch: 'اربط خطوات استخلاص الحديد وتحويلات الأكاسيد وحل مسائل ومعادلات متدرجة.',
    notes: ''
  },
  {
    id: 'chem-b2-d1',
    subject: 'chemistry',
    stage: 'curriculum',
    chapter: 'الباب الثاني: التحليل الكيميائي',
    title: 'الدرس 1: التحليل الكيميائي الكيفي (الكشف عن الأنيونات والكاتيونات)',
    teacher: 'مستر خالد صقر',
    duration: 'حسب جدول المنهج',
    url: 'https://www.youtube.com/watch?v=E7t_cckA8ck',
    prereq: 'متطلب سابق: تكافؤات المجموعات الذرية والأملاح والذوبانية.',
    afterWatch: 'رتب الكواشف والتجارب الأساسية وفرّق بين الرواسب والغازات المتصاعدة مع حل تدريبات.',
    notes: ''
  },
  {
    id: 'chem-b2-d2',
    subject: 'chemistry',
    stage: 'curriculum',
    chapter: 'الباب الثاني: التحليل الكيميائي',
    title: 'الدرس 2: التحليل الكيميائي الكمي (الحجمي والكتلي)',
    teacher: 'مستر خالد صقر',
    duration: 'حسب جدول المنهج',
    url: 'https://www.youtube.com/watch?v=E7t_cckA8ck',
    prereq: 'متطلب سابق: الحسابات الكيميائية والمول والتركيز.',
    afterWatch: 'حل مسائل المعايرة والترسيب والتطاير خطوة بخطوة مع تدوين الأخطاء.',
    notes: ''
  },
  {
    id: 'chem-b3-d1',
    subject: 'chemistry',
    stage: 'curriculum',
    chapter: 'الباب الثالث: الاتزان الكيميائي',
    title: 'الدرس 1: مفهوم الاتزان الكيميائي والعوامل المؤثرة عليه (لو شاتيليه)',
    teacher: 'مستر خالد صقر',
    duration: 'حسب جدول المنهج',
    url: 'https://www.youtube.com/watch?v=E7t_cckA8ck',
    prereq: 'متطلب سابق: سرعة التفاعل والمعادلة الكيميائية.',
    afterWatch: 'اختبر أثر التركيز والضغط ودرجة الحرارة على موضع الاتزان وحل أسئلة اختيارية ومقالية.',
    notes: ''
  },
  {
    id: 'chem-b3-d2',
    subject: 'chemistry',
    stage: 'curriculum',
    chapter: 'الباب الثالث: الاتزان الكيميائي',
    title: 'الدرس 2: الاتزان الأيوني وقانون استواالد والأس الهيدروجيني (pH)',
    teacher: 'مستر خالد صقر',
    duration: 'حسب جدول المنهج',
    url: 'https://www.youtube.com/watch?v=E7t_cckA8ck',
    prereq: 'متطلب سابق: الأحماض والقواعد والأسس واللوغاريتمات البسيطة.',
    afterWatch: 'تدرب على مسائل درجة التأين والـ pH وحاصل الإذابة بانتظام.',
    notes: ''
  },
  {
    id: 'chem-b4-d1',
    subject: 'chemistry',
    stage: 'curriculum',
    chapter: 'الباب الرابع: الكيمياء الكهربائية',
    title: 'الدرس 1: الخلايا الجلفانية وجهود الأقطاب والسلسلة الكهروكيميائية',
    teacher: 'مستر خالد صقر',
    duration: 'حسب جدول المنهج',
    url: 'https://www.youtube.com/watch?v=E7t_cckA8ck',
    prereq: 'متطلب سابق: الأكسدة والاختزال وفقد واكتساب الإلكترونات.',
    afterWatch: 'حدد الأنود والكاثود واحسب القوة الدافعة الكهربية (EMF) وحل مسائل متدرجة.',
    notes: ''
  },
  {
    id: 'chem-b4-d2',
    subject: 'chemistry',
    stage: 'curriculum',
    chapter: 'الباب الرابع: الكيمياء الكهربائية',
    title: 'الدرس 2: الخلايا التحليلية وقوانين فاراداي والتطبيقات',
    teacher: 'مستر خالد صقر',
    duration: 'حسب جدول المنهج',
    url: 'https://www.youtube.com/watch?v=E7t_cckA8ck',
    prereq: 'متطلب سابق: كمية الكهرباء (كولوم/فاراداي) والعلاقات التناسبية.',
    afterWatch: 'حل مسائل قوانين فاراداي والترسيب والطلاء الكهربي وراجع الأخطاء.',
    notes: ''
  },
  {
    id: 'chem-b5-d1',
    subject: 'chemistry',
    stage: 'curriculum',
    chapter: 'الباب الخامس: الكيمياء العضوية',
    title: 'الدرس 1: مدخل الكيمياء العضوية والهيدروكربونات (ألكانات، ألكينات، ألكاينات، أروماتية)',
    teacher: 'مستر خالد صقر',
    duration: 'حسب جدول المنهج',
    url: 'https://www.youtube.com/watch?v=E7t_cckA8ck',
    prereq: 'متطلب سابق: الروابط التساهمية والأيزومرية وقواعد التسمية.',
    afterWatch: 'اربط المخططات التحويلية والتفاعلات الأساسية وحل أسئلة متدرجة.',
    notes: ''
  },
  {
    id: 'chem-b5-d2',
    subject: 'chemistry',
    stage: 'curriculum',
    chapter: 'الباب الخامس: الكيمياء العضوية',
    title: 'الدرس 2: مشتقات الهيدروكربونات (كحولات، فينولات، أحماض، إسترات) والبوليمرات',
    teacher: 'مستر خالد صقر',
    duration: 'حسب جدول المنهج',
    url: 'https://www.youtube.com/watch?v=E7t_cckA8ck',
    prereq: 'متطلب سابق: المجموعات الوظيفية وتفاعلات الإضافة والاستبدال والأكسدة.',
    afterWatch: 'لخص المجموعات الوظيفية واختبر نفسك في التحويلات العضوية.',
    notes: ''
  },

  // الفيزياء: تأسيس + فصول المنهج ودروس كل فصل
  {
    id: 'phys-f-1',
    subject: 'physics',
    stage: 'foundation',
    chapter: 'تأسيس من الصفر',
    title: 'تأسيس فيزياء من الصفر — الوحدات والرموز والأسس',
    teacher: 'مستر محمد عبد المعبود',
    duration: 'جلسة مركزة (حتى 45–60 د)',
    url: 'https://www.youtube.com/watch?v=Zi7HOa8cWVM',
    prereq: 'لا يوجد متطلب سابق — افهم معنى الرمز ووحدة القياس قبل التعويض.',
    afterWatch: 'حوّل وحدات وأسس بسيطة وحل تطبيقات تمهيدية خطوة بخطوة.',
    notes: ''
  },
  {
    id: 'phys-f-2',
    subject: 'physics',
    stage: 'foundation',
    chapter: 'تأسيس من الصفر',
    title: 'المحاضرة 0 تمهيد الفيزياء للثانوية العامة والعلاقات البيانية',
    teacher: 'مستر محمد عبد المعبود',
    duration: 'جلسة مركزة',
    url: 'https://www.youtube.com/watch?v=DnNMJyD7EBY',
    prereq: 'متطلب سابق: فهم الوحدات والعمليات الجبرية البسيطة.',
    afterWatch: 'فسّر معنى القانون وسبب تغير المتغيرات واقرأ الميل على الرسم البياني.',
    notes: ''
  },
  {
    id: 'phys-c1-d1',
    subject: 'physics',
    stage: 'curriculum',
    chapter: 'الفصل الأول: التيار الكهربي وقانون أوم وقوانين كيرشوف',
    title: 'الدرس 1: التيار الكهربي وفرق الجهد والمقاومة وقانون أوم',
    teacher: 'مستر محمد عبد المعبود',
    duration: 'حسب جدول المنهج',
    url: 'https://www.youtube.com/watch?v=Zi7HOa8cWVM',
    prereq: 'متطلب سابق: التحويلات والأسس والعلاقات الطردية والعكسية.',
    afterWatch: 'حل مسائل التيار والجهد والمقاومة النوعية والتوصيلية قبل التوسع.',
    notes: ''
  },
  {
    id: 'phys-c1-d2',
    subject: 'physics',
    stage: 'curriculum',
    chapter: 'الفصل الأول: التيار الكهربي وقانون أوم وقوانين كيرشوف',
    title: 'الدرس 2: توصيل المقاومات، قانون أوم للدوائر المغلقة، وقانونا كيرشوف',
    teacher: 'مستر محمد عبد المعبود',
    duration: 'حسب جدول المنهج',
    url: 'https://www.youtube.com/watch?v=DnNMJyD7EBY',
    prereq: 'متطلب سابق: قانون أوم وتبسيط الدوائر والرسوم البيانية.',
    afterWatch: 'تدرب على المقاومة المكافئة وتوزيع التيار ومسائل كيرشوف خطوة بخطوة.',
    notes: ''
  },
  {
    id: 'phys-c2',
    subject: 'physics',
    stage: 'curriculum',
    chapter: 'الفصل الثاني: التأثير المغناطيسي للتيار الكهربي وأجهزة القياس',
    title: 'دروس الفصل الثاني: مجال سلك/ملف دائري/لولبي، القوة والعزم، وأجهزة القياس',
    teacher: 'مستر محمد عبد المعبود',
    duration: 'حسب جدول المنهج',
    url: 'https://www.youtube.com/watch?v=Zi7HOa8cWVM',
    prereq: 'متطلب سابق: قاعدة اليد اليمنى، الاتجاهات، وفهم دوائر التيار.',
    afterWatch: 'افهم اتجاهات المجال والقوة وحل مسائل أجهزة القياس الكهربي.',
    notes: ''
  },
  {
    id: 'phys-c3',
    subject: 'physics',
    stage: 'curriculum',
    chapter: 'الفصل الثالث: الحث الكهرومغناطيسي',
    title: 'دروس الفصل الثالث: فاراداي، لنز، الحث المتبادل والذاتي، الدينامو، والمحول والموتور',
    teacher: 'مستر محمد عبد المعبود',
    duration: 'حسب جدول المنهج',
    url: 'https://www.youtube.com/watch?v=DnNMJyD7EBY',
    prereq: 'متطلب سابق: الفيض المغناطيسي ومعدل التغير وقواعد تحديد الاتجاه.',
    afterWatch: 'حل مسائل الحث والدينامو والمحول الكهربائي وسجّل أخطاء الإشارات والاتجاهات.',
    notes: ''
  },
  {
    id: 'phys-c4',
    subject: 'physics',
    stage: 'curriculum',
    chapter: 'الفصل الرابع: دوائر التيار المتردد',
    title: 'دروس الفصل الرابع: المقاومة والملف والمكثف، الدائرة المهتزة، ودائرة الرنين',
    teacher: 'مستر محمد عبد المعبود',
    duration: 'حسب جدول المنهج',
    url: 'https://www.youtube.com/watch?v=Zi7HOa8cWVM',
    prereq: 'متطلب سابق: متجهات الطور وحساب المعاوقة والمفاعلات.',
    afterWatch: 'تدرب على مسائل المفاعلة الحثية والسعوية والمعاوقة والرنين.',
    notes: ''
  },
  {
    id: 'phys-c5-c8',
    subject: 'physics',
    stage: 'curriculum',
    chapter: 'الفصول (5 إلى 8): الفيزياء الحديثة (ازدواجية الموجة والجسيم، الأطياف، الليزر، الإلكترونيات)',
    title: 'دروس الفيزياء الحديثة: الإشعاع، كومتون، دي برولي، ذرة الهيدروجين، الليزر، وأشباه الموصلات',
    teacher: 'مستر محمد عبد المعبود',
    duration: 'حسب جدول المنهج',
    url: 'https://www.youtube.com/watch?v=DnNMJyD7EBY',
    prereq: 'متطلب سابق: العلاقات الطردية والعكسية والأسس والرسوم البيانية.',
    afterWatch: 'اربط المفاهيم الفيزيائية بالقوانين وحل أسئلة الفيزياء الحديثة بدقة.',
    notes: ''
  },

  // الأحياء: تأسيس + فصول المنهج ودروس كل فصل
  {
    id: 'bio-f-1',
    subject: 'biology',
    stage: 'foundation',
    chapter: 'تأسيس وربط المفاهيم',
    title: 'مدخل الأحياء 2027 وربط التركيب بالوظيفة',
    teacher: 'مدرس مجاني ثابت (الباز / د. محمد أيمن / الجوهري)',
    duration: 'جلسة مركزة',
    url: 'https://www.youtube.com/watch?v=GQ6M-sdrZi0',
    prereq: 'استثمار سرعة الفهم مع عدم تأجيل أو إهمال المادة.',
    afterWatch: 'لخص الآلية في نقاط قصيرة وحل أسئلة تحليلية مباشرة.',
    notes: ''
  },
  {
    id: 'bio-c1-d1',
    subject: 'biology',
    stage: 'curriculum',
    chapter: 'الفصل الأول: الدعامة والحركة في الكائنات الحية',
    title: 'الدرس 1: الدعامة في النبات (فسيولوجية وتركيبية)',
    teacher: 'مدرس مجاني ثابت',
    duration: 'حسب جدول المنهج',
    url: 'https://www.youtube.com/watch?v=GQ6M-sdrZi0',
    prereq: 'متطلب سابق: الخاصية الأسموزية والجدار الخلوي والأنسجة النباتية.',
    afterWatch: 'قارن بين الدعامة المؤقتة والدائمة وحل أسئلة الرسومات البيانية.',
    notes: ''
  },
  {
    id: 'bio-c1-d2',
    subject: 'biology',
    stage: 'curriculum',
    chapter: 'الفصل الأول: الدعامة والحركة في الكائنات الحية',
    title: 'الدرس 2: الدعامة والحركة في الإنسان',
    teacher: 'مدرس مجاني ثابت',
    duration: 'حسب جدول المنهج',
    url: 'https://www.youtube.com/watch?v=GQ6M-sdrZi0',
    prereq: 'متطلب سابق: الهيكل العظمي والمفاصل والانقباض العضلي.',
    afterWatch: 'راجع آلية الانقباض العضلي وحل تدريبات تحليلية.',
    notes: ''
  },
  {
    id: 'bio-c2',
    subject: 'biology',
    stage: 'curriculum',
    chapter: 'الفصل الثاني: التنسيق الهرموني',
    title: 'دروس الفصل الثاني: الهرمونات النباتية والغدد الصماء في الإنسان',
    teacher: 'مدرس مجاني ثابت',
    duration: 'حسب جدول المنهج',
    url: 'https://www.youtube.com/watch?v=GQ6M-sdrZi0',
    prereq: 'متطلب سابق: الربط بين الغدة والهرمون والوظيفة وأثر الخلل.',
    afterWatch: 'لخص الغدد وهرموناتها في جدول للمقارنة وحل أسئلة الربط.',
    notes: ''
  },
  {
    id: 'bio-c3',
    subject: 'biology',
    stage: 'curriculum',
    chapter: 'الفصل الثالث: التكاثر في الكائنات الحية',
    title: 'دروس الفصل الثالث: التكاثر اللاجنسي والجنسي، التكاثر في النباتات الزهرية، والتكاثر في الإنسان',
    teacher: 'مدرس مجاني ثابت',
    duration: 'حسب جدول المنهج',
    url: 'https://www.youtube.com/watch?v=GQ6M-sdrZi0',
    prereq: 'متطلب سابق: الانقسام الميتوزي والميوزي ودورة الحياة.',
    afterWatch: 'تدرب على تتبع المراحل والدورات وحل أسئلة الاستنتاج.',
    notes: ''
  },
  {
    id: 'bio-c4',
    subject: 'biology',
    stage: 'curriculum',
    chapter: 'الفصل الرابع: المناعة في الكائنات الحية',
    title: 'دروس الفصل الرابع: المناعة في النبات والمناعة في الإنسان',
    teacher: 'مدرس مجاني ثابت',
    duration: 'حسب جدول المنهج',
    url: 'https://www.youtube.com/watch?v=GQ6M-sdrZi0',
    prereq: 'متطلب سابق: خطوط الدفاع والمناعة الخلطية والخلوية.',
    afterWatch: 'فرّق بين الخلايا المناعية وآليات الاستجابة وحل أسئلة الاختيار.',
    notes: ''
  },
  {
    id: 'bio-c5',
    subject: 'biology',
    stage: 'curriculum',
    chapter: 'الفصل الخامس: البيولوجيا الجزيئية (DNA و RNA وتخليق البروتين)',
    title: 'دروس الفصل الخامس: DNA والمعلومات الوراثية، RNA، وتخليق البروتين',
    teacher: 'مدرس مجاني ثابت',
    duration: 'حسب جدول المنهج',
    url: 'https://www.youtube.com/watch?v=GQ6M-sdrZi0',
    prereq: 'متطلب سابق: تركيب النيوكليوتيدة والنسخ والترجمة.',
    afterWatch: 'حل مسائل وتدريبات الشفرات والنسخ والترجمة بدقة.',
    notes: ''
  },

  // اللغة العربية: تأسيس + فروع المنهج ودروسها
  {
    id: 'arb-f-1',
    subject: 'arabic',
    stage: 'foundation',
    chapter: 'تأسيس النحو والفروع',
    title: 'المحاضرة التأسيسية في النحو 2027',
    teacher: 'أ. محمد صلاح',
    duration: 'جلسة مركزة',
    url: 'https://www.youtube.com/watch?v=1l6-MzGJ5DA',
    prereq: 'معرفة نوع الجملة وركنيها وعلامات الإعراب الأساسية.',
    afterWatch: 'طبّق القاعدة على جمل وأمثلة تدريبية.',
    notes: ''
  },
  {
    id: 'arb-c-nahw',
    subject: 'arabic',
    stage: 'curriculum',
    chapter: 'فرع النحو (وحدات المنهج)',
    title: 'دروس وحدات النحو: الهمزات، النطق والإملاء، الإعراب والبناء، المشتقات، المصادر، والأعداد والأساليب',
    teacher: 'أ. محمد صلاح',
    duration: 'حسب جدول المنهج',
    url: 'https://www.youtube.com/watch?v=1l6-MzGJ5DA',
    prereq: 'متطلب سابق: الأساسيات النحوية وعلامات الإعراب.',
    afterWatch: 'حل تدريبات نحوية مستمرة وسجّل أخطاء الإعراب والاختيارات.',
    notes: ''
  },
  {
    id: 'arb-c-balagha-adab',
    subject: 'arabic',
    stage: 'curriculum',
    chapter: 'فرعا البلاغة والأدب والنصوص والقراءة',
    title: 'دروس البلاغة والأدب والنصوص المتحررة والقراءة المتحررة',
    teacher: 'أ. محمد صلاح',
    duration: 'حسب جدول المنهج',
    url: 'https://www.youtube.com/watch?v=1l6-MzGJ5DA',
    prereq: 'متطلب سابق: الفهم الدقيق للسياق والصور البيانية والمحسنات.',
    afterWatch: 'تدرب على نصوص وقراءة وأدب وبلاغة بنظام الأسئلة.',
    notes: ''
  },

  // اللغة الإنجليزية: تأسيس + محاور المنهج
  {
    id: 'eng-f-1',
    subject: 'english',
    stage: 'foundation',
    chapter: 'تأسيس القواعد والمفردات والترجمة',
    title: 'الكورس التأسيسي في اللغة الإنجليزية للثانوية العامة 2027',
    teacher: 'جينو',
    duration: '1:59:05 (قسّمها على جلسات قصيرة)',
    url: 'https://www.youtube.com/watch?v=fEPCQoXEsiI',
    prereq: 'أساسيات تكوين الجملة والأزمنة والمفردات.',
    afterWatch: 'احفظ الكلمات في جمل وتدرب على القواعد والترجمة وحل الأسئلة.',
    notes: ''
  },
  {
    id: 'eng-c-units',
    subject: 'english',
    stage: 'curriculum',
    chapter: 'وحدات المنهج: القواعد، الكلمات، الفهم، والترجمة',
    title: 'دروس وحدات المنهج: الأزمنة والروابط والقواعد، المفردات والتعبيرات، القطعة، والترجمة',
    teacher: 'جينو',
    duration: 'حسب جدول المنهج',
    url: 'https://www.youtube.com/watch?v=fEPCQoXEsiI',
    prereq: 'متطلب سابق: الكورس التأسيسي وبناء الجملة.',
    afterWatch: 'حل أسئلة قواعد ومفردات وترجمة بانتظام وسجّل الكلمات والأخطاء.',
    notes: ''
  }
];
