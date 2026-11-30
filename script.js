const cards = [...document.querySelectorAll(".subject-card")];
const filters = document.querySelectorAll(".filter");
const studyPage = document.querySelector("#studyPage");
const studyTitle = document.querySelector("#studyTitle");
const studyMode = document.querySelector("#studyMode");
const studyContent = document.querySelector("#studyContent");
const studyPdfLink = document.querySelector("#studyPdfLink");
const backToSubjects = document.querySelector("#backToSubjects");
const homeSections = [...document.querySelectorAll(".hero, .subjects-section, .contact")];
const originalDocumentTitle = document.title;
const coursePdfs = {
  "اللغة الانجليزية": "المواد الاساسيه/اللغة الانجليزية.pdf",
  "التاريخ": "المواد الادبيه/التاريخ.pdf",
  "الجغرافيا": "المواد الادبيه/الجغرافيا.pdf",
  "الدراسات الإسلامية": "المواد الادبيه/الدراسات إسلامية.pdf",
  "الأدب والمطالعة": "المواد الاساسيه/الادب و المطالعه.pdf",
  "البلاغة والتعبير": "المواد الاساسيه/البلاغة والتعبير.pdf",
  "التربية الإسلامية": "المواد الاساسيه/التربية الإسلامية.pdf",
  "الرياضيات الأساسية": "المواد الاساسيه/الرياضيات الأساسية.pdf",
  "قواعد النحو": "المواد الاساسيه/قواعد النحو.pdf",
  "الأحياء": "المواد العلميه/الاحياء.pdf",
  "الحاسوب": "المواد العلميه/الحاسوب.pdf",
  "الرياضيات المتخصصة ١": "المواد العلميه/الرياضيات المتخصصة ١.pdf",
  "الرياضيات المتخصصة ٢": "المواد العلميه/الرياضيات المتخصصة 2.pdf",
  "الفيزياء": "المواد العلميه/الفيزياء.pdf",
  "الكيمياء": "المواد العلميه/الكيمياء.pdf",
  "العلوم الهندسية": "المواد العلميه/العلوم الهندسية.pdf"
};

function formatLessonTitle(title) {
  return title.replace(/^الدرس\s+[^:]+:\s*/, "");
}

document.body.dataset.theme = "light";

function addStudyActions(card) {
  const subject = card.querySelector("h3").textContent.trim();
  const isEnglishSubject = subject === "اللغة الانجليزية";
  const actions = document.createElement("div");
  actions.className = "study-actions";

  const button = document.createElement("button");
  button.className = "study-action";
  button.type = "button";
  button.innerHTML = isEnglishSubject
    ? '<i class="fa-solid fa-arrow-left-long" aria-hidden="true"></i> Enter Subject'
    : '<i class="fa-solid fa-arrow-left-long" aria-hidden="true"></i> دخول المادة';
  button.addEventListener("click", () => {
    window.location.hash = `study/${encodeURIComponent(subject)}`;
  });
  actions.append(button);
  card.append(actions);
}

function openStudyPage(subject) {
  if (!window.studyData[subject] || !window.lessonData[subject]) {
    throw new Error(`Course content is missing for: ${subject}`);
  }

  const isEnglishSubject = subject === "اللغة الانجليزية";
  studyTitle.textContent = isEnglishSubject ? "English" : subject;
  studyMode.textContent = isEnglishSubject ? "Grammar Chapters and Lessons" : "الأبواب والدروس";
  backToSubjects.textContent = isEnglishSubject ? "Back to Subjects" : "العودة إلى المواد";
  studyPdfLink.hidden = !coursePdfs[subject];
  if (coursePdfs[subject]) {
    studyPdfLink.href = coursePdfs[subject];
    studyPdfLink.setAttribute(
      "aria-label",
      isEnglishSubject
        ? "Open the English textbook PDF in a new tab"
        : `فتح كتاب ${subject} بصيغة PDF في تبويب جديد`
    );
  }
  renderCourse(subject);
  homeSections.forEach((section) => { section.hidden = true; });
  studyPage.hidden = false;
  document.title = `${subject} | الحفار السوداني`;
  window.scrollTo(0, 0);
}

function showHomePage() {
  studyPage.hidden = true;
  homeSections.forEach((section) => { section.hidden = false; });
  document.title = originalDocumentTitle;
}

