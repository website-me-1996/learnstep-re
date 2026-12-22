/**
 * curriculum/angular/builder_helper.cjs
 *
 * يحوّل المصدر الفعلي angular-course-data.js إلى العقد canonical لدروس Angular.
 * هذا الملف هو مكان تحسين الصياغة؛ لا يغيّر lesson.expected أو ترتيب الدروس.
 */

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { ANGULAR_RULES } = require("./rules_catalog.cjs");

const angularDataSrc = fs.readFileSync(path.join(__dirname, "..", "..", "angular-course-data.js"), "utf8");
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(angularDataSrc, ctx);

const RAW_COURSE = ctx.window.ANGULAR_COURSE_DATA;
const RAW_LESSONS = RAW_COURSE.lessons;
const STARTER_FILES = RAW_COURSE.starterFiles;
const MODULES = RAW_COURSE.modules;

function topicOf(lesson) {
  const identity = [lesson.id, lesson.title, lesson.phase, lesson.module].join(" ").toLowerCase();
  const text = [identity, lesson.concept, lesson.code].join(" ").toLowerCase();
  if (/phase-1-typescript|ng-ts-|typescript|tuple|interface/.test(identity)) return "typescript";
  if (/phase-7-capstone|capstone|مشروع التخرج|سينما النجوم/.test(identity)) return "capstone";
  if (/testing|vitest|اختبار|جودة|deployment|نشر/.test(identity)) return "testing";
  if (/phase-5-di-http/.test(identity)) return /http|network|fetch|interceptor|شبك/.test(identity) ? "http" : "di";
  if (/phase-6-routing-forms/.test(identity)) return /form|ngmodel|formcontrol|نموذج|إدخال/.test(identity) ? "forms" : "routing";
  if (/http|network|fetch|interceptor|شبك/.test(identity)) return "http";
  if (/routing|route|router|navigation|توجيه|مسار/.test(identity)) return "routing";
  if (/form|ngmodel|formcontrol|نموذج|إدخال/.test(identity)) return "forms";
  if (/inject|di|service|dependency|خدمة|حقن/.test(identity)) return "di";
  if (/@if|@for|@switch|@defer|template|قالب|تحكم/.test(identity)) return "templates";
  if (/signal|computed|effect|reactiv|إشارة|تفاعلي/.test(identity)) return "signals";
  if (/typescript|tuple|interface|type |enum|generic|class|array|مصفوف|نوع|واجهة/.test(text)) return "typescript";
  return "angular";
}

const TOPIC_LABELS = {
  typescript: "أنواع TypeScript وعقود البيانات",
  angular: "بنية Angular والمكوّنات",
  templates: "قوالب Angular والتحكم في العرض",
  signals: "Signals وإدارة الحالة التفاعلية",
  di: "الخدمات وحقن التبعيات DI",
  http: "HttpClient وتدفق بيانات الشبكة",
  routing: "التوجيه والتنقل بين الصفحات",
  forms: "النماذج الارتكاسية والتحقق من الإدخال",
  testing: "الاختبارات وجودة تطبيق Angular",
  capstone: "تركيب تطبيق السينما ومراجعته"
};

function cleanTitle(lesson) {
  return String(lesson.title || "هذا المفهوم").replace(/\s+/g, " ").trim();
}

