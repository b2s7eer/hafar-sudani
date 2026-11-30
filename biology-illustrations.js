window.lessonIllustrations = window.lessonIllustrations || {};

(() => {
  const illustrations = window.lessonIllustrations["الأحياء"] = {};
  const escapeHtml = (value) => value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&apos;"
  })[character]);
  const svg = (title, body) =>
    `<svg class="lesson-diagram-svg" viewBox="0 0 720 240" role="img" aria-label="${escapeHtml(title)}">${body}</svg>`;
  const add = (title, caption, body) => {
    illustrations[title] = { caption, svg: svg(title, body) };
  };
  const box = (x, y, label, detail = "", width = 150) =>
    `<rect class="diagram-box" x="${x}" y="${y}" width="${width}" height="64" rx="12"/>
      <text class="diagram-label" x="${x + width / 2}" y="${y + 27}">${label}</text>
      ${detail ? `<text class="diagram-small" x="${x + width / 2}" y="${y + 49}">${detail}</text>` : ""}`;
  const flow = (labels, details, y = 88) => {
    const xs = [20, 190, 360, 530];
    return labels.map((label, index) => box(xs[index], y, label, details[index]))
      .join("") + labels.slice(0, -1).map((_, index) =>
        `<path class="diagram-arrow" d="M${xs[index] + 150} ${y + 32}h20"/>`
      ).join("");
  };

  add("مقدمة في التكاثر وخصائصه",
    "مقارنة مبسطة تبين أثر التكاثر الجنسي واللاجنسي في مصدر المادة الوراثية والتنوع.",
    `<rect class="diagram-box" x="390" y="45" width="280" height="150" rx="14"/>
      <rect class="diagram-box" x="50" y="45" width="280" height="150" rx="14"/>
      <text class="diagram-label" x="530" y="78">تكاثر لاجنسي</text>
      <text class="diagram-small" x="530" y="112">فرد واحد</text>
      <text class="diagram-small" x="530" y="142">نسل متشابه وراثيًا غالبًا</text>
      <text class="diagram-small" x="530" y="172">سرعة وإنتاج كثير</text>
      <text class="diagram-label" x="190" y="78">تكاثر جنسي</text>
      <text class="diagram-small" x="190" y="112">أمشاج من مصدرين</text>
      <text class="diagram-small" x="190" y="142">إخصاب واختلاط وراثي</text>
      <text class="diagram-small" x="190" y="172">تنوع وراثي أكبر</text>`);

  add("خصائص التكاثر غير الجنسي",
    "طرق رئيسة للتكاثر اللاجنسي: الانشطار والثِمة والتبرعم والأبواغ والتجدد والإكثار الخضري.",
    flow(
      ["انشطار", "تبرعم", "أبواغ", "تجدد وإكثار"],
      ["خلية إلى خليتين", "برعم ينمو أو ينفصل", "وحدات انتشار", "شظية أو عضو نباتي"]
    ));

  add("طرق التكاثر غير الجنسي",
    "خطوات عامة توضح منشأ النسل في الانشطار والتبرعم والإكثار الخضري.",
    `<rect class="diagram-box" x="530" y="65" width="150" height="110" rx="14"/>
      <rect class="diagram-box" x="285" y="65" width="150" height="110" rx="14"/>
      <rect class="diagram-box" x="40" y="65" width="150" height="110" rx="14"/>
      <text class="diagram-label" x="605" y="98">الإكثار الخضري</text><text class="diagram-small" x="605" y="128">ساق أو درنة أو بصلة</text><text class="diagram-small" x="605" y="153">نبتة جديدة</text>
      <text class="diagram-label" x="360" y="98">التبرعم</text><text class="diagram-small" x="360" y="128">نمو نتوء على الأصل</text><text class="diagram-small" x="360" y="153">ينفصل أو يبقى</text>
      <text class="diagram-label" x="115" y="98">الانشطار</text><text class="diagram-small" x="115" y="128">تضاعف المادة الوراثية</text><text class="diagram-small" x="115" y="153">انقسام إلى فردين</text>
      <path class="diagram-arrow" d="M520 120h-65m-7-7 8 7-8 7"/>`);

  add("خصائص التكاثر الجنسي",
    "توازن الانقسام الاختزالي والإخصاب يحافظ على عدد صبغيات النوع ويضيف تنوعًا وراثيًا.",
    flow(
      ["أبوان ثنائيان", "أمشاج أحادية", "إخصاب", "زيجوت ثنائي"],
      ["مجموعتا صبغيات", "نصف العدد", "اتحاد نواتي الأمشاج", "عدد الصبغيات المعتاد"]
    ));

  add("دورة الحياة",
    "دورة تعليمية تجمع تكوين الأمشاج والإخصاب والنمو ثم النضج.",
    `<circle class="diagram-ring" cx="360" cy="120" r="92"/>
      <text class="diagram-label" x="360" y="52">دورة الحياة</text>
      <text class="diagram-label" x="360" y="93">بالغ ناضج</text>
      <text class="diagram-small" x="510" y="126">أمشاج</text>
      <text class="diagram-small" x="360" y="205">نمو وتمايز</text>
      <text class="diagram-small" x="210" y="126">إخصاب وزيجوت</text>
      <path class="diagram-arrow" d="M420 74q55 46 38 82M458 156q-25 48-80 52M378 208q-74-1-105-48M273 160q-18-38 20-83"/>`);

  add("التكاثر الجنسي في الهيدرا",
    "التبرعم نوع لاجنسي، بينما يتكون الطور الجنسي من أمشاج ويحصل عليه الإخصاب.",
    `<rect class="diagram-box" x="470" y="52" width="210" height="140" rx="14"/>
      <rect class="diagram-box" x="40" y="52" width="210" height="140" rx="14"/>
      <text class="diagram-label" x="575" y="86">تكاثر جنسي</text>
      <text class="diagram-small" x="575" y="120">أمشاج ذكرية أو أنثوية</text>
      <text class="diagram-small" x="575" y="150">إخصاب ونمو زيجوت</text>
      <text class="diagram-label" x="145" y="86">تبرعم</text>
      <text class="diagram-small" x="145" y="120">نتوء ينمو على الجسم</text>
      <text class="diagram-small" x="145" y="150">قد ينفصل فردًا جديدًا</text>
      <path class="diagram-line" d="M250 122h220"/>`);

  add("التكاثر الجنسي في الحشرات",
    "مقارنة التحول الكامل والناقص مع استمرار مراحل وضع البيض والنمو والتكاثر.",
    `<rect class="diagram-box" x="390" y="35" width="260" height="150" rx="14"/>
      <rect class="diagram-box" x="70" y="35" width="260" height="150" rx="14"/>
      <text class="diagram-label" x="520" y="70">تحول ناقص</text>
      <text class="diagram-small" x="520" y="105">بيضة ← حورية ← بالغ</text>
      <text class="diagram-small" x="520" y="140">تشبه الحورية البالغ تدريجيًا</text>
      <text class="diagram-label" x="200" y="70">تحول كامل</text>
      <text class="diagram-small" x="200" y="105">بيضة ← يرقة ← عذراء ← بالغ</text>
      <text class="diagram-small" x="200" y="140">تختلف اليرقة والعذراء</text>
      <path class="diagram-line" d="M330 110h60"/>`);

  add("التكاثر الجنسي في الضفادع",
    "الإخصاب الخارجي في الماء يليه البيض والشرغوف ثم التحول إلى ضفدع بالغ.",
    flow(
      ["بيض ملقح", "شرغوف", "نمو الأطراف", "ضفدع بالغ"],
      ["إخصاب خارجي", "خياشيم وحياة مائية", "فقدان الذيل تدريجيًا", "رئتان وتكاثر"]
    ));

  add("التكاثر الجنسي في النباتات الزهرية",
    "مسار اللقاح من المتك إلى الميسم، فأنبوب اللقاح والبويضة، ثم البذرة والثمرة.",
    flow(
      ["متك", "ميسم", "بويضة", "بذرة وثمرة"],
      ["حبيبات لقاح", "التلقيح", "الإخصاب", "جنين ومبيض نامٍ"]
    ));

  add("الجهاز التناسلي الذكري",
    "مسار الحيوانات المنوية والإفرازات المساعدة التي تشكل السائل المنوي.",
    flow(
      ["خصيتان", "بربخ", "وعاء ناقل", "إحليل"],
      ["تكوين الحيوانات", "النضج والتخزين", "نقل النصف المنوي", "خروج المني"]
    ));

  add("الجهاز التناسلي الأنثوي",
    "مسار البويضة من المبيض عبر قناتي فالوب إلى الرحم، ومكان الإخصاب المعتاد.",
    `<rect class="diagram-box" x="510" y="65" width="170" height="110" rx="14"/>
      <rect class="diagram-box" x="275" y="65" width="170" height="110" rx="14"/>
      <rect class="diagram-box" x="40" y="65" width="170" height="110" rx="14"/>
      <text class="diagram-label" x="595" y="98">الرحم</text><text class="diagram-small" x="595" y="128">بطانة تنمو وتنغرس الزيجوت</text>
      <text class="diagram-label" x="360" y="98">قناة فالوب</text><text class="diagram-small" x="360" y="128">إخصاب محتمل ونقل الزيجوت</text>
      <text class="diagram-label" x="125" y="98">المبيضان</text><text class="diagram-small" x="125" y="128">إباضة ونضج البويضة</text>
      <path class="diagram-arrow" d="M210 120h60m5-7-7 7 7 7M445 120h60m5-7-7 7 7 7"/>`);

  add("الإنسان والدورة التناسلية",
    "أحداث زمنيّة توضح الإباضة والإخصاب والانغراس ونمو الجنين والولادة.",
    flow(
      ["إباضة", "إخصاب في فالوب", "انغراس بالرحم", "حمل وولادة"],
      ["تحرر بويضة", "اتحاد نواتي الأمشاج", "انقسامات الزيجوت", "نمو المشيمة والجنين"]
    ));

  add("مقدمة في الوراثة وتجارب مندل",
    "اختيار صفة واضحة وتسجيل أعداد الأجيال يتيح تفسير انتقال الأليلات.",
    flow(
      ["صفة قابلة للرصد", "آباء نقية", "جيل أول", "جيل ثانٍ"],
      ["سائد ومتَنح", "تركيبات نقية", "هجين واحد غالبًا", "ظهور النسب"]
    ));

  add("قانون مندل الأول: قانون الانعزال",
    "عند التزاوج Aa × Aa تنفصل الأليلات في الأمشاج ثم تجمع احتمالاتها في مربع بانيت.",
    `<text class="diagram-label" x="360" y="28">مربع احتمال Aa × Aa</text>
      <rect class="diagram-box" x="300" y="45" width="140" height="70" rx="8"/><text class="diagram-label" x="370" y="88">AA</text>
      <rect class="diagram-box" x="440" y="45" width="140" height="70" rx="8"/><text class="diagram-label" x="510" y="88">Aa</text>
      <rect class="diagram-box" x="300" y="115" width="140" height="70" rx="8"/><text class="diagram-label" x="370" y="158">Aa</text>
      <rect class="diagram-box" x="440" y="115" width="140" height="70" rx="8"/><text class="diagram-label" x="510" y="158">aa</text>
      <text class="diagram-small" x="165" y="77">أمشاج الأم: A وa</text>
      <text class="diagram-small" x="165" y="147">أمشاج الأب: A وa</text>
      <text class="diagram-small" x="370" y="215">النتيجة الجينية 1:2:1 والظاهرة 3:1 عند السيادة التامة</text>`);

  add("قانون مندل الثاني: قانون التوزيع الحر",
    "فرد AaBb ينتج أربعة أمشاج متساوية احتماليًا إذا كان الجينان مستقلين.",
    flow(
      ["AaBb", "AB وAb", "aB وab", "تركيبات النسل"],
      ["فرد ثنائي الاختلاف", "أمشاج بنسبة متساوية", "أمشاج بنسبة متساوية", "9:3:3:1 ظاهريًا"]
    ));

  add("التلقيح الاختباري",
    "تزاوج فرد سائد الظاهر مع متنحٍ يكشف وجود أليل متنحٍ في تركيبة الفرد.",
    `<rect class="diagram-box" x="480" y="55" width="180" height="130" rx="14"/>
      <rect class="diagram-box" x="260" y="55" width="180" height="130" rx="14"/>
      <rect class="diagram-box" x="40" y="55" width="180" height="130" rx="14"/>
      <text class="diagram-label" x="570" y="88">إذا ظهر aa</text><text class="diagram-small" x="570" y="125">الفرد المختبر Aa</text>
      <text class="diagram-label" x="350" y="88">أب سائد: AA أو Aa</text><text class="diagram-small" x="350" y="125">يُزاوج مع aa</text>
      <text class="diagram-label" x="130" y="88">أما كل النسل سائدًا</text><text class="diagram-small" x="130" y="125">يدعم AA، لا إثباتًا بعينة صغيرة</text>
      <path class="diagram-arrow" d="M250 120h-28m-7-7 8 7-8 7M440 120h38m-7-7 8 7-8 7"/>`);

  add("الصبغيات ونظرية الصبغيات",
    "تتوزع الصبغيات والأليلات خلال الانقسام الاختزالي، وتفسر نظرية الصبغيات انتقال الصفات.",
    `<rect class="diagram-box" x="500" y="55" width="180" height="130" rx="14"/>
      <rect class="diagram-box" x="270" y="55" width="180" height="130" rx="14"/>
      <rect class="diagram-box" x="40" y="55" width="180" height="130" rx="14"/>
      <text class="diagram-label" x="590" y="88">أمشاج</text><text class="diagram-small" x="590" y="125">أليل واحد لكل زوج</text>
      <text class="diagram-label" x="360" y="88">انقسام اختزالي</text><text class="diagram-small" x="360" y="125">انفصال متماثلات</text>
      <text class="diagram-label" x="130" y="88">أزواج صبغية</text><text class="diagram-small" x="130" y="125">كل صبغي يحمل جينات</text>
      <path class="diagram-arrow" d="M220 120h48m-7-7 8 7-8 7M450 120h48m-7-7 8 7-8 7"/>`);

  add("الأليلات المتعددة",
    "فصائل دم ABO تنتج من الأليلات IA وIB وi، ويظهر IA وIB مجتمعين في الطراز AB.",
    flow(
      ["IAIA أو IAi", "IBIB أو IBi", "IAIB", "ii"],
      ["فصيلة A", "فصيلة B", "فصيلة AB", "فصيلة O"]
    ));

  add("الجينات المتعددة وتحديد الجنس",
    "الوراثة متعددة الجينات تنتج تدرجًا ظاهريًا، بينما X وY نموذجان شائعان لتحديد جنس الإنسان.",
    `<rect class="diagram-box" x="390" y="45" width="260" height="150" rx="14"/>
      <rect class="diagram-box" x="70" y="45" width="260" height="150" rx="14"/>
      <text class="diagram-label" x="520" y="78">تحديد الجنس</text>
      <text class="diagram-small" x="520" y="112">أنثى: XX غالبًا</text>
      <text class="diagram-small" x="520" y="142">ذكر: XY غالبًا</text>
      <text class="diagram-label" x="200" y="78">جينات متعددة</text>
      <text class="diagram-small" x="200" y="112">عدة مواضع وراثية</text>
      <text class="diagram-small" x="200" y="142">تأثير البيئة يوسع التدرج</text>`);

  add("الوراثة المرتبطة بالجنس والصفات الجنسية",
    "في الأليل المتنحي على X تظهر الصفة في الذكر إذا حمل Xᵃ، وتحتاج الأنثى XᵃXᵃ.",
    `<rect class="diagram-box" x="390" y="55" width="260" height="130" rx="14"/>
      <rect class="diagram-box" x="70" y="55" width="260" height="130" rx="14"/>
      <text class="diagram-label" x="520" y="88">ذكر</text><text class="diagram-small" x="520" y="122">XᵃY: يظهر الأليل المتنحي غالبًا</text>
      <text class="diagram-label" x="200" y="88">أنثى</text><text class="diagram-small" x="200" y="122">XAXA أو XAXᵃ أو XᵃXᵃ</text>
      <path class="diagram-line" d="M330 120h60"/>`);

  add("الارتباط والعبور والطفرات",
    "الجينات القريبة ترتبط في الانتقال، والعبور يعيد ترتيب المادة، والطفرات تغير DNA.",
    flow(
      ["جينان قريبان", "عبور كروماتيدين", "تراكيب أمشاجية", "طفرة جينية"],
      ["ارتباط بالصبغي", "تبادل قطع", "مزيج من الأليلات", "تغير في الصبغي أو DNA"]
    ));

  add("الدورات البيوجيوكيميائية",
    "المادة تنتقل في دورة بين الخزانات والكائنات، بينما تتدفق الطاقة وتفقد حرارة.",
    flow(
      ["خزان بيئي", "كائن حي", "تحلل أو تنفس", "عودة للبيئة"],
      ["هواء أو ماء أو تربة", "امتصاص أو تغذية", "تحرير المادة", "خزان آخر"]
    ));

  add("دورة الكربون",
    "البناء الضوئي يثبت الكربون، والتنفس والتحلل والاحتراق تعيده إلى الجو.",
    `<rect class="diagram-box" x="500" y="45" width="180" height="70" rx="12"/>
      <rect class="diagram-box" x="275" y="45" width="180" height="70" rx="12"/>
      <rect class="diagram-box" x="40" y="45" width="180" height="70" rx="12"/>
      <text class="diagram-label" x="590" y="82">كائنات حية</text>
      <text class="diagram-label" x="365" y="82">تنفس وتحلل</text>
      <text class="diagram-label" x="130" y="82">CO₂ في الجو</text>
      <path class="diagram-arrow" d="M220 80h48m-7-7 8 7-8 7"/>
      <path class="diagram-arrow" d="M455 80h38m-7-7 8 7-8 7"/>
      <rect class="diagram-box" x="275" y="150" width="180" height="58" rx="12"/>
      <text class="diagram-label" x="365" y="184">بناء ضوئي</text>
      <path class="diagram-arrow" d="M590 115v52H455"/>`);

  add("دورة الماء",
    "مسار الماء بين البحر والجو والأرض والنبات والجوف قبل عودته إلى دورة جديدة.",
    flow(
      ["تبخر ونتح", "تكثف", "هطول", "جريان ورشح"],
      ["ماء إلى بخار", "تشكل سحب", "مطر أو ثلج", "أنهار وتربة وجوف"]
    ));

  add("توازن النظام البيئي الطبيعي وعوامل الاختلال",
    "شبكة طاقة ومواد تربط المنتِجات والمستهلكات والمحلات مع تأثيرات يمكن أن تخل بالتوازن.",
    flow(
      ["منتجات", "مستهلكات", "محلات", "مواد عائدة"],
      ["نباتات تثبت طاقة", "حيوانات تتغذى", "تحلل وتدوير", "تربة وماء وهواء"]
    ));

  add("الموارد الطبيعية الدائمة",
    "المصادر الدائمة لا تنفد عادةً، لكن استغلالها يتوقف على التقنية والموقع والاستدامة.",
    flow(
      ["مصدر دائم", "أداة استغلال", "خدمة", "صيانة وتخزين"],
      ["شمس أو رياح", "ألواح أو توربينات", "كهرباء أو ضخ", "بطاريات أو شبكات"]
    ));

  add("طاقة الشمس واستخدامها في السودان",
    "اللوح الكهروضوئي ينتج كهرباء، والسخان الشمسي يستخدم حرارة الشمس لتسخين الماء.",
    `<rect class="diagram-box" x="390" y="55" width="260" height="130" rx="14"/>
      <rect class="diagram-box" x="70" y="55" width="260" height="130" rx="14"/>
      <text class="diagram-label" x="520" y="88">لوح كهروضوئي</text>
      <text class="diagram-small" x="520" y="122">ضوء ← كهرباء</text>
      <text class="diagram-label" x="200" y="88">سخان شمسي</text>
      <text class="diagram-small" x="200" y="122">حرارة ← ماء مسخن</text>
      <path class="diagram-arrow" d="M330 120h58m-7-7 8 7-8 7"/>`);

  add("طاقة الرياح واستخدامها في السودان",
    "الرياح تدير الشفرات والتوربين والمولد؛ يتطلب تقييم الموقع قياسًا للسرعة والصيانة.",
    flow(
      ["رياح", "شفرات", "مولد", "كهرباء مفيدة"],
      ["طاقة حركية", "دوران محور", "تحويل ميكانيكي", "شبكة أو ضخ"]
    ));

  add("طاقة الماء وتوليد الكهرباء",
    "يتدفق الماء عبر التوربين ليدير مولدًا، مع مراعاة أثر السدود والبيئة.",
    flow(
      ["خزان وماء مرتفع", "تدفق", "توربين ومولد", "كهرباء"],
      ["طاقة وضع", "طاقة حركية", "تحويل طاقة", "توزيع الشبكة"]
    ));

  add("الموارد الطبيعية المتجددة",
    "تجدد المورد لا يعني عدم استنزافه؛ يجب أن يكون الحصاد أقل من معدل التجدد.",
    flow(
      ["نمو طبيعي", "استخدام منظم", "حصاد بالحجم الآمن", "راحة وتعافي"],
      ["غطاء أو أعداد", "مواسم وحظر", "لا يتجاوز التجدد", "حماية بيولوجية"]
    ));

  add("الموارد النباتية الطبيعية",
    "يمكن للنباتات أن توفر الغذاء والخشب والأدوية وتحمي التربة وتدعم الموائل.",
    flow(
      ["نباتات", "غذاء وألياف", "حماية تربة", "مناخ وتنوع"],
      ["غابات ومراعي", "استخدام اقتصادي", "جذور ومظلة", "كربون وموائل"]
    ));

  add("الموارد الحيوانية وتربية الحيوانات في السودان",
    "تتوقف استدامة الثروة الحيوانية على المراعي والماء والصحة وتنظيم الرعي.",
    flow(
      ["مراعي وماء", "صحة الحيوان", "طعام ودخل", "رعي منظم"],
      ["مصدر تغذية", "وقاية بيطرية", "منتجات وخدمات", "حماية الغطاء"]
    ));

  add("التربة كمورد متجدد",
    "تتشكل التربة ببطء وتحتاج إلى حماية الطبقة السطحية من الانجراف والملوحة.",
    flow(
      ["صخور ومادة عضوية", "تكوّن تربة", "نباتات وماء", "حماية واستعادة"],
      ["تعري وتفتت", "طبقات ببطء", "خصوبة ونشاط حيوي", "مصاطب وغطاء"]
    ));

  add("الموارد الطبيعية غير المتجددة",
    "البترول والغاز والمعادن تخزن طاقة أو مواد تحتاج أزمنة جيولوجية، لذا يجب ترشيد استخدامها.",
    flow(
      ["مخزون جيولوجي", "تنقيب واستخراج", "صناعة ووقود", "إعادة تدوير وتأهيل"],
      ["تشكل بطيء", "عمليات بشرية", "خدمات متنوعة", "تقليل النفايات"]
    ));
})();