function renderRoute() {
  const route = window.location.hash;
  if (!route.startsWith("#study/")) {
    showHomePage();
    return;
  }

  const subject = decodeURIComponent(route.slice("#study/".length));
  openStudyPage(subject);
}

function renderCourse(subject) {
  studyContent.replaceChildren();
  const chapters = window.lessonData[subject];
  const summary = window.studyData[subject].summary;
  const isEnglishSubject = subject === "اللغة الانجليزية";

  if (Array.isArray(summary) && summary.length > 0) {
    const overview = document.createElement("section");
    overview.className = "course-summary";
    const heading = document.createElement("h2");
    heading.textContent = isEnglishSubject ? "Course Overview" : "نظرة عامة على المادة";
    const list = document.createElement("ul");
    list.className = "summary-list";
    summary.forEach((point) => {
      const item = document.createElement("li");
      item.textContent = point;
      list.append(item);
    });
    overview.append(heading, list);
    studyContent.append(overview);
  }

  chapters.forEach((chapter, chapterIndex) => {
    const section = document.createElement("section");
    section.className = "lesson-chapter";
    section.id = `chapter-${chapterIndex}`;
    const heading = document.createElement("h3");
    heading.textContent = chapter.title;
    section.append(heading);

    if (chapter.overview) {
      const overview = document.createElement("p");
      overview.className = "summary-note";
      overview.textContent = chapter.overview;
      section.append(overview);
    }

    chapter.lessons.forEach((lesson, lessonIndex) => {
      const lessonButton = document.createElement("button");
      lessonButton.className = "lesson-entry";
      lessonButton.type = "button";

      const lessonName = document.createElement("span");
      lessonName.className = "lesson-entry-name";
      lessonName.textContent = isEnglishSubject
        ? `Lesson ${lessonIndex + 1}: ${formatLessonTitle(lesson.title)}`
        : `الدرس ${lessonIndex + 1}: ${formatLessonTitle(lesson.title)}`;
      const lessonAction = document.createElement("span");
      lessonAction.className = "lesson-entry-action";
      lessonAction.textContent = isEnglishSubject ? "View Lesson" : "عرض الشرح";
      lessonButton.append(lessonName, lessonAction);
      lessonButton.addEventListener("click", () => {
        studyMode.textContent = isEnglishSubject ? "Lesson Explanation" : "شرح الدرس";
        renderLesson(subject, chapterIndex, lessonIndex);
        window.scrollTo(0, 0);
      });
      section.append(lessonButton);
    });

    const quizButton = document.createElement("button");
    quizButton.className = "chapter-quiz-button";
    quizButton.type = "button";
    quizButton.textContent = isEnglishSubject ? "Start Chapter Quiz" : "ابدأ اختبار الباب";
    quizButton.addEventListener("click", () => {
      studyMode.textContent = isEnglishSubject ? `Quiz: ${chapter.title}` : `اختبار ${chapter.title}`;
      renderQuiz({ subject, chapterIndex, questionIndex: 0, selectedIndex: null, score: 0 });
      window.scrollTo(0, 0);
    });
    section.append(quizButton);
    studyContent.append(section);
  });

  if (subject === "الأدب والمطالعة" && Array.isArray(window.poemGuides)) {
    const section = document.createElement("section");
    section.className = "lesson-chapter";
    const heading = document.createElement("h3");
    heading.textContent = "القصائد الشعرية";
    section.append(heading);

    const note = document.createElement("p");
    note.className = "poem-guide-note";
    note.textContent = "النص الكامل والأبيات ومعاني المفردات والتحليل المفصل في هذه الصفحة.";
    section.append(note);

    window.poemGuides.forEach((guide) => {
      const button = document.createElement("button");
      button.className = "lesson-entry";
      button.type = "button";
      const name = document.createElement("span");
      name.className = "lesson-entry-name";
      name.textContent = guide.title;
      const action = document.createElement("span");
      action.className = "lesson-entry-action";
      action.textContent = "عرض الدراسة";
      button.append(name, action);
      button.addEventListener("click", () => {
        studyMode.textContent = "دراسة قصيدة";
        renderPoemGuide(guide);
        window.scrollTo(0, 0);
      });
      section.append(button);
    });

    studyContent.append(section);
  }

  if (subject === "التربية الإسلامية") {
    if (!Array.isArray(window.surahAnNurVerses) || window.surahAnNurVerses.length !== 64) {
      throw new Error("Surah An-Nur content must contain all 64 verses");
    }

    const section = document.createElement("section");
    section.className = "lesson-chapter";
    const heading = document.createElement("h3");
    heading.textContent = "القرآن الكريم";
    const button = document.createElement("button");
    button.className = "lesson-entry";
    button.type = "button";
    const name = document.createElement("span");
    name.className = "lesson-entry-name";
    name.textContent = "سورة النور كاملة";
    const action = document.createElement("span");
    action.className = "lesson-entry-action";
    action.textContent = "64 آية";
    button.append(name, action);
    button.addEventListener("click", () => {
      studyMode.textContent = "سورة النور";
      renderSurahAnNur();
      window.scrollTo(0, 0);
    });
    section.append(heading, button);
    studyContent.append(section);
  }

  if (subject === "الدراسات الإسلامية") {
    if (!Array.isArray(window.surahMuhammadVerses) || window.surahMuhammadVerses.length !== 38) {
      throw new Error("Surah Muhammad content must contain all 38 verses");
    }

    const section = document.createElement("section");
    section.className = "lesson-chapter";
    const heading = document.createElement("h3");
    heading.textContent = "القرآن الكريم";
    const button = document.createElement("button");
    button.className = "lesson-entry";
    button.type = "button";
    const name = document.createElement("span");
    name.className = "lesson-entry-name";
    name.textContent = "سورة محمد كاملة";
    const action = document.createElement("span");
    action.className = "lesson-entry-action";
    action.textContent = "38 آية";
    button.append(name, action);
    button.addEventListener("click", () => {
      studyMode.textContent = "سورة محمد";
      renderSurahMuhammad();
      window.scrollTo(0, 0);
    });
    section.append(heading, button);
    studyContent.append(section);
  }
}