function getSummaryForLesson(lesson, topic) {
  const title = cleanTitle(lesson);
  const summaries = {
    typescript: `يتعلم الدرس «${title}» كيف تضبط TypeScript شكل بيانات السينما قبل أن تنتقل إلى Angular، مع قاعدة نوعية واضحة ومثال صغير قابل للمراجعة.`,
    templates: `يشرح الدرس «${title}» كيف يقرأ قالب Angular البيانات ويقرر ما يظهر في DOM، مع صياغة قالب محددة يمكن تتبعها خطوة خطوة.`,
    signals: `يبني الدرس «${title}» حالة تفاعلية في Angular: تُقرأ القيمة، وتُحسب المشتقات، ثم يتحدث العرض عند تغير المصدر فقط.`,
    di: `يوضح الدرس «${title}» أين تعيش الخدمة وكيف يحصل المكوّن على تبعيتها دون إنشاء نسخة يدوية، مع فصل منطق التطبيق عن العرض.`,
    http: `يتتبع الدرس «${title}» رحلة طلب HTTP من إعداد العميل إلى وصول الاستجابة، مع نوع للبيانات وحدّ واضح لموضع المعالجة.`,
    routing: `يرتب الدرس «${title}» العلاقة بين العنوان والمسار والمكوّن، ويبين كيف تنتقل شاشة السينما دون إعادة تحميل الصفحة كاملة.`,
    forms: `يبني الدرس «${title}» نموذجًا typed يربط الحقول بقواعد تحقق صريحة، حتى يصل الطلب إلى التطبيق بعد فحص المدخلات.`,
    testing: `يحوّل الدرس «${title}» السلوك المتوقع إلى اختبار قصير قابل للتكرار، ثم يحدد ما الذي يعنيه نجاح الاختبار قبل البناء.`,
    capstone: `يجمع الدرس «${title}» أجزاء تطبيق السينما في تدفق واحد، ويربط الملفات والحالة والواجهة ومعيار القبول النهائي.`,
    angular: `يفكك الدرس «${title}» جزءًا واحدًا من بنية Angular إلى فكرة قابلة للفهم ثم إلى تعديل صغير يمكن التحقق منه.`
  };
  return summaries[topic];
}

function getConceptForLesson(lesson, topic) {
  const title = cleanTitle(lesson);
  const raw = String(lesson.concept || "").replace(/^ما السؤال العملي[^؟]*؟\s*/u, "").trim();
  const focus = TOPIC_LABELS[topic];
  return `${title} هو تطبيق عملي لموضوع ${focus}. ${raw || `نحدد هنا القاعدة الأساسية في «${title}»، ثم نربطها بملف ومثال من تطبيق السينما.`}`;
}

function getWhyUseForLesson(lesson, topic) {
  const title = cleanTitle(lesson);
  const reasons = {
    typescript: `تحتاج «${title}» كي يكتشف المترجم عدم توافق البيانات وأخطاء الأسماء قبل أن تصل إلى شاشة الحجز.`,
    templates: `تحتاج «${title}» كي يكون ظهور العناصر وتكرارها في واجهة السينما مقروءًا بدل الاعتماد على منطق مخفي داخل المكوّن.`,
    signals: `تحتاج «${title}» كي تملك الحالة مصدرًا واحدًا وتصل التغييرات إلى المواضع المتأثرة دون تحديثات يدوية متفرقة.`,
    di: `تحتاج «${title}» كي يبقى منطق الأفلام أو الحجز في خدمة قابلة لإعادة الاستخدام والاختبار، لا داخل كل مكوّن.`,
    http: `تحتاج «${title}» كي تتعامل مع بيانات الخادم ونوع الاستجابة والأخطاء في مكان محدد يمكن صيانته.`,
    routing: `تحتاج «${title}» كي يصبح لكل شاشة عنوان ومسار واضحان، وتُحمّل الأجزاء الثقيلة عند الحاجة فقط.`,
    forms: `تحتاج «${title}» كي تمنع البيانات الناقصة أو غير الصالحة قبل بناء طلب الحجز.`,
    testing: `تحتاج «${title}» كي تثبت أن السلوك المهم لا يتغير عند تعديل بقية تطبيق السينما.`,
    capstone: `تحتاج «${title}» كي تراجع تدفق التطبيق كاملًا وتعرف أن كل جزء مرتبط بمعيار قبول قابل للفحص.`,
    angular: `تحتاج «${title}» كي تفهم مسؤولية الجزء الذي تعدله وتبقي بقية تطبيق السينما مستقرة.`
  };
  return reasons[topic];
}

