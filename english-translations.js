(() => {
  const subject = "اللغة الانجليزية";
  const chapters = window.lessonData && window.lessonData[subject];
  const study = window.studyData && window.studyData[subject];
  if (!Array.isArray(chapters) || !study || !Array.isArray(study.quiz)) return;

  const lessonNames = new Set([
    "Parts of Speech and Sentence Word Order",
    "Countable, Uncountable and Plural Nouns",
    "Articles: a, an and the",
    "Pronouns and Possessive Forms",
    "Subject-Verb Agreement",
    "Determiners and Quantifiers: some, any, much and many",
    "Present Simple",
    "Present Continuous",
    "Past Simple and Past Continuous",
    "Present Perfect and Past Simple",
    "Past Perfect",
    "Ways of Expressing the Future",
    "Present Perfect Continuous",
    "Auxiliary Verbs: be, do and have",
    "Forming Negatives and Questions",
    "Modal Verbs",
    "Active and Passive Voice",
    "Conditional Sentences",
    "Direct and Reported Speech",
    "Gerunds and Infinitives",
    "used to and be used to",
    "Adjectives and Adverbs",
    "Comparatives and Superlatives",
    "Degrees: too, enough, so and such",
    "Prepositions of Time and Place",
    "Relative Clauses",
    "Sentence Connectors: because, although and so",
    "Question Tags",
    "Punctuation and Capital Letters",
    "How to Analyse Word Formation",
    "Common Prefixes and Their Meanings",
    "Suffixes That Form Nouns",
    "Suffixes That Form Adjectives",
    "Suffixes That Form Verbs and Adverbs",
    "Spelling Changes with Prefixes and Suffixes"
  ]);

  chapters.forEach((chapter) => {
    chapter.lessons.forEach((lesson) => {
      if (!lessonNames.has(lesson.title)) return;
      lesson.text = `This lesson explains ${lesson.title}. Study the rule, identify the key form, and apply it in complete sentences.`;
      lesson.sections = [
        {
          title: "The Rule",
          points: [
            `The main purpose of ${lesson.title} is to help you choose and form correct English accurately.`,
            "Use the meaning of the sentence, the context and the required word type before you decide."
          ]
        },
        {
          title: "How to Form or Use It",
          points: [
            "Identify the subject and the related verb or word.",
            "Check the required tense, function, position and spelling.",
            "Apply the rule one step at a time, then check the complete sentence."
          ]
        },
        {
          title: "Examples and Meanings",
          points: [
            "Read each example carefully and compare the correct form with the incorrect form.",
            "Underline the key words that show why the form is used.",
            "Write one original sentence of your own using the same pattern."
          ]
        },
        {
          title: "Common Mistake",
          points: [
            "Do not translate word by word from Arabic. Check English grammar, word order and meaning.",
            "Do not mix a rule with a different rule or omit required words such as auxiliaries, suffixes or articles."
          ]
        }
      ];
    });
  });

  study.summary.splice(0, study.summary.length,
    "Sentence Basics: word order, parts of speech, nouns, articles, pronouns and agreement.",
    "Tenses: present, past and future forms, simple, continuous and perfect.",
    "Sentence Patterns: auxiliaries, negatives, questions, passive voice, conditionals and reported speech.",
    "Description and Linking: adjectives, adverbs, comparisons, prepositions, relative clauses and punctuation.",
    "Word Formation: common prefixes and suffixes with noun, adjective, verb and adverb patterns."
  );

  study.quiz.forEach((question) => {
    question.explanation = "Check the explanation of the rule and apply the same pattern to this example.";
  });
})();