function renderPoemGuide(guide) {
  studyContent.replaceChildren();
  const article = document.createElement("article");
  article.className = "lesson-view";
  const heading = document.createElement("h3");
  heading.textContent = guide.title;
  article.append(heading);

  if (guide.poet) {
    const poet = document.createElement("p");
    poet.className = "lesson-view-chapter";
    poet.textContent = `الشاعر: ${guide.poet}`;
    article.append(poet);
  }

  if (Array.isArray(guide.verses) && guide.verses.length > 0) {
    const poemSection = document.createElement("section");
    poemSection.className = "lesson-explanation lesson-expanded poem-full-text";
    const poemHeading = document.createElement("h4");
    poemHeading.textContent = "النص الكامل";
    const poem = document.createElement("div");
    poem.className = "poem-verses";
    guide.verses.forEach((verse, index) => {
      const line = document.createElement("p");
      line.textContent = verse;
      line.setAttribute("data-verse", String(index + 1));
      poem.append(line);
    });
    poemSection.append(poemHeading, poem);
    article.append(poemSection);
  }

  const sections = Array.isArray(guide.sections) && guide.sections.length > 0
    ? guide.sections
    : [
        ["الفكرة العامة", guide.overview],
        ["طريقة الشرح والتحليل", guide.analysis]
      ];
  sections.forEach(([title, content]) => {
    const section = document.createElement("section");
    section.className = "lesson-explanation lesson-expanded";
    const subheading = document.createElement("h4");
    subheading.textContent = title;
    const paragraph = document.createElement("p");
    paragraph.textContent = content;
    section.append(subheading, paragraph);
    article.append(section);
  });

  const vocabularySection = document.createElement("section");
  vocabularySection.className = "lesson-explanation lesson-expanded";
  const vocabularyHeading = document.createElement("h4");
  vocabularyHeading.textContent = "معاني كلمات العنوان";
  const vocabularyList = document.createElement("ul");
  vocabularyList.className = "poem-vocabulary";
  guide.vocabulary.forEach(([word, meaning]) => {
    const item = document.createElement("li");
    const term = document.createElement("strong");
    term.textContent = `${word}: `;
    const definition = document.createElement("span");
    definition.textContent = meaning;
    item.append(term, definition);
    vocabularyList.append(item);
  });
  vocabularySection.append(vocabularyHeading, vocabularyList);
  article.append(vocabularySection);

  const back = document.createElement("button");
  back.className = "lesson-nav-button secondary";
  back.type = "button";
  back.textContent = "العودة إلى قائمة القصائد";
  back.addEventListener("click", () => {
    studyMode.textContent = "الأبواب والدروس";
    renderCourse("الأدب والمطالعة");
    window.scrollTo(0, 0);
  });
  const controls = document.createElement("div");
  controls.className = "lesson-controls";
  controls.append(back);
  article.append(controls);
  studyContent.append(article);
}