function getBrowserMechanicsForLesson(lesson, topic) {
  const title = cleanTitle(lesson);
  const mechanics = {
    typescript: `يفحص TypeScript الملف ${lesson.file || "المستهدف"} أثناء البناء، ثم يزيل الأنواع ويحوّل الشيفرة إلى JavaScript ينفذه المتصفح؛ لا توجد واجهة runtime للنوع نفسه.`,
    templates: `يحوّل مترجم Angular قالب «${title}» إلى تعليمات إنشاء وتحديث DOM؛ وعند تغير القيمة يعيد فحص العقد المرتبطة بها فقط.`,
    signals: `تسجل Angular أثناء قراءة Signal المواضع التي تعتمد عليها؛ وعند set أو update تُجدول تلك المواضع لتعيد قراءة القيمة وتحديث DOM.`,
    di: `يبني Angular شجرة مزودين، ثم تحل inject() الخدمة من السياق الأقرب عند إنشاء المكوّن؛ لذلك لا ينشئ القالب الخدمة بنفسه.`,
    http: `ينشئ HttpClient طلبًا غير متزامنًا عبر Fetch/XHR ويعيد Observable؛ تصل الاستجابة لاحقًا، ثم يحولها الكود إلى حالة تعرضها الواجهة.`,
    routing: `يستمع Router لتغير العنوان عبر History API، ويطابق المسار ثم ينشئ المكوّن أو يحمله كسولًا داخل منفذ router-outlet.`,
    forms: `تحدّث عناصر التحكم قيمة النموذج وحالته، ثم تشغل validators وتحدّث valid وerrors قبل أن يقرر التطبيق السماح بالإرسال.`,
    testing: `يشغّل Vitest الشيفرة في بيئة اختبار معزولة، ويفحص assertions دون فتح متصفح إنتاجي؛ نجاح الاختبار يعني أن السلوك المحدد ما زال ثابتًا.`,
    capstone: `تتعاون ملفات المشروع في المتصفح: يقرأ المكوّن الحالة، يعرض القالب DOM، وتعيد الأحداث أو الطلبات الحالة إلى المتجر أو الخدمة.`,
    angular: `يترجم Angular المكوّن والقالب إلى JavaScript، ثم يربط الأحداث والبيانات بعقد DOM المناسبة أثناء تشغيل الصفحة.`
  };
  return mechanics[topic];
}

function getBreakdownForLesson(lesson, topic) {
  const rawParts = String(lesson.flow || "").split(/⟶|->/).map((part) => part.trim()).filter(Boolean);
  if (rawParts.length >= 3) return rawParts.map((part, index) => `الخطوة ${index + 1}: ${part}`);
  const maps = {
    typescript: ["تحديد العقد والنوع", "فحص القيمة أو البنية", "استخدام البيانات بأمان"],
    templates: ["قراءة القيمة في القالب", "تطبيق الشرط أو التكرار", "مراجعة DOM الناتج"],
    signals: ["إنشاء الحالة المصدر", "اشتقاق أو تحديث القيمة", "ملاحظة التحديث التفاعلي"],
    di: ["تعريف المزود", "حقن الخدمة في المكوّن", "استدعاء السلوك من الواجهة"],
    http: ["تجهيز العميل والنوع", "إرسال الطلب ومعالجة الاستجابة", "عرض النجاح أو الخطأ"],
    routing: ["تعريف المسار", "مطابقة العنوان", "تحميل المكوّن وعرضه"],
    forms: ["تعريف الضوابط", "ربط الحقول والتحقق", "قبول الإرسال الصالح"],
    testing: ["تحديد السلوك المتوقع", "تشغيل assertion", "قراءة نتيجة الاختبار"],
    capstone: ["تجميع الملفات", "تمرير الحالة والأحداث", "فحص تدفق الحجز النهائي"]
  };
  return (maps[topic] || ["تحديد الفكرة", "تنفيذ التدفق", "فحص النتيجة"]).map((part, index) => `الخطوة ${index + 1}: ${part}`);
}

