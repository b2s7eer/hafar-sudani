(() => {
  const illustrations = window.lessonIllustrations["الجغرافيا"];
  const escapeHtml = (value) => value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&apos;"
  })[character]);
  const svg = (title, body) =>
    `<svg class="lesson-diagram-svg" viewBox="0 0 720 240" role="img" aria-label="${escapeHtml(title)}">${body}</svg>`;
  const box = (x, y, label, detail = "", width = 150) =>
    `<rect class="diagram-box" x="${x}" y="${y}" width="${width}" height="64" rx="12"/>
      <text class="diagram-label" x="${x + width / 2}" y="${y + 27}">${label}</text>
      ${detail ? `<text class="diagram-small" x="${x + width / 2}" y="${y + 49}">${detail}</text>` : ""}`;
  const arrow = (x1, x2, y) =>
    `<path class="diagram-arrow" d="M${x1} ${y}H${x2}m-5-6 7 6-7 6"/>`;
  const add = (title, caption, body) => {
    illustrations[title] = { caption, svg: svg(title, body) };
  };
  const flow = (labels, details, y = 82) => {
    const positions = [545, 370, 195, 20];
    return labels.map((label, index) => box(positions[index], y, label, details[index]))
      .join("") + positions.slice(0, labels.length - 1)
      .map((x, index) => arrow(x - 5, positions[index + 1] + 155, y + 32))
      .join("");
  };

  add("مدخل إلى قراءة وتفسير الصور الجوية والفضائية",
    "مخطط أصلي لخطوات جمع القرائن قبل تفسير الظواهر في الصورة.",
    flow(
      ["الاتجاه والمقياس", "اللون والشكل", "النمط والظل", "قرائن ثم تفسير"],
      ["ابدأ بتحديدهما", "لاحظ الصفات", "قارن الظواهر", "تحقق من النتيجة"]
    ));

  add("الصور الجوية",
    "مقارنة تعليمية بين التصوير الرأسي والمائل، لا تمثل صورة فوتوغرافية من الكتاب.",
    `<rect class="diagram-box" x="385" y="35" width="285" height="155" rx="14"/>
      <rect class="diagram-box" x="50" y="35" width="285" height="155" rx="14"/>
      <text class="diagram-label" x="527" y="68">صورة رأسية</text>
      <text class="diagram-small" x="527" y="95">من أعلى: ملائمة للقياس</text>
      <path class="diagram-line" d="M430 145h190M460 122v46M520 122v46M580 122v46"/>
      <text class="diagram-label" x="192" y="68">صورة مائلة</text>
      <text class="diagram-small" x="192" y="95">زاوية جانبية: تظهر الواجهات</text>
      <path class="diagram-line" d="M95 158h195M120 144l35-33 35 33 35-33 35 33"/>`);

  add("الصور الفضائية",
    "يوضح المخطط مدار القمر الصناعي والتقاط نطاق من سطح الأرض.",
    `<path class="diagram-curve" d="M80 80Q360 -10 640 80"/>
      <rect class="diagram-box" x="505" y="28" width="100" height="44" rx="8"/>
      <text class="diagram-small" x="555" y="55">مستشعر</text>
      <path class="diagram-line" d="M555 72v40m-12-10 12 10 12-10"/>
      <path class="diagram-line" d="M70 175h580"/>
      <path class="diagram-line" d="M235 175l45-47 45 47M390 175l45-47 45 47"/>
      <text class="diagram-small" x="360" y="207">مسار الرصد يتكرر بحسب المدار</text>
      <text class="diagram-small" x="555" y="132">نطاق تصوير</text>`);

  add("أنواع النشاط الاقتصادي",
    "ترابط مبسط بين استخراج الموارد وتحويلها وتقديم الخدمات.",
    flow(
      ["نشاط أولي", "نشاط ثانوي", "خدمات", "مستهلك"],
      ["زراعة أو تعدين", "تصنيع وتحويل", "نقل وتجارة", "سلعة أو منفعة"]
    ));

  add("الأنماط الزراعية",
    "مقارنة أصلية بين الزراعة المعيشية والزراعة التجارية من حيث الغرض والمدخلات.",
    `<rect class="diagram-box" x="385" y="45" width="285" height="140" rx="14"/>
      <rect class="diagram-box" x="50" y="45" width="285" height="140" rx="14"/>
      <text class="diagram-label" x="527" y="80">زراعة معيشية</text>
      <text class="diagram-small" x="527" y="112">إنتاج الأسرة أولًا</text>
      <text class="diagram-small" x="527" y="143">فائض محدود للسوق</text>
      <text class="diagram-label" x="192" y="80">زراعة تجارية</text>
      <text class="diagram-small" x="192" y="112">إنتاج موجه للسوق</text>
      <text class="diagram-small" x="192" y="143">تخصص ومدخلات أكبر</text>
      <path class="diagram-line" d="M335 115h50"/>`);

  add("مصادر الطاقة",
    "تصنيف تعليمي عام لمصادر الطاقة المتجددة وغير المتجددة.",
    `<rect class="diagram-box" x="275" y="20" width="170" height="58" rx="12"/>
      <text class="diagram-label" x="360" y="56">مصادر الطاقة</text>
      <path class="diagram-line" d="M360 78v32M360 110H180v20M360 110h180v20"/>
      <rect class="diagram-box" x="65" y="130" width="230" height="66" rx="12"/>
      <rect class="diagram-box" x="425" y="130" width="230" height="66" rx="12"/>
      <text class="diagram-label" x="180" y="157">متجددة</text>
      <text class="diagram-small" x="180" y="180">شمس، رياح، مياه</text>
      <text class="diagram-label" x="540" y="157">غير متجددة</text>
      <text class="diagram-small" x="540" y="180">فحم، نفط، غاز</text>`);

  add("البترول",
    "تسلسل أصلي لمراحل التعامل مع البترول من الاستكشاف إلى الاستخدام.",
    flow(
      ["استكشاف", "استخراج", "تكرير", "توزيع"],
      ["تحديد المكمن", "حفر ونقل أولي", "فصل المشتقات", "وقود ومنتجات"]
    ));

  add("الإنتاج الصناعي",
    "مخطط يبين تحول المدخلات إلى منتجات عبر مراحل الإنتاج.",
    flow(
      ["مدخلات", "تصنيع", "فحص وتعبئة", "منتج للسوق"],
      ["مواد وعمل وطاقة", "تحويل وتشغيل", "جودة وتخزين", "نقل وتوزيع"]
    ));

  add("طرق النقل",
    "وسائل النقل الرئيسة واستخدامات عامة لها؛ وتختلف الملاءمة باختلاف المسافة والحمولة.",
    `<rect class="diagram-box" x="565" y="55" width="125" height="105" rx="12"/>
      <rect class="diagram-box" x="425" y="55" width="125" height="105" rx="12"/>
      <rect class="diagram-box" x="285" y="55" width="125" height="105" rx="12"/>
      <rect class="diagram-box" x="145" y="55" width="125" height="105" rx="12"/>
      <rect class="diagram-box" x="5" y="55" width="125" height="105" rx="12"/>
      <text class="diagram-label" x="627" y="92">طرق</text><text class="diagram-small" x="627" y="123">مرونة الوصول</text>
      <text class="diagram-label" x="487" y="92">سكك</text><text class="diagram-small" x="487" y="123">حمولات كبيرة</text>
      <text class="diagram-label" x="347" y="92">بحري</text><text class="diagram-small" x="347" y="123">كميات بعيدة</text>
      <text class="diagram-label" x="207" y="92">جوي</text><text class="diagram-small" x="207" y="123">سرعة عالية</text>
      <text class="diagram-label" x="67" y="92">أنابيب</text><text class="diagram-small" x="67" y="123">سوائل وغازات</text>`);

  add("التجارة العالمية",
    "تبادل افتراضي يوضح اتجاه الصادرات والواردات بين منطقتين.",
    `<rect class="diagram-box" x="510" y="70" width="160" height="72" rx="12"/>
      <rect class="diagram-box" x="50" y="70" width="160" height="72" rx="12"/>
      <text class="diagram-label" x="590" y="100">المنطقة أ</text>
      <text class="diagram-small" x="590" y="124">تبيع سلعة</text>
      <text class="diagram-label" x="130" y="100">المنطقة ب</text>
      <text class="diagram-small" x="130" y="124">تشتري سلعة</text>
      <path class="diagram-arrow" d="M495 88H230m8-7-8 7 8 7"/>
      <path class="diagram-arrow" d="M230 125H495m-8-7 8 7-8 7"/>
      <text class="diagram-small" x="360" y="72">صادرات</text>
      <text class="diagram-small" x="360" y="158">واردات</text>`);

  add("التوازن البيئي",
    "شبكة مبسطة تبين انتقال الطاقة وعودة المواد إلى البيئة.",
    `<rect class="diagram-box" x="545" y="76" width="150" height="64" rx="12"/>
      <rect class="diagram-box" x="370" y="76" width="150" height="64" rx="12"/>
      <rect class="diagram-box" x="195" y="76" width="150" height="64" rx="12"/>
      <rect class="diagram-box" x="20" y="76" width="150" height="64" rx="12"/>
      <text class="diagram-label" x="620" y="103">نباتات</text><text class="diagram-small" x="620" y="126">منتِج</text>
      <text class="diagram-label" x="445" y="103">عاشب</text><text class="diagram-small" x="445" y="126">مستهلك أول</text>
      <text class="diagram-label" x="270" y="103">لاحم</text><text class="diagram-small" x="270" y="126">مستهلك لاحق</text>
      <text class="diagram-label" x="95" y="103">محللات</text><text class="diagram-small" x="95" y="126">تعيد المواد</text>
      ${arrow(535, 525, 108)}${arrow(360, 350, 108)}${arrow(185, 175, 108)}
      <path class="diagram-line" d="M95 150v38h525v-38"/>
      <text class="diagram-small" x="360" y="214">المواد تعود إلى التربة والنبات</text>`);

  add("تلوث البيئة",
    "مصادر مختلفة قد تؤثر في الهواء والماء والتربة، مع اختلاف مسارات انتقال الملوثات.",
    `<rect class="diagram-box" x="280" y="20" width="160" height="58" rx="12"/>
      <text class="diagram-label" x="360" y="56">مصادر ملوثة</text>
      <path class="diagram-line" d="M360 78v35M360 113H150v20M360 113h210v20M360 113v20"/>
      <rect class="diagram-box" x="65" y="130" width="170" height="64" rx="12"/>
      <rect class="diagram-box" x="275" y="130" width="170" height="64" rx="12"/>
      <rect class="diagram-box" x="485" y="130" width="170" height="64" rx="12"/>
      <text class="diagram-label" x="150" y="158">الهواء</text><text class="diagram-small" x="150" y="181">دخان وجسيمات</text>
      <text class="diagram-label" x="360" y="158">الماء</text><text class="diagram-small" x="360" y="181">صرف وتسرب</text>
      <text class="diagram-label" x="570" y="158">التربة</text><text class="diagram-small" x="570" y="181">نفايات ومواد</text>`);

  add("الأمن الغذائي",
    "الأبعاد الأربعة المترابطة للأمن الغذائي.",
    `<rect class="diagram-box" x="390" y="30" width="250" height="66" rx="12"/>
      <rect class="diagram-box" x="80" y="30" width="250" height="66" rx="12"/>
      <rect class="diagram-box" x="390" y="130" width="250" height="66" rx="12"/>
      <rect class="diagram-box" x="80" y="130" width="250" height="66" rx="12"/>
      <text class="diagram-label" x="515" y="58">التوافر</text><text class="diagram-small" x="515" y="81">إنتاج وإمداد</text>
      <text class="diagram-label" x="205" y="58">الوصول</text><text class="diagram-small" x="205" y="81">قدرة على الشراء</text>
      <text class="diagram-label" x="515" y="158">الاستفادة</text><text class="diagram-small" x="515" y="181">غذاء آمن ومغذٍ</text>
      <text class="diagram-label" x="205" y="158">الاستقرار</text><text class="diagram-small" x="205" y="181">استمرار عبر الزمن</text>
      <path class="diagram-line" d="M330 63h60M515 96v34M390 163h-60M205 130V96"/>`);

  add("الأمن المائي",
    "سلسلة مبسطة توضح انتقال الماء من المصدر إلى خدمة مأمونة.",
    flow(
      ["مصدر", "معالجة", "توزيع", "وصول آمن"],
      ["مياه سطحية أو جوفية", "تنقية وفحص", "شبكات وصيانة", "كمية وجودة مناسبتان"]
    ));

  add("الكوارث",
    "إدارة مخاطر الكوارث تشمل خفض المخاطر والاستعداد والاستجابة والتعافي.",
    flow(
      ["خطر وتعرّض", "خفض المخاطر", "استعداد", "استجابة وتعافٍ"],
      ["تقدير القابلية", "تخطيط ووقاية", "إنذار وتدريب", "حماية واستعادة"]
    ));

  add("المشكلات السكانية",
    "مثال توضيحي لكيفية انتقال أثر النمو السكاني إلى احتياجات الخدمات والتخطيط.",
    flow(
      ["تغير سكاني", "طلب متزايد", "ضغط على الخدمات", "تخطيط مناسب"],
      ["نمو أو هجرة", "سكن وعمل", "ماء وتعليم وصحة", "توزيع واستثمار"]
    ));
})();