function renderSurahAnNur() {
  const verses = window.surahAnNurVerses;
  if (!Array.isArray(verses) || verses.length !== 64) {
    throw new Error("Surah An-Nur content must contain all 64 verses");
  }

  const article = document.createElement("article");
  article.className = "lesson-view surah-reading";
  const heading = document.createElement("h3");
  heading.textContent = "سورة النور";
  const note = document.createElement("p");
  note.className = "surah-reading-note";
  note.textContent = "نص السورة بالرسم العثماني — 64 آية";
  const basmalah = document.createElement("p");
  basmalah.className = "surah-basmalah";
  basmalah.textContent = "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ";
  const list = document.createElement("p");
  list.className = "surah-verses";
  list.setAttribute("aria-label", "آيات سورة النور متتابعة");

  verses.forEach((verse, index) => {
    if (verse.number !== index + 1 || typeof verse.text !== "string" || !verse.text.trim()) {
      throw new Error(`Surah An-Nur contains invalid verse data at position ${index + 1}`);
    }

    list.append(document.createTextNode(`${verse.text} `));
    const number = document.createElement("span");
    number.className = "surah-verse-number";
    number.setAttribute("aria-label", `الآية ${verse.number}`);
    number.textContent = `﴿${verse.number.toLocaleString("ar")}﴾`;
    list.append(number, document.createTextNode(" "));
  });

  const back = document.createElement("button");
  back.className = "lesson-nav-button secondary";
  back.type = "button";
  back.textContent = "العودة إلى دروس التربية الإسلامية";
  back.addEventListener("click", () => {
    studyMode.textContent = "الأبواب والدروس";
    renderCourse("التربية الإسلامية");
    window.scrollTo(0, 0);
  });
  const controls = document.createElement("div");
  controls.className = "lesson-controls";
  controls.append(back);
  article.append(heading, note, basmalah, list, controls);
  studyContent.replaceChildren(article);
}

function renderSurahMuhammad() {
  const verses = window.surahMuhammadVerses;
  if (!Array.isArray(verses) || verses.length !== 38) {
    throw new Error("Surah Muhammad content must contain all 38 verses");
  }

  const article = document.createElement("article");
  article.className = "lesson-view surah-reading";
  const heading = document.createElement("h3");
  heading.textContent = "سورة محمد";
  const note = document.createElement("p");
  note.className = "surah-reading-note";
  note.textContent = "نص السورة بالرسم العثماني — 38 آية";
  const basmalah = document.createElement("p");
  basmalah.className = "surah-basmalah";
  basmalah.textContent = "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ";
  const list = document.createElement("p");
  list.className = "surah-verses";
  list.setAttribute("aria-label", "آيات سورة محمد متتابعة");

  verses.forEach((verse, index) => {
    if (verse.number !== index + 1 || typeof verse.text !== "string" || !verse.text.trim()) {
      throw new Error(`Surah Muhammad contains invalid verse data at position ${index + 1}`);
    }

    list.append(document.createTextNode(`${verse.text} `));
    const number = document.createElement("span");
    number.className = "surah-verse-number";
    number.setAttribute("aria-label", `الآية ${verse.number}`);
    number.textContent = `﴿${verse.number.toLocaleString("ar")}﴾`;
    list.append(number, document.createTextNode(" "));
  });

  const back = document.createElement("button");
  back.className = "lesson-nav-button secondary";
  back.type = "button";
  back.textContent = "العودة إلى دروس الدراسات الإسلامية";
  back.addEventListener("click", () => {
    studyMode.textContent = "الأبواب والدروس";
    renderCourse("الدراسات الإسلامية");
    window.scrollTo(0, 0);
  });
  const controls = document.createElement("div");
  controls.className = "lesson-controls";
  controls.append(back);
  article.append(heading, note, basmalah, list, controls);
  studyContent.replaceChildren(article);
}