function summarizeAngularTarget(stepTarget) {
  const s = String(stepTarget || "").trim();
  const lineCount = s ? s.split(/\r?\n/).length : 1;
  if (/@for\b/.test(s)) return "حلقة @for ومعرّف track";
  if (/@if\b/.test(s)) return "شرط @if في القالب";
  if (/@defer\b/.test(s)) return "كتلة التحميل المؤجل @defer";
  if (/signal\(|computed\(|effect\(/.test(s)) return "دالة الإشارة التفاعلية (Signals)";
  if (/inject\(|HttpClient|provideHttpClient/.test(s)) return "دالة الحقن أو عميل الشبكة";
  if (/input\(|output\(|model\(/.test(s)) return "مدخلات ومخرجات المكوّن الحديثة";
  if (/FormGroup|FormControl|Validators/.test(s)) return "حقول وضوابط النموذج";
  if (/\{\{.*\}\}/.test(s)) return "ربط القيمة داخل القالب {{ ... }}";
  if (/interface\b|type\b|enum\b/.test(s)) return "تعريف النوع في TypeScript";
  return lineCount > 1 ? `بنية من ${lineCount} أسطر` : "السطر المستهدف في الخطوة";
}

function buildHints(stepTarget, fileName, stepTitle, type) {
  const target = stepTarget || "التعديل المحدد";
  const location = fileName || "الملف المحدد";
  const cue = type === "observe"
    ? `اقرأ «${stepTitle}» في ${location} وتتبع أثر ${summarizeAngularTarget(target)} دون كتابة أو تشغيل.`
    : type === "quiz"
      ? `ارجع إلى فكرة «${stepTitle}» وحدد القاعدة التي تفسر السؤال قبل اختيار الإجابة.`
      : `ركّز في ${location} على ${summarizeAngularTarget(target)} قبل تغيير السطر المطلوب.`;
  const rule = type === "observe"
    ? `ما العلاقة بين الفكرة ومخطط التدفق في «${stepTitle}»؟ اشرحها ذهنيًا دون تعديل الملف؟`
    : type === "quiz"
      ? `أي قاعدة من الدرس تبرر اختيارك في هذا السؤال؟`
      : `هل طابقت اسم الملف والرمز المطلوب وشروط القبول في ${location}؟`;
  const action = type === "observe"
    ? `لخّص مسار البيانات من البداية إلى النتيجة في «${stepTitle}»، ولا تنفذ مهمة عملية في هذه الخطوة.`
    : type === "quiz"
      ? `قارن الخيارات بمثال الدرس، ثم اختر العبارة التي تفسر النتيجة الفعلية.`
      : `عدّل ${location} في الموضع المناسب، ثم استخدم زر «تحقق من الكود واحفظ» لمراجعة شروط القبول.`;
  const reveal = stepTarget
    ? type === "observe"
      ? `المطلوب في القراءة هو فهم التدفق فقط؛ المقطع المرجعي المرتبط بالدرس هو: ${stepTarget}`
      : `الحل الكامل في ${location}: ${stepTarget}`
    : `راجع الشرح واعتمد الصياغة الكاملة للخطوة.`;
  return [cue, rule, action, reveal];
}

function errorRulesFor(type) {
  if (type === "observe" || type === "quiz") return [ANGULAR_RULES.unclosedBrace];
  return [ANGULAR_RULES.unclosedBrace, ANGULAR_RULES.unclosedInterpolation, ANGULAR_RULES.forLoopMissingTrack];
}

function buildBugRepairForLesson(lesson, order) {
  const options = [
    `القاعدة الأساسية في «${cleanTitle(lesson)}» هي استخدام ${summarizeAngularTarget(lesson.expected || lesson.code)} كما يطلب الدرس.`,
    "تغيير اسم الملف وحده يكفي حتى لو بقيت الصياغة البرمجية كما هي.",
    "يمكن للمتصفح تجاهل خطأ المترجم لأن TypeScript لا يؤثر في Angular.",
    "يجب حذف المقطع المطلوب كي ينجح فحص الدرس تلقائيًا."
  ];
  const correctOptionIndex = order % options.length;
  [options[0], options[correctOptionIndex]] = [options[correctOptionIndex], options[0]];
  const targetCode = String(lesson.expected || lesson.code || "export const value = true;").trim();
  const brokenCode = targetCode.includes("'") ? targetCode.replace(/'([^']+)'/, "$1") : `// خطأ مقصود في ${cleanTitle(lesson)}\n${targetCode.replace(/;$/, "")}`;
  return {
    brokenCode,
    fixedCode: targetCode,
    question: `أي إصلاح يعيد كود «${cleanTitle(lesson)}» إلى الصياغة التي يطلبها الدرس؟`,
    explanation: `يرتبط الإصلاح بمفهوم الدرس نفسه: يجب أن تبقى الصياغة والملف والأنواع متوافقة مع معيار القبول، لا أن نكتفي بتغيير شكلي.`,
    options,
    correctOptionIndex
  };
}

function transformToCanonicalLesson(rawLesson, index) {
  const targetSolution = String(rawLesson.expected || rawLesson.code || "").trim();
  const lessonTitle = cleanTitle(rawLesson);
  const topic = topicOf(rawLesson);
  const lessonFile = rawLesson.file || "المشروع";
  const steps = (rawLesson.steps || []).map((step, sIdx) => {
    const type = step.type || (sIdx < 2 ? "observe" : sIdx === 2 ? "build" : sIdx === 3 ? "edit" : "quiz");
    const stepTarget = String(step.expected || step.code || (type === "build" ? targetSolution : "")).trim();
    const fileName = step.file || lessonFile;
    const isReading = type === "observe";
    const isQuiz = type === "quiz";
    const objective = isReading
      ? `فهم ${TOPIC_LABELS[topic]} عبر قراءة «${step.title || lessonTitle}» ومخطط تدفقه.`
      : isQuiz
        ? `استرجاع قاعدة «${lessonTitle}» بالإجابة عن سؤال مرتبط بالدرس.`
        : `تطبيق ${TOPIC_LABELS[topic]} في ${fileName} وفق معيار قبول واضح.`;
    const instruction = isReading
      ? `${step.explanation || step.task || "اقرأ الفكرة."} لا تكتب ولا تشغّل كودًا في هذه الخطوة.`
      : isQuiz
        ? (step.question || step.task || `ما القاعدة الأساسية في «${lessonTitle}»؟`)
        : `${step.task || step.explanation || `عدّل ${fileName}.`} استخدم زر «تحقق من الكود واحفظ» بعد التعديل؛ معيار القبول أن يطابق المقطع المطلوب الملف والدرس.`;
    const base = {
      ...step,
      id: step.id || `step-${sIdx + 1}`,
      title: step.title || `خطوة ${sIdx + 1}`,
      type,
      objective,
      instruction,
      benefit: step.benefit || `أصبحت قادرًا على ربط ${TOPIC_LABELS[topic]} بتطبيق السينما.`,
      errorRules: errorRulesFor(type),
      hints: buildHints(stepTarget, fileName, step.title || lessonTitle, type)
    };
    if (isQuiz) {
      const sourceOptions = Array.isArray(step.options) && step.options.length >= 2 ? [...step.options] : [
        `تطبيق قاعدة «${lessonTitle}» كما يوضحها الدرس`,
        "تجاهل نوع البيانات والملف المطلوب",
        "تغيير النص المعروض فقط دون تعديل المصدر"
      ];
      const sourceCorrect = Number.isInteger(step.correct) ? step.correct : 0;
      const correctOption = sourceOptions[sourceCorrect] || sourceOptions[0];
      const wanted = index % sourceOptions.length;
      const rest = sourceOptions.filter((_, optionIndex) => optionIndex !== sourceCorrect);
      base.options = [];
      for (let optionIndex = 0; optionIndex < sourceOptions.length; optionIndex++) {
        base.options[optionIndex] = optionIndex === wanted ? correctOption : rest.shift();
      }
      base.correct = wanted;
      base.question = step.question || step.task || `ما القاعدة التي يطبقها درس «${lessonTitle}»؟`;
      base.task = base.question;
    }
    return base;
  });

  return {
    ...rawLesson,
    id: rawLesson.id,
    legacyId: rawLesson.id,
    title: rawLesson.title,
    skill: rawLesson.phase || rawLesson.module || "Angular 22 Modern Engineering",
    order: index,
    summary: getSummaryForLesson(rawLesson, topic),
    concept: getConceptForLesson(rawLesson, topic),
    whyUse: getWhyUseForLesson(rawLesson, topic),
    browserMechanics: getBrowserMechanicsForLesson(rawLesson, topic),
    documentationUrl: rawLesson.reference || "https://angular.dev",
    code: rawLesson.code || rawLesson.expected || "// Angular Code",
    breakdown: getBreakdownForLesson(rawLesson, topic),
    steps,
    bugRepair: buildBugRepairForLesson(rawLesson, index)
  };
}

module.exports = { RAW_COURSE, RAW_LESSONS, STARTER_FILES, MODULES, transformToCanonicalLesson };
