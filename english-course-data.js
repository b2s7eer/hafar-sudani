(() => {
  const subject = "اللغة الانجليزية";
  const chapters = window.lessonData && window.lessonData[subject];
  const study = window.studyData && window.studyData[subject];

  if (!Array.isArray(chapters) || !study || !Array.isArray(study.quiz)) {
    throw new Error("English base lessons and study data must load before grammar details");
  }

  chapters.splice(0, chapters.length);
  study.summary.splice(0, study.summary.length);
  study.quiz.splice(0, study.quiz.length);

  const lesson = (title, rule, formation, examples, warning) => ({
    title,
    text: rule,
    sections: [
      { title: "The Rule", points: [rule] },
      { title: "How to Form or Use It", points: formation },
      { title: "Examples and Meanings", points: examples },
      { title: "Common Mistake", points: [warning] }
    ]
  });

  const question = (prompt, options, answer, explanation) => ({
    question: prompt,
    options,
    answer,
    explanation
  });

  const grammarChapters = [
    {
      title: "Grammar 1: Sentence and Word Basics",
      overview: "Start with word order, then review nouns, pronouns, articles and subject-verb agreement.",
      lessons: [
        lesson("Parts of Speech and Sentence Word Order",
          "الجملة الإنجليزية المعتادة تبدأ بالفاعل، ثم الفعل، ثم المفعول أو بقية المعنى: Subject + Verb + Object.",
          [
            "حدّد من يقوم بالفعل (Subject)، ثم الفعل (Verb)، ثم من وقع عليه الفعل (Object).",
            "تأتي الصفة غالبًا قبل الاسم: a useful book، ويأتي الظرف غالبًا بعد الفعل أو بعد المفعول."
          ],
          [
            "Sara reads a story. = سارة تقرأ قصة؛ Sara فاعل وreads فعل وa story مفعول.",
            "The children are happy. = الأطفال سعداء؛ بعد be يأتي وصف أو اسم، ولا يلزم وجود مفعول."
          ],
          "لا تنقل ترتيب العربية حرفيًا؛ في الجملة الخبرية الإنجليزية يأتي الفاعل قبل الفعل غالبًا."),
        lesson("Countable, Uncountable and Plural Nouns",
          "الاسم المعدود يمكن عده مفردًا وجمعًا، أما غير المعدود فيُعامل غالبًا كمفرد ولا يسبقه a/an.",
          [
            "أضف s غالبًا للجمع: book/books، وأضف es بعد s أو sh أو ch أو x: bus/buses.",
            "إذا انتهى الاسم بحرف ساكن ثم y، تتحول y إلى ies: city/cities؛ وتوجد جموع شاذة مثل child/children.",
            "من غير المعدود: water, information, advice؛ استخدم معه مقدارًا أو وحدة عند الحاجة."
          ],
          [
            "three books = ثلاثة كتب؛ some water = بعض الماء.",
            "a piece of advice = نصيحة واحدة؛ information is useful = المعلومات مفيدة."
          ],
          "لا تقل informations أو an advice في الاستعمال المعتاد؛ قل information أو a piece of advice."),
        lesson("Articles: a, an and the",
          "تُستخدم a وan مع اسم مفرد معدود غير محدد، وتُستخدم the عندما يكون المقصود معروفًا أو محددًا.",
          [
            "اختر a أو an بحسب الصوت الأول: a book لكن an apple؛ المهم الصوت لا الحرف المكتوب.",
            "استخدم the لشيء سبق ذكره أو يعرفه الطرفان أو هو فريد في السياق.",
            "لا تضع أداة غالبًا عند الحديث العام عن الجمع أو غير المعدود: Books are useful."
          ],
          [
            "I saw a dog. The dog was black. = رأيت كلبًا. كان الكلب أسود؛ أصبح معروفًا بعد ذكره.",
            "She is an honest student. = هي طالبة صادقة؛ honest تبدأ بصوت متحرك."
          ],
          "لا تستعمل a/an قبل جمع أو اسم غير معدود، ولا تختر an لمجرد أن الكلمة تبدأ بحرف متحرك إذا كان صوتها ساكنًا."),
        lesson("Pronouns and Possessive Forms",
          "يحل الضمير محل الاسم لتجنب التكرار، وتختلف صورته بحسب كونه فاعلًا أو مفعولًا أو دالًا على الملكية.",
          [
            "ضمائر الفاعل: I, you, he, she, it, we, they؛ وضمائر المفعول: me, you, him, her, it, us, them.",
            "صفات الملكية يأتي بعدها اسم: my book؛ أما ضمائر الملكية فتستقل: The book is mine.",
            "اسأل: هل الكلمة قبل الفعل، بعد الفعل، أم تصف اسمًا؟ لتختار الصورة الصحيحة."
          ],
          [
            "Mona called him. = اتصلت منى به؛ him مفعول به.",
            "Their house is large; ours is small. = منزلهم كبير ومنزلنا صغير."
          ],
          "لا تخلط بين its للملكية وit's اختصار it is؛ ولا تضع اسمًا بعد mine أو hers."),
        lesson("Subject-Verb Agreement",
          "يأخذ الفعل في المضارع البسيط s مع he, she, it والاسم المفرد، ولا يأخذها مع I, you, we, they.",
          [
            "طابق الفعل مع الفاعل الحقيقي لا مع اسم قريب منه داخل عبارة طويلة.",
            "بعد does أو doesn't يعود الفعل إلى صورته الأساسية من دون s.",
            "مع be استخدم am مع I، وis مع المفرد، وare مع you والجمع."
          ],
          [
            "The student works hard. = يعمل الطالب بجد.",
            "The students work hard. / Does the student work? = يعمل الطلاب / هل يعمل الطالب؟"
          ],
          "لا تجمع بين does وs في الفعل: Does she likes خطأ؛ والصواب Does she like."),
        lesson("Determiners and Quantifiers: some, any, much and many",
          "تحدد كلمات الكمية مقدار الاسم، ويعتمد الاختيار على كون الاسم معدودًا أو غير معدود وعلى نوع الجملة.",
          [
            "many مع الجمع المعدود، وmuch مع غير المعدود، وa lot of تصلح لكليهما في الاستعمال الشائع.",
            "some شائعة في الإثبات والعروض والطلبات، وany شائعة في النفي والأسئلة.",
            "few/little تعنيان مقدارًا قليلًا وغالبًا غير كافٍ، أما a few/a little فتعني مقدارًا قليلًا لكنه موجود."
          ],
          [
            "There are many books. / We don't have much time. = توجد كتب كثيرة / ليس لدينا وقت كثير.",
            "Would you like some tea? / Do you have any questions? = هل ترغب في بعض الشاي؟ / هل لديك أسئلة؟"
          ],
          "لا تستخدم many مع اسم غير معدود مثل advice، ولا much مع جمع معدود مثل books.")
      ],
      questions: [
        question("Choose the correct sentence.", ["She reads a book.", "She read a book every day.", "She reading a book every day.", "She is read a book every day."], 0, "في المضارع البسيط مع she نضيف s إلى الفعل."),
        question("Which noun is uncountable in ordinary use?", ["chair", "apple", "information", "student"], 2, "information اسم غير معدود؛ لا يجمع عادة ولا يسبقه a/an."),
        question("Choose the correct article: ___ hour", ["a", "an", "the only", "no article always"], 1, "hour تبدأ بصوت متحرك لأن h لا تُنطق، لذلك نستخدم an."),
        question("Complete: This is my pen. That one is ___.", ["me", "mine", "my", "I"], 1, "mine ضمير ملكية مستقل ولا يأتي بعده اسم."),
        question("Choose the correct phrase.", ["many water", "much books", "a few questions", "an advice"], 2, "questions اسم معدود جمع، لذا يصح a few questions.")
      ]
    },
    {
      title: "Grammar 2: Tenses and Time Choice",
      overview: "Understand the meaning of time first, then use the correct form and time markers.",
      lessons: [
        lesson("Present Simple",
          "يُستخدم للحقائق والعادات والمواعيد الثابتة، ويأخذ الفعل s مع he/she/it في الإثبات.",
          [
            "الإثبات: I/you/we/they + base verb؛ وhe/she/it + verb-s أو verb-es.",
            "النفي والسؤال: do/does + الفعل الأساسي؛ وبعد does لا تضع s على الفعل.",
            "كلمات شائعة معه: always, usually, often, every day."
          ],
          [
            "Ali plays football every Friday. = يلعب علي كرة القدم كل جمعة.",
            "She doesn't drink coffee. / Do they live here? = هي لا تشرب القهوة / هل يعيشون هنا؟"
          ],
          "لا تستخدم المضارع المستمر لمجرد أن الجملة تتحدث عن الحاضر إذا كانت تصف عادة."),
        lesson("Present Continuous",
          "يصف فعلًا يجري الآن أو وضعًا مؤقتًا، ويتكون من am/is/are + الفعل مع ing.",
          [
            "الإثبات: الفاعل + am/is/are + verb-ing؛ والنفي بإضافة not بعد be.",
            "للسؤال قدّم am/is/are على الفاعل: Are you studying?",
            "قد يدل على ترتيب مستقبلي مؤكد مع وقت معلوم: We are meeting tomorrow."
          ],
          [
            "Look! The children are playing. = انظر! الأطفال يلعبون الآن.",
            "I am staying with my aunt this week. = أقيم عند عمتي هذا الأسبوع مؤقتًا."
          ],
          "أفعال الحالة مثل know وbelieve وlike لا تأتي غالبًا في المستمر بالمعنى المعتاد؛ قل I know وليس I am knowing."),
        lesson("Past Simple and Past Continuous",
          "الماضي البسيط يروي فعلًا انتهى، والماضي المستمر يصف فعلًا كان جاريًا عند وقت أو حدث آخر.",
          [
            "Past Simple: الفعل الماضي؛ المنتظم غالبًا بإضافة ed، والشاذ له صورة محفوظة مثل went.",
            "Past Continuous: was/were + verb-ing؛ استخدمه للخلفية أو للفعل الأطول.",
            "when تشير كثيرًا إلى الحدث الذي قطع الفعل، وwhile إلى فعل كان مستمرًا."
          ],
          [
            "We visited Khartoum last year. = زرنا الخرطوم العام الماضي.",
            "I was reading when the phone rang. = كنت أقرأ عندما رن الهاتف."
          ],
          "مع did/didn't استخدم الفعل الأساسي: Did he go? وليس Did he went?"),
        lesson("Present Perfect and Past Simple",
          "يربط المضارع التام ماضيًا بالحاضر، أما الماضي البسيط فيحدد حدثًا انتهى في وقت ماضٍ معلوم.",
          [
            "Present Perfect: have/has + past participle؛ يفيد تجربة أو نتيجة حاضرة أو مدة لم تنته.",
            "استخدم since مع نقطة بداية وfor مع مدة؛ واستخدم already/yet حسب موضعها ومعناها.",
            "إذا ذكرت وقتًا منتهيًا مثل yesterday أو in 2020، فاختر غالبًا Past Simple."
          ],
          [
            "She has lost her key. = أضاعت مفتاحها وما زالت النتيجة مهمة الآن.",
            "She lost her key yesterday. = أضاعت مفتاحها أمس؛ الزمن محدد ومنتهٍ."
          ],
          "لا تجمع المضارع التام مع وقت ماضٍ منتهٍ محدد: I have seen him yesterday خطأ."),
        lesson("Past Perfect",
          "يُستخدم لبيان أن حدثًا وقع قبل حدث آخر في الماضي، وصيغته had + past participle.",
          [
            "ضع Past Perfect للحدث الأسبق، وPast Simple للحدث اللاحق إذا احتجت توضيح الترتيب.",
            "كلمات مثل before, after, by the time قد تساعد، لكنها لا تغني عن فهم ترتيب الأحداث."
          ],
          [
            "The train had left before we arrived. = كان القطار قد غادر قبل أن نصل.",
            "By the time I called, she had finished her work. = كانت قد أنهت عملها عندما اتصلت."
          ],
          "لا تستخدم had + الفعل الأساسي؛ المطلوب التصريف الثالث: had gone لا had go."),
        lesson("Ways of Expressing the Future",
          "تُستخدم will للتوقع أو القرار اللحظي، وbe going to للخطة أو الدليل الظاهر، والمضارع المستمر للترتيب.",
          [
            "will + الفعل الأساسي: توقع أو وعد أو قرار اتخذ الآن.",
            "am/is/are going to + الفعل الأساسي: نية سابقة أو توقع تدعمه علامة واضحة.",
            "am/is/are + verb-ing: موعد أو ترتيب مؤكد، وغالبًا معه وقت."
          ],
          [
            "I think it will rain. = أظن أنها ستمطر؛ توقع.",
            "Look at those clouds! It is going to rain. = انظر إلى الغيوم! ستمطر على الأرجح.",
            "We are visiting our teacher on Monday. = سنزور معلمنا يوم الاثنين؛ ترتيب."
          ],
          "بعد will لا تضع to أو s: He will come، وليس He will comes."),
        lesson("Present Perfect Continuous",
          "يركز على استمرار نشاط بدأ في الماضي وما زال جاريًا أو ظهرت آثاره، وصيغته have/has been + ing.",
          [
            "استخدمه للمدة أو النشاط المستمر، وغالبًا مع for وsince.",
            "استخدم Present Perfect البسيط أكثر مع النتيجة أو عدد الأشياء المكتملة.",
            "لا تستخدمه عادة مع أفعال الحالة مثل know وown."
          ],
          [
            "They have been studying for two hours. = يدرسون منذ ساعتين وما زالوا يدرسون.",
            "She has written three emails. = كتبت ثلاث رسائل؛ التركيز على عدد المكتمل."
          ],
          "لا تحذف been من الصيغة؛ have studying تركيب ناقص لهذا الزمن.")
      ],
      questions: [
        question("Choose the correct sentence for a daily habit.", ["Mona walks to school every day.", "Mona is walk to school every day.", "Mona walking to school every day.", "Mona walk to school every day."], 0, "العادة المتكررة تستخدم Present Simple، ومع Mona نضيف s."),
        question("Complete: Listen! Someone ___ at the door.", ["knocks", "is knocking", "knocked every day", "has knock"], 1, "Listen! يدل على حدث جارٍ الآن، لذا نستخدم is + verb-ing."),
        question("Choose the correct form: Did they ___ the match?", ["won", "win", "wins", "winning"], 1, "بعد did يأتي الفعل بصورته الأساسية."),
        question("Choose the best sentence.", ["I have seen him yesterday.", "I saw him yesterday.", "I see him yesterday.", "I had see him yesterday."], 1, "yesterday وقت ماضٍ محدد ومنتهٍ، فيناسبه Past Simple."),
        question("Complete: By the time we arrived, the film ___.", ["starts", "has started", "had started", "will start"], 2, "بدأ الفيلم قبل وصولنا؛ الحدث الأسبق يكون Past Perfect.")
      ]
    },
    {
      title: "Grammar 3: Verbs and Sentence Transformations",
      overview: "Practice negatives and questions, helping verbs, conditionals, passive voice and reported speech.",
      lessons: [
        lesson("Auxiliary Verbs: be, do and have",
          "تساعد be وdo وhave في تكوين الأزمنة والنفي والأسئلة، وقد تأتي أفعالًا رئيسية بمعانٍ مستقلة.",
          [
            "be يأتي فعلًا رئيسيًا بمعنى يكون، أو مساعدًا في المستمر والمبني للمجهول.",
            "do/does/did تساعد في أسئلة ونفي المضارع والماضي البسيط، ولا تحمل هنا معنى «يفعل».",
            "have/has/had تساعد في الأزمنة التامة؛ وتأتي have أيضًا بمعنى يملك أو يتناول."
          ],
          [
            "She is tired. / She is studying. = هي متعبة / هي تدرس الآن.",
            "Do you like tea? / Have they arrived? = هل تحب الشاي؟ / هل وصلوا؟"
          ],
          "إذا وُجد فعل مساعد، لا تضف do عادةً لصنع سؤال آخر: Are you ready? وليس Do you are ready?"),
        lesson("Forming Negatives and Questions",
          "يُبنى السؤال غالبًا بتقديم الفعل المساعد، ويُبنى النفي بإضافة not بعده؛ أما المضارع والماضي البسيطان فيحتاجان do.",
          [
            "مع be أو modal قدّم المساعد على الفاعل: Is he ready? / Can she swim?",
            "في المضارع البسيط استخدم do/does، وفي الماضي استخدم did، ثم اترك الفعل الأساسي.",
            "أسئلة المعلومات تبدأ بكلمة مثل what, where, when, why, how، ثم المساعد والفاعل."
          ],
          [
            "They are at home. → Are they at home? → They are not at home.",
            "He plays tennis. → Does he play tennis? → He doesn't play tennis."
          ],
          "لا تضف s للفعل بعد does، ولا تستخدم did مع فعل ماضٍ آخر في السؤال."),
        lesson("Modal Verbs",
          "تضيف الأفعال الناقصة معنى القدرة أو النصيحة أو الاحتمال أو الإلزام، ويتبعها الفعل الأساسي بلا to غالبًا.",
          [
            "can/could للقدرة أو الطلب؛ may/might للاحتمال أو الإذن؛ should للنصيحة.",
            "must للإلزام القوي أو الاستنتاج، وhave to للضرورة، وmustn't للمنع.",
            "في النفي أضف not بعد modal، وفي السؤال قدّم modal على الفاعل."
          ],
          [
            "You should rest. = ينبغي أن ترتاح.",
            "Visitors mustn't touch the paintings. = يُمنع على الزوار لمس اللوحات.",
            "Could you help me? = هل يمكنك مساعدتي؟"
          ],
          "لا تقل can to swim أو must goes؛ الصواب can swim وmust go."),
        lesson("Active and Passive Voice",
          "في المعلوم يقوم الفاعل بالفعل، وفي المجهول يصبح المفعول به محور الجملة ويُحذف الفاعل إذا لم يكن مهمًا.",
          [
            "انقل المفعول به ليصبح فاعلًا، ثم ضع be بالزمن المناسب + التصريف الثالث للفعل.",
            "حافظ على زمن الجملة: is made للحاضر، was made للماضي، will be made للمستقبل.",
            "أضف by + الفاعل فقط إذا كان ذكر من قام بالفعل مفيدًا."
          ],
          [
            "People grow rice. → Rice is grown. = يزرع الناس الأرز → يُزرع الأرز.",
            "They built the bridge in 2010. → The bridge was built in 2010. = بنوا الجسر عام 2010."
          ],
          "المجهول يحتاج be والتصريف الثالث معًا؛ was build أو is producing لا يحققان القاعدة."),
        lesson("Conditional Sentences",
          "تربط جملة if بشرط ونتيجة، ويُحدد الزمن معنى الشرط: حقيقة عامة أو احتمال واقعي أو فرض غير حقيقي.",
          [
            "Zero: If + Present Simple, Present Simple للحقائق العامة.",
            "First: If + Present Simple, will + base verb لاحتمال مستقبلي ممكن.",
            "Second: If + Past Simple, would + base verb لفرض غير واقعي أو ضعيف الآن.",
            "Third: If + Past Perfect, would have + past participle لشيء لم يحدث في الماضي."
          ],
          [
            "If you heat ice, it melts. = إذا سخنت الجليد ذاب؛ حقيقة.",
            "If it rains, we will stay home. = إذا أمطرت فسنظل في المنزل؛ احتمال.",
            "If I had studied, I would have passed. = لو درست لنجحت؛ لكن الدراسة لم تحدث."
          ],
          "في الشرط الأول لا تضع will عادةً داخل جملة if؛ قل If it rains, we will stay."),
        lesson("Direct and Reported Speech",
          "ينقل الكلام المنقول معنى كلام شخص دون اقتباسه حرفيًا، وقد يتغير الضمير والزمن وكلمات الزمان والمكان.",
          [
            "استخدم said + (that)؛ واستخدم told + مفعول مثل told me.",
            "عندما كان فعل النقل في الماضي، يتراجع الزمن غالبًا درجة: present إلى past، وwill إلى would.",
            "تتغير كلمات مثل now إلى then وtoday إلى that day وhere إلى there بحسب السياق.",
            "في السؤال المنقول استخدم ترتيب الجملة الخبرية، ولا تضع علامة استفهام داخل الجملة التابعة."
          ],
          [
            "Ali said, “I am tired.” → Ali said (that) he was tired. = قال علي إنه متعب.",
            "She said to me, “I will help you.” → She told me that she would help me. = أخبرتني أنها ستساعدني."
          ],
          "لا تقل told that دون مفعول في هذا الاستخدام؛ قل told me أو said that."),
        lesson("Gerunds and Infinitives",
          "قد يأتي الفعل التالي بصيغة ing أو to + المصدر بحسب الفعل الذي قبله أو موقعه في الجملة.",
          [
            "بعد حروف الجر يأتي ing: interested in learning.",
            "أفعال مثل enjoy, finish, avoid يتبعها ing غالبًا.",
            "أفعال مثل want, decide, hope يتبعها to + المصدر غالبًا.",
            "بعد modal يأتي المصدر بلا to: can swim."
          ],
          [
            "He enjoys reading. = يستمتع بالقراءة.",
            "They decided to travel. = قرروا السفر.",
            "She is good at drawing. = هي جيدة في الرسم."
          ],
          "بعد حرف الجر لا تضع to + مصدر؛ قل before leaving أو interested in learning."),
        lesson("used to and be used to",
          "used to + مصدر تصف عادة ماضية انتهت غالبًا، أما be used to + اسم أو ing فتعني أن الشيء مألوف.",
          [
            "الإثبات: used to + base verb؛ والنفي والسؤال غالبًا didn't use to / Did ... use to.",
            "be used to + noun أو verb-ing تعني معتاد على شيء.",
            "get used to + noun أو verb-ing تعني يصبح معتادًا تدريجيًا."
          ],
          [
            "I used to walk to school. = كنت أمشي إلى المدرسة سابقًا.",
            "She is used to waking up early. = هي معتادة على الاستيقاظ مبكرًا."
          ],
          "فرّق بين used to walk (عادة قديمة) وis used to walking (معتاد الآن).")
      ],
      questions: [
        question("Choose the correct question.", ["Does he work here?", "Do he works here?", "Is he work here?", "Does he works here?"], 0, "نستخدم does مع he، ثم يأتي الفعل الأساسي work."),
        question("Complete: You ___ wear a helmet when riding a bike.", ["should", "should to", "should wears", "are should"], 0, "بعد should يأتي الفعل الأساسي مباشرة."),
        question("Choose the correct passive form: They make these shoes in Sudan.", ["These shoes are made in Sudan.", "These shoes made in Sudan.", "These shoes are make in Sudan.", "These shoes were making in Sudan."], 0, "المضارع البسيط في المجهول: am/is/are + past participle."),
        question("Complete the first conditional: If she studies, she ___ the test.", ["passes yesterday", "will pass", "would passed", "had passed"], 1, "في الشرط الأول يأتي will + المصدر في جواب الشرط."),
        question("Choose the correct reported sentence: “I am busy,” he said.", ["He said he is busy yesterday.", "He said that he was busy.", "He told that I was busy.", "He said me he busy."], 1, "يتراجع المضارع عادةً إلى الماضي عند نقل قول ماضٍ، ويتغير الضمير حسب المتكلم."),
        question("Complete: We are interested in ___ English.", ["learn", "to learn", "learning", "learned"], 2, "بعد حرف الجر in نستخدم gerund، أي الفعل مع ing.")
      ]
    },
    {
      title: "Grammar 4: Description, Linking and Sentence Patterns",
      overview: "Use adjectives, comparisons, adverbs, prepositions, connectors and punctuation accurately.",
      lessons: [
        lesson("Adjectives and Adverbs",
          "تصف الصفة الاسم، أما الظرف فيصف الفعل أو الصفة أو ظرفًا آخر.",
          [
            "تأتي الصفة غالبًا قبل الاسم أو بعد أفعال الربط مثل be, look, feel.",
            "تتكون ظروف كثيرة بإضافة ly إلى الصفة: quick/quickly؛ لكن توجد صور خاصة مثل good/well.",
            "بعض الكلمات مثل fast وhard قد تكون صفة أو ظرفًا بحسب موقعها."
          ],
          [
            "She is a careful driver. = هي سائقة حذرة؛ careful تصف الاسم.",
            "She drives carefully. = تقود بحذر؛ carefully تصف الفعل."
          ],
          "بعد look أو feel الذي يصف الحالة استخدم صفة: You look tired، لا tiredly."),
        lesson("Comparatives and Superlatives",
          "نقارن بين اثنين بصيغة comparative، ونختار الأعلى بين مجموعة بصيغة superlative.",
          [
            "الصفة القصيرة غالبًا: tall/taller/the tallest؛ وتضاعف بعض الحروف مثل big/bigger.",
            "الصفات الأطول غالبًا: more useful/the most useful.",
            "تأتي than بعد المقارنة، وthe قبل صيغة التفضيل غالبًا؛ وللشذوذ good/better/best."
          ],
          [
            "A train is faster than a bus. = القطار أسرع من الحافلة.",
            "This is the most interesting book in the class. = هذا أكثر كتاب مشوق في الصف."
          ],
          "لا تجمع بين more واللاحقة er: more taller خطأ؛ قل taller أو more beautiful."),
        lesson("Degrees: too, enough, so and such",
          "توضح هذه الكلمات درجة الصفة أو مقدارها، ويتغير ترتيبها بحسب كون الكلمة التالية صفة أو اسمًا.",
          [
            "too + adjective تعني أكثر من اللازم؛ وadjective + enough تعني كافيًا.",
            "so + adjective/adverb، أما such + (a/an) + adjective + noun.",
            "تأتي enough قبل الاسم: enough time؛ وبعد الصفة: old enough."
          ],
          [
            "The box is too heavy to lift. = الصندوق ثقيل جدًا بحيث لا يمكن رفعه.",
            "She is old enough to drive. = عمرها مناسب للقيادة.",
            "It was such a useful lesson. = كان درسًا مفيدًا جدًا."
          ],
          "لا تقل enough strong؛ قل strong enough، ولا تقل so a beautiful day؛ قل such a beautiful day."),
        lesson("Prepositions of Time and Place",
          "تربط حروف الجر الاسم بوقت أو مكان أو علاقة، ويعتمد اختيارها على معنى العبارة واستعمالها.",
          [
            "للوقت: at للساعة، on لليوم أو التاريخ، in للشهر أو السنة أو فترة اليوم.",
            "للمكان: at لنقطة أو موقع، on لسطح، in لمكان أو مساحة داخلية.",
            "تُحفظ بعض التراكيب مع الفعل أو الصفة مثل interested in وlisten to."
          ],
          [
            "at 7 o'clock; on Monday; in July; in the morning. = في السابعة؛ يوم الاثنين؛ في يوليو؛ صباحًا.",
            "The keys are on the table; the child is in the room. = المفاتيح على الطاولة؛ الطفل في الغرفة."
          ],
          "لا تترجم حرف الجر من العربية كلمة بكلمة؛ تعلّم التركيب كاملًا مع مثاله."),
        lesson("Relative Clauses",
          "تضيف الجملة الموصولة معلومات عن اسم قبلها، وتبدأ غالبًا بـ who أو which أو that أو whose أو where.",
          [
            "who للأشخاص، which للأشياء، whose للملكية، where للمكان، وthat للأشخاص أو الأشياء في الجمل المحددة.",
            "قد يُحذف ضمير الوصل إذا كان مفعولًا به في جملة محددة، ولا يُحذف إذا كان فاعلًا.",
            "المعلومة الإضافية غير الضرورية تُحاط بفواصل، ولا نستخدم that فيها عادة."
          ],
          [
            "The woman who teaches us is kind. = المرأة التي تدرسنا لطيفة؛ who فاعل.",
            "The book (that) I bought is useful. = الكتاب الذي اشتريته مفيد؛ that مفعول ويمكن حذفه."
          ],
          "لا تحذف who من The woman who teaches؛ فهو فاعل الفعل teaches."),
        lesson("Sentence Connectors: because, although and so",
          "توضح أدوات الربط العلاقة بين الأفكار: سببًا أو نتيجة أو تضادًا أو إضافة.",
          [
            "because + جملة، أما because of + اسم أو عبارة اسمية.",
            "although + جملة للتضاد؛ despite + اسم أو verb-ing.",
            "so تربط سببًا بنتيجة، وand/but/or تصل كلمات أو جملًا متوازية."
          ],
          [
            "We stayed home because it was raining. = بقينا في المنزل لأنه كان يمطر.",
            "Despite the rain, we went out. = رغم المطر خرجنا.",
            "It was late, so we took a taxi. = كان الوقت متأخرًا، لذلك أخذنا سيارة أجرة."
          ],
          "لا تضع because وso معًا للسبب والنتيجة في تركيب واحد مثل Because..., so...؛ اختر رابطًا مناسبًا."),
        lesson("Question Tags",
          "يلحق السؤال القصير بالجملة للتأكد أو طلب الموافقة، ويعكس غالبًا إثبات الجملة ونفيها.",
          [
            "الجملة المثبتة يتبعها tag منفي، والجملة المنفية يتبعها tag مثبت.",
            "استخدم الفعل المساعد نفسه، وحوّل الفاعل إلى ضمير: She is ready, isn't she?",
            "إذا لم يوجد مساعد في المضارع أو الماضي البسيط فاستخدم do/does/did."
          ],
          [
            "You are a student, aren't you? = أنت طالب، أليس كذلك؟",
            "They didn't call, did they? = لم يتصلوا، أليس كذلك؟"
          ],
          "لا تكرر الاسم في tag؛ استخدم الضمير، وانتبه إلى عكس الإثبات والنفي."),
        lesson("Punctuation and Capital Letters",
          "تجعل علامات الترقيم معنى الكتابة واضحًا، وتُكتب الحروف الكبيرة في مواضع ثابتة.",
          [
            "ابدأ الجملة بحرف كبير، واكتب I وأسماء الأشخاص والبلدان والأيام والشهور بحرف كبير.",
            "النقطة للجملة الخبرية، وعلامة الاستفهام للسؤال المباشر، والفاصلة للفصل بين عناصر أو جمل مترابطة.",
            "ضع الفاصلة بعد عبارة افتتاحية طويلة أو بين عناصر القائمة، وأغلق الاقتباس وعلامات الترقيم بوضوح."
          ],
          [
            "On Monday, Sara visited Khartoum. = يوم الاثنين زارت سارة الخرطوم.",
            "Where do you live? = أين تعيش؟"
          ],
          "لا تكتب i بحرف صغير عندما تعني ضمير المتكلم I، ولا تضع علامة استفهام بعد سؤال منقول غير مباشر.")
      ],
      questions: [
        question("Choose the correct sentence.", ["He is a careful driver.", "He drives careful.", "He is carefully driver.", "He drive carefully yesterday every day."], 0, "careful صفة تصف الاسم driver."),
        question("Choose the correct comparison.", ["This road is more narrow than that one.", "This road is narrower than that one.", "This road is the narrowest than that one.", "This road is narrow than that one."], 1, "narrow صفة قصيرة؛ المقارنة تكون narrower than."),
        question("Complete: We have lived here ___ 2020.", ["for", "since", "during", "at"], 1, "since تأتي مع نقطة بداية محددة، مثل سنة 2020."),
        question("Complete: The girl ___ won the prize is my sister.", ["which", "who", "where", "whose"], 1, "who تستخدم غالبًا للإنسان الذي يقوم بالفعل."),
        question("Choose the correct tag: They are ready, ___?", ["are they", "aren't they", "don't they", "isn't it"], 1, "الجملة مثبتة وبها are، لذا يأتي tag منفي مع الضمير they."),
        question("Choose the correctly punctuated sentence.", ["where do you live.", "Where do you live?", "Where do you live,", "where do you live?"], 1, "تبدأ الجملة بحرف كبير وينتهي السؤال المباشر بعلامة استفهام.")
      ]
    },
    {
      title: "Grammar 5: Prefixes, Suffixes and Word Formation",
      overview: "Use prefixes and suffixes to build words, change meanings and form nouns, adjectives, verbs and adverbs.",
      lessons: [
        lesson("How to Analyse Word Formation",
          "يتكون كثير من الكلمات الإنجليزية من جذر واحد يسبقها prefix أو يلحقها suffix، وقد يغير المكون معنى الجذر أو نوعه.",
          [
            "Prefix: جزء يضاف إلى بداية الجذر ولا يغير عادةً القسم النحوي للكلمة، مثل un + happy.",
            "Suffix: جزء يضاف إلى نهاية الجذر وقد يكوّن اسمًا أو صفة أو فعلًا أو ظرفًا.",
            "في التمرين حدّد الجذر أولًا، ثم المكونات، ثم المعنى، ثم الصواب النحوي والتهجئة في الجملة."
          ],
          [
            "unhappy = un (عكس) + happy (سعيد) → غير سعيد.",
            "careful = care (اهتمام) + ful (تمتلك الصفة) → حريص.",
            "quickly = quick (صفة) + ly (ظرف) → بسرعة."
          ],
          "لا تفترض أن كل نهاية أو بداية لها معنى واحد؛ افحص سياق الكلمة والاسم الذي تتبعه."),
        lesson("Common Prefixes and Their Meanings",
          "توضح البادئات عكسًا أو نفيًا أو درجة أو زمانًا أو اتجاهًا، ويُنصح بحفظ المجموعة مع أمثلةها.",
          [
            "un-, dis-, in-/im-/il-/ir- للنفي أو العكس: unhappy, dishonest, incorrect, impossible, illegal, irregular.",
            "re- للمكررة أو من جديد: rewrite, reread, return.",
            "pre- قبْل: preview, preheat, prewar.",
            "mis- خطأ أو بصورة خاطئة: misunderstand, misplace.",
            "over- فوق الزائدة أو بصورة شديدة: overcook, overload.",
            "under- دون الكافي أو أسفل: underpay, underline.",
            "semi-, mono-, multi-, bi- للنصف أو واحد أو كثير أو اثنين: semicircle, monologue, multilingual, bicycle.",
            "anti-, pro-, non-, auto- للمعارضة أو المؤيد أو عدم الوجود أو ذاتي الحركة: antiseptic, pro-peace, nonstop, automatic.",
            "co-, inter-, trans-, super- للمشاركة أو فيما بين أو عبر أو فوق الدرجة: cooperate, international, transport, supermarket."
          ],
          [
            "He misunderstood the instruction. = أساء فهم التعليمات.",
            "This is an impossible task. = هذه مهمة مستحيلة.",
            "Please rewrite the sentence. = أعد كتابة الجملة.",
            "The bilingual student speaks two languages. = الطالب ثنائي اللغة يتحدث لغتين."
          ],
          "لا تستعمل prefix وحده ككلمة؛ والمعنى قد يتغير من نص إلى آخر، مثل over قد يعني فوق أو مبالغًا فيه."),
        lesson("Suffixes That Form Nouns",
          "تكوّن اللواحق المسماة بالـnoun suffixes اسمًا للدال على الشخص أو الحالة أو المهنة أو الشيء.",
          [
            "-er/-or للمزود بالعمل أو الشخص: teacher, writer, actor.",
            "-ist/-ian للمتخصص أو المهتم: scientist, musician.",
            "-tion/-sion/-ation لاسم الفعل أو العملية: creation, decision, preparation.",
            "-ment لنتيجة أو حالة أو عمل: agreement, development.",
            "-ness لحالة وصف أو صفة مجردة: happiness, kindness.",
            "-ity/-ty للصفة المجردة غالبًا: ability, safety.",
            "-hood/-ship للمكانة أو الحالة أو العلاقة: childhood, friendship.",
            "-ance/-ence للحالة أو العملية: importance, difference.",
            "-age/-ing لعملية أو حاصل: passage, learning.",
            "-er/-ing/-ure/-al حسب الجذر: worker, meeting, culture, arrival."
          ],
          [
            "write → writer; decide → decision.",
            "happy → happiness; able → ability.",
            "develop → development; develop/interesting: teaching."
          ],
          "ليست كل الأسماء تنتهي بلواحق اسمية، وليست نهاية الكلمة دليلًا واحدًا آمنًا على نوعها."),
        lesson("Suffixes That Form Adjectives",
          "تضيف اللواحق الصفية معنى يمتلك أو يشبه أو قابل أو يميل إلى أو ذو صفة.",
          [
            "-ful المفعم بـ: careful, useful.",
            "-less بلا: careless, hopeless.",
            "-able/-ible القابل أو المستحق: readable, possible.",
            "-ous/-ious صفات كثيرة: dangerous, nutritious.",
            "-ive/-ative/-itive صفة ذات طابع أو تأثير: active, creative.",
            "-al/-ial متعلق بـ: natural, social.",
            "-y مليء بـ أو ذو صفة: rainy, cloudy.",
            "-ish يشبه أو ميل خفيف: childish, reddish.",
            "-ic/-ical متعلق أو منسوب: historic, scientific.",
            "-ant/-ent صفة أو وصف حالة: pleasant, different."
          ],
          [
            "care → careful / careless.",
            "nature → natural.",
            "rain → rainy.",
            "act → active."
          ],
          "قد تتغير تهجئة الجذر عند اللاحقة، مثل beauty/beautiful وfinal/finality."),
        lesson("Suffixes That Form Verbs and Adverbs",
          "توجد لواحق تكوّن فعلًا أو ظرفًا، لكن تغيير الفعل قد يحتاج تغييرًا إملائيًا للجذر.",
          [
            "-ize/-ise تكوّن فعلًا بمعنى جعل أو ينظم أو يصبح: organize, modernize.",
            "-ate تكوّن فعلًا رسميًا أو تخصصيًا: activate, communicate.",
            "-en تجعل الحالة: widen, strengthen.",
            "-ify/-fy تجعل شيئًا أو تحول إلى: simplify, clarify.",
            "-ly تكوّن ظرفًا غالبًا من الصفة: quickly, carefully.",
            "-ward/-wards تدل على اتجاه: forward, backwards.",
            "-wise تدل على جهة أو طريقة في بعض الاستعمالات: otherwise, clockwise."
          ],
          [
            "clear → clarify.",
            "strong → strengthen.",
            "quick + ly = quickly.",
            "walk toward the river = اتجاهه إلى النهر."
          ],
          "ليس كل ما ينتهي بـ-ly ظرفًا دائمًا؛ friendly وlovely صفات، وليس كل الظرف ينتهي بـ-ly."),
        lesson("Spelling Changes with Prefixes and Suffixes",
          "تتغير تهجئة بعض الجذور عند الإلحاق، لذلك احفظ قاعدة أو افحص كلمة من عائلة الجذر.",
          [
            "إذا انتهى الجذر بحرف ساكن + y، تحول y إلى i قبل معظم اللواحق مع حفظها قبل -ing: happy/happiness، study/studied، study/studying.",
            "تضاعف الحرف الأخير في جذر قصير ينتهي ساكن بعد متحرك وذو نبرة عند كثير من اللواحق: stop/stopped/stopping، big/bigger.",
            "احذف e الصامتة غالبًا قبل اللاحقة التي تبدأ بمتحرك: make/making، hope/hoping، care/caring.",
            "احفظ e عند تمييز النطق أو عدم حذفها مثل noticeable وmanageable.",
            "لا تضف suffix إلى full أو ly آليًا من دون تهجئة؛ استخدم الصورة الصحيحة للمفرد."
          ],
          [
            "happy + ness = happiness.",
            "stop + ed = stopped.",
            "make + ing = making.",
            "manage + able = manageable."
          ],
          "لا تطبق قاعدة إملائية على كل كلمة؛ الشواذ مثل argue/argument وdie/dying وreceive/reception محفوظة.")
      ],
      questions: [
        question("What does the prefix un- mean in unhappy?", ["Not or opposite", "Again", "Before", "Very"], 0, "un- تعني النفي أو العكس، لذلك unhappy تعني غير سعيد."),
        question("Choose the noun in: “His kindness helped the family.”", ["His", "kindness", "helped", "family"], 1, "اللواحق -ness تحوّل الصفة kind إلى الاسم المجرد kindness."),
        question("Choose the correct adverb form of quick.", ["quick", "quickly", "quickness", "quickful"], 1, "تكوّن اللاحقة -ly عادةً ظرفًا من الصفة: quick + ly = quickly."),
        question("Choose the word that means to place again.", ["replace", "displace", "misplace", "emplace"], 0, "re- تعني من جديد أو مرة أخرى، وreplace تعني وضعًا أو تعويضًا من جديد."),
        question("Choose the correct spelling.", ["usefull", "useful", "usefully", "usesless"], 1, "الصيغة الصحيحة للصفة useful تنتهي بـ-ful ولا تنطق أو تكتب فيها l مزدوجة."),
        question("Choose the word formed by a prefix.", ["careful", "rewrite", "happiness", "quickly"], 1, "rewrite تكوّن بإضافة re- إلى بداية الجذر write.")
      ]
    }
  ];

  grammarChapters.forEach((chapter) => {
    const firstQuestionIndex = study.quiz.length;
    study.quiz.push(...chapter.questions);
    chapters.push({
      title: chapter.title,
      overview: chapter.overview,
      quiz: chapter.questions.map((_, index) => firstQuestionIndex + index),
      lessons: chapter.lessons
    });
  });

  const addedLessons = grammarChapters.reduce((count, chapter) => count + chapter.lessons.length, 0);
  const questionCount = grammarChapters.reduce((count, chapter) => count + chapter.questions.length, 0);
  if (addedLessons !== 35 || questionCount !== 28) {
    throw new Error(`English grammar coverage mismatch: ${addedLessons} lessons, ${questionCount} questions`);
  }

  study.summary.unshift(
    "Sentence Basics: word order, parts of speech, nouns, articles, pronouns and agreement.",
    "Tenses: present, past and future forms, simple, continuous and perfect.",
    "Sentence Patterns: auxiliaries, negatives, questions, passive voice, conditionals and reported speech.",
    "Description and Linking: adjectives, adverbs, comparisons, prepositions, relative clauses and punctuation.",
    "Word Formation: common prefixes and suffixes with noun, adjective, verb and adverb patterns."
  );
})();