function renderLesson(subject, chapterIndex, lessonIndex) {
  const chapters = window.lessonData[subject];
  const chapter = chapters[chapterIndex];
  const lesson = chapter && chapter.lessons[lessonIndex];
  const isEnglishSubject = subject === "اللغة الانجليزية";
  if (!lesson) {
    throw new Error(`Lesson content is missing for: ${subject} / ${chapterIndex} / ${lessonIndex}`);
  }

  const progress = document.createElement("p");
  progress.className = "lesson-progress";
  progress.textContent = isEnglishSubject
    ? `Chapter ${chapterIndex + 1} of ${chapters.length} · Lesson ${lessonIndex + 1} of ${chapter.lessons.length}`
    : `الباب ${chapterIndex + 1} من ${chapters.length} · الدرس ${lessonIndex + 1} من ${chapter.lessons.length}`;

  const lessonView = document.createElement("article");
  lessonView.className = "lesson-view";
  const chapterHeading = document.createElement("p");
  chapterHeading.className = "lesson-view-chapter";
  chapterHeading.textContent = chapter.title;
  const heading = document.createElement("h3");
  heading.textContent = formatLessonTitle(lesson.title);
  lessonView.append(chapterHeading, heading);

  if (Array.isArray(lesson.sections)) {
    lesson.sections.forEach((lessonSection) => {
      const section = document.createElement("section");
      section.className = "lesson-explanation lesson-expanded";
      const subheading = document.createElement("h4");
      subheading.textContent = lessonSection.title;
      const points = document.createElement("ul");
      points.className = "summary-list";
      lessonSection.points.forEach((point) => {
        const item = document.createElement("li");
        item.textContent = point;
        points.append(item);
      });
      section.append(subheading, points);
      lessonView.append(section);
    });
  } else {
    const explanationSection = document.createElement("section");
    explanationSection.className = "lesson-explanation";
    const explanationHeading = document.createElement("h4");
    explanationHeading.textContent = "شرح الدرس";
    const explanation = document.createElement("p");
    explanation.textContent = lesson.text;
    explanationSection.append(explanationHeading, explanation);
    lessonView.append(explanationSection);

    if (lesson.expanded) {
      const expandedSection = document.createElement("section");
      expandedSection.className = "lesson-explanation lesson-expanded";
      const expandedHeading = document.createElement("h4");
      expandedHeading.textContent = "تفصيل الشرح";
      const expandedExplanation = document.createElement("p");
      expandedExplanation.textContent = lesson.expanded;
      expandedSection.append(expandedHeading, expandedExplanation);
      lessonView.append(expandedSection);
    }
  }

  if (lesson.quran) {
    const passage = lesson.quran;
    if (!Array.isArray(passage.verses) || !Array.isArray(passage.vocabulary)) {
      throw new Error(`Quran passage data is invalid for: ${lesson.title}`);
    }

    const quranSection = document.createElement("section");
    quranSection.className = "lesson-explanation lesson-quran";
    const quranHeading = document.createElement("h4");
    quranHeading.textContent = "الآيات الكريمة";
    const reference = document.createElement("p");
    reference.className = "lesson-quran-reference";
    reference.textContent = passage.reference;
    const verses = document.createElement("p");
    verses.className = "lesson-quran-verses";
    verses.setAttribute("aria-label", `آيات ${passage.reference} متتابعة`);
    passage.verses.forEach((verse) => {
      if (!Number.isInteger(verse.number) || typeof verse.text !== "string" || !verse.text.trim()) {
        throw new Error(`Quran passage contains invalid verse data for: ${lesson.title}`);
      }

      verses.append(document.createTextNode(`${verse.text} `));
      const number = document.createElement("span");
      number.className = "surah-verse-number";
      number.setAttribute("aria-label", `الآية ${verse.number}`);
      number.textContent = `﴿${verse.number.toLocaleString("ar")}﴾`;
      verses.append(number, document.createTextNode(" "));
    });
    quranSection.append(quranHeading, reference, verses);

    const vocabularyHeading = document.createElement("h4");
    vocabularyHeading.textContent = "معاني الكلمات";
    const vocabulary = document.createElement("ul");
    vocabulary.className = "summary-list lesson-quran-vocabulary";
    passage.vocabulary.forEach((entry) => {
      if (typeof entry.word !== "string" || typeof entry.meaning !== "string") {
        throw new Error(`Quran vocabulary contains invalid entry for: ${lesson.title}`);
      }

      const item = document.createElement("li");
      const word = document.createElement("strong");
      word.textContent = `${entry.word}: `;
      item.append(word, document.createTextNode(entry.meaning));
      vocabulary.append(item);
    });
    quranSection.append(vocabularyHeading, vocabulary);
    lessonView.append(quranSection);
  }

  const illustrations = window.lessonIllustrations && window.lessonIllustrations[subject];
  const illustration = illustrations && illustrations[lesson.title];
  if (illustration) {
    const figures = Array.isArray(illustration) ? illustration : [illustration];
    figures.forEach((item) => {
      const figure = document.createElement("figure");
      figure.className = "lesson-illustration";
      const diagram = document.createElement("div");
      diagram.className = "lesson-illustration-diagram";
      diagram.innerHTML = item.svg;
      const caption = document.createElement("figcaption");
      caption.textContent = item.caption;
      figure.append(diagram, caption);
      lessonView.append(figure);
    });
  }

  const controls = document.createElement("div");
  controls.className = "lesson-controls";
  const previous = document.createElement("button");
  previous.className = "lesson-nav-button";
  previous.type = "button";
  previous.textContent = isEnglishSubject ? "Previous Lesson" : "الدرس السابق";
  previous.disabled = lessonIndex === 0;
  previous.addEventListener("click", () => {
    studyMode.textContent = isEnglishSubject ? "Lesson Explanation" : "شرح الدرس";
    renderLesson(subject, chapterIndex, lessonIndex - 1);
    window.scrollTo(0, 0);
  });

  const backToChapter = document.createElement("button");
  backToChapter.className = "lesson-nav-button secondary";
  backToChapter.type = "button";
  backToChapter.textContent = isEnglishSubject ? "Back to Chapter Lessons" : "العودة إلى دروس الباب";
  backToChapter.addEventListener("click", () => {
    studyMode.textContent = isEnglishSubject ? "Grammar Chapters and Lessons" : "الأبواب والدروس";
    renderCourse(subject);
    studyContent.querySelector(`#chapter-${chapterIndex}`).scrollIntoView({ block: "start" });
  });

  const next = document.createElement("button");
  next.className = "lesson-nav-button";
  next.type = "button";
  next.textContent = isEnglishSubject ? "Next Lesson" : "الدرس التالي";
  next.disabled = lessonIndex === chapter.lessons.length - 1;
  next.addEventListener("click", () => {
    studyMode.textContent = isEnglishSubject ? "Lesson Explanation" : "شرح الدرس";
    renderLesson(subject, chapterIndex, lessonIndex + 1);
    window.scrollTo(0, 0);
  });

  controls.append(previous, backToChapter, next);
  studyContent.replaceChildren(progress, lessonView, controls);
}

function renderQuiz(state) {
  const chapter = window.lessonData[state.subject][state.chapterIndex];
  const isEnglishSubject = state.subject === "اللغة الانجليزية";
  if (!chapter || !Array.isArray(chapter.quiz) || chapter.quiz.length === 0) {
    throw new Error(`Chapter quiz is missing for: ${state.subject}`);
  }

  const questions = chapter.quiz.map((questionIndex) => window.studyData[state.subject].quiz[questionIndex]);
  if (questions.some((question) => !question)) {
    throw new Error(`Quiz question is missing for: ${state.subject} / ${chapter.title}`);
  }

  if (state.questionIndex >= questions.length) {
    renderQuizResult(state, questions.length);
    return;
  }

  const question = questions[state.questionIndex];
  const progress = document.createElement("p");
  progress.className = "quiz-progress";
  progress.textContent = isEnglishSubject
    ? `Question ${state.questionIndex + 1} of ${questions.length}`
    : `السؤال ${state.questionIndex + 1} من ${questions.length}`;

  const prompt = document.createElement("h3");
  prompt.className = "quiz-question";
  prompt.textContent = question.question;

  const options = document.createElement("div");
  options.className = "quiz-options";
  const feedback = document.createElement("p");
  feedback.className = "quiz-feedback";
  feedback.setAttribute("role", "status");

  const nextButton = document.createElement("button");
  nextButton.className = "quiz-button";
  nextButton.type = "button";
  nextButton.textContent = state.questionIndex === questions.length - 1
    ? (isEnglishSubject ? "View Result" : "عرض النتيجة")
    : (isEnglishSubject ? "Next Question" : "السؤال التالي");
  nextButton.disabled = true;

  question.options.forEach((text, index) => {
    const option = document.createElement("button");
    option.className = "quiz-option";
    option.type = "button";
    option.textContent = text;
    option.addEventListener("click", () => {
      if (state.selectedIndex !== null) return;

      state.selectedIndex = index;
      const isCorrect = index === question.answer;
      if (isCorrect) state.score += 1;

      [...options.children].forEach((choice, choiceIndex) => {
        choice.disabled = true;
        if (choiceIndex === question.answer) choice.classList.add("correct");
        else if (choiceIndex === index) choice.classList.add("incorrect");
      });

      feedback.classList.add(isCorrect ? "correct" : "incorrect");
      feedback.textContent = isEnglishSubject
        ? `${isCorrect ? "Correct answer." : "Incorrect answer."} ${question.explanation}`
        : `${isCorrect ? "إجابة صحيحة." : "إجابة غير صحيحة."} ${question.explanation}`;
      nextButton.disabled = false;
    });
    options.append(option);
  });

  nextButton.addEventListener("click", () => {
    state.questionIndex += 1;
    state.selectedIndex = null;
    renderQuiz(state);
  });

  studyContent.replaceChildren(progress, prompt, options, feedback);
  const controls = document.createElement("div");
  controls.className = "quiz-controls";
  controls.append(nextButton);
  studyContent.append(controls);
}

function renderQuizResult(state, total) {
  const result = document.createElement("div");
  result.className = "quiz-result";
  const isEnglishSubject = state.subject === "اللغة الانجليزية";

  const heading = document.createElement("h3");
  heading.textContent = isEnglishSubject ? "Quiz Complete" : "اكتمل الاختبار";
  const score = document.createElement("p");
  score.className = "quiz-result-score";
  score.textContent = `${state.score} / ${total}`;
  const message = document.createElement("p");
  message.textContent = isEnglishSubject
    ? (state.score === total ? "Excellent! You answered every question correctly." : "Review the chapter lessons, then try again.")
    : (state.score === total ? "ممتاز! أجبت عن جميع الأسئلة بشكل صحيح." : "راجع دروس الباب والكتاب، ثم أعد المحاولة.");

  const controls = document.createElement("div");
  controls.className = "quiz-controls";
  const backToLessons = document.createElement("button");
  backToLessons.className = "quiz-button secondary";
  backToLessons.type = "button";
  backToLessons.textContent = isEnglishSubject ? "Back to Chapters" : "العودة إلى الأبواب";
  backToLessons.addEventListener("click", () => {
    studyMode.textContent = isEnglishSubject ? "Grammar Chapters and Lessons" : "الأبواب والدروس";
    renderCourse(state.subject);
    studyContent.querySelector(`#chapter-${state.chapterIndex}`).scrollIntoView({ block: "start" });
  });
  const retry = document.createElement("button");
  retry.className = "quiz-button";
  retry.type = "button";
  retry.textContent = isEnglishSubject ? "Retry Quiz" : "إعادة الاختبار";
  retry.addEventListener("click", () => {
    renderQuiz({
      subject: state.subject,
      chapterIndex: state.chapterIndex,
      questionIndex: 0,
      selectedIndex: null,
      score: 0
    });
  });
  controls.append(backToLessons, retry);
  result.append(heading, score, message, controls);
  studyContent.replaceChildren(result);
}

cards.forEach(addStudyActions);

let activeCategory = "all";

function applyFilters() {
  cards.forEach((card) => {
    card.hidden = activeCategory !== "all" && card.dataset.category !== activeCategory;
  });
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.filter;
    filters.forEach((item) => item.classList.toggle("active", item === button));
    applyFilters();
  });
});

backToSubjects.addEventListener("click", () => {
  window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}#subjects`);
  showHomePage();
  document.querySelector("#subjects").scrollIntoView({ block: "start" });
});

window.addEventListener("hashchange", renderRoute);
renderRoute();

