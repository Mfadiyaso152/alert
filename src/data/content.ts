import {
  CampaignItem,
  QuizQuestion,
  SafetyGuideGroup,
  ShareMessage,
} from '../types/alert';

export const UI_COPY = {
  seo: {
    ar: {
      title: 'ALERT — مبادرة التوعية بالسلامة المرورية | كن يقظاً، فقد تنقذ حياة',
      description:
        'مبادرة ALERT المجتمعية للتوعية بالسلامة المرورية وتشجيع القيادة المسؤولة والحد من المشتتات.',
    },
    en: {
      title: 'ALERT — Road Safety Awareness Initiative | Stay Alert. Save Lives.',
      description:
        'Independent community road safety initiative promoting awareness, attentiveness, and responsible road behavior.',
    },
  },
  nav: {
    home: { ar: 'الرئيسية', en: 'Home' },
    about: { ar: 'عن المبادرة', en: 'About' },
    campaigns: { ar: 'الحملات', en: 'Campaigns' },
    quiz: { ar: 'اختبر وعيك', en: 'Awareness Quiz' },
    guide: { ar: 'دليل السلامة', en: 'Safety Guide' },
    getInvolved: { ar: 'شارك معنا', en: 'Get Involved' },
    switchLabel: { ar: 'English', en: 'العربية' },
    menuOpen: { ar: 'فتح القائمة', en: 'Open menu' },
    menuClose: { ar: 'إغلاق القائمة', en: 'Close menu' },
  },
  hero: {
    kicker: {
      ar: 'مبادرة مجتمعية للتوعية بالسلامة المرورية',
      en: 'Community Road Safety Awareness Initiative',
    },
    headline: {
      ar: 'كن واعياً، كن ALERT',
      en: 'Be Aware. Stay ALERT.',
    },
    supporting: {
      ar: 'الوعي قرار، والانتباه مسؤولية. معاً نصنع طرقاً أكثر أماناً.',
      en: 'Awareness is a choice, and attention is a responsibility. Together we create safer roads.',
    },
    primaryCta: {
      ar: 'اكتشف المبادرة',
      en: 'Explore the Initiative',
    },
    secondaryCta: {
      ar: 'اختبر وعيك',
      en: 'Test Your Awareness',
    },
    centralMessageAr: 'كن يقظاً، فقد تنقذ حياة.',
    centralMessageEn: 'STAY ALERT. SAVE LIVES.',
    pillarsLabel: {
      ar: 'الركائز الأربع للمبادرة',
      en: 'Four Core Principles',
    },
    pillars: [
      { ar: 'الوعي', en: 'Awareness' },
      { ar: 'اليقظة', en: 'Alertness' },
      { ar: 'الانتباه', en: 'Attention' },
      { ar: 'المسؤولية', en: 'Responsibility' },
    ],
    visualCaption: {
      ar: 'رسم توضيحي لمجال الرؤية ومسافة الانتباه الآمنة على الطريق',
      en: 'Editorial diagram illustrating active visual scanning and safe braking space',
    },
  },
  about: {
    kicker: { ar: 'عن مبادرة ALERT', en: 'About ALERT' },
    heading: {
      ar: 'ثقافة طريق تبدأ بالقرار الشخصي والانتباه المستمر',
      en: 'A Road Culture Built on Personal Choice and Steady Attention',
    },
    intro: {
      ar: 'ALERT هي مبادرة توعوية مجتمعية مستقلة تهدف إلى ترسيخ قيمة الانتباه واليقظة في كل رحلة، وتذكير كل مستخدم للطريق — سائقاً كان أم راكباً أم ماشياً — بأن ثانية واحدة من الإهمال قد تغيّر حياة كاملة.',
      en: 'ALERT is an independent community awareness initiative dedicated to cultivating attentiveness on every journey, reminding every road user—driver, passenger, and pedestrian alike—that a single moment of distraction carries lasting consequences.',
    },
    visionTitle: { ar: 'الرؤية', en: 'Our Vision' },
    visionBody: {
      ar: 'مجتمع يتعامل مع الطريق بوصفه مساحة مشتركة تحكمها اليقظة والاحترام المتبادل، حيث يصبح السلوك الآمن عادة يومية تلقائية للجميع.',
      en: 'A community that treats the road as a shared civic space governed by alertness and mutual respect, where safe habits become second nature for every generation.',
    },
    missionTitle: { ar: 'الرسالة', en: 'Our Mission' },
    missionBody: {
      ar: 'تقديم محتوى تثقيفي عملي وواضح باللغتين العربية والإنجليزية يشجّع على القيادة الواعية، ويواجه المشتتات اليومية بأسلوب مباشر ومسؤول.',
      en: 'Delivering clear, practical bilingual education that encourages mindful driving, challenges everyday distractions, and equips young people and families with actionable safety habits.',
    },
    goalsHeading: { ar: 'أهداف المبادرة', en: 'Initiative Goals' },
    goals: [
      {
        number: '01',
        title: {
          ar: 'تعزيز الوعي والسلوك المسؤول',
          en: 'Promote awareness and responsible behavior',
        },
        description: {
          ar: 'ترسيخ قناعة أن السلامة تبدأ من قرار الفرد قبل إدارة المحرك أو عبور الطريق.',
          en: 'Reinforcing the understanding that road safety starts with an individual decision before the journey begins.',
        },
      },
      {
        number: '02',
        title: {
          ar: 'تشجيع ممارسات القيادة الآمنة',
          en: 'Encourage safe driving practices',
        },
        description: {
          ar: 'نشر قواعد عملية حول السرعة المناسبة، ومسافة الأمان، واستخدام حزام الأمان في كل مقعد.',
          en: 'Sharing practical standards around appropriate speed, safe following distances, and consistent seat belt use in every seat.',
        },
      },
      {
        number: '03',
        title: {
          ar: 'الحد من المشتتات الخطرة',
          en: 'Reduce dangerous distractions',
        },
        description: {
          ar: 'التوعية بمخاطر الانشغال بالهاتف أو أي نشاط يصرف البصر والذهن عن مسار الطريق.',
          en: 'Raising awareness about phone use and visual, manual, or cognitive distractions that take focus away from the road.',
        },
      },
      {
        number: '04',
        title: {
          ar: 'تثقيف الشباب حول السلامة المرورية',
          en: 'Educate young people about road safety',
        },
        description: {
          ar: 'تقديم رسائل حديثة واختبارات تفاعلية قريبة من الشباب وتصلح لجميع الفئات العمرية.',
          en: 'Offering clear, accessible educational materials and interactive checks tailored for youth while remaining valuable for all ages.',
        },
      },
      {
        number: '05',
        title: {
          ar: 'بناء مجتمع يتحمل مسؤولية سلامته',
          en: 'Build a community that takes responsibility for its safety',
        },
        description: {
          ar: 'تشجيع الأسر والأصدقاء على التذكير الإيجابي المتبادل وجعل الحرص قيمة مجتمعية مشتركة.',
          en: 'Encouraging families and peers to remind one another constructively and turn everyday attentiveness into a shared norm.',
        },
      },
    ],
    independenceNote: {
      ar: 'ملاحظة: ALERT مبادرة توعوية مجتمعية مستقلة، ولا تمثّل أي جهة حكومية أو رسمية ولا تدّعي أي اعتماد رسمي.',
      en: 'Note: ALERT is an independent community awareness initiative. It is not affiliated with, endorsed by, or representing any official government agency.',
    },
  },
  campaigns: {
    kicker: { ar: 'حملات التوعية', en: 'Awareness Campaigns' },
    heading: {
      ar: 'سبع رسائل أساسية لحماية الأرواح على الطريق',
      en: 'Seven Essential Campaigns for Safer Everyday Journeys',
    },
    subtitle: {
      ar: 'تتناول كل حملة سلوكاً يومياً شائعاً على الطريق، وتقدّم شرحاً موجزاً ونصيحة عملية قابلة للتطبيق فوراً.',
      en: 'Each campaign addresses a common real-world road habit with a concise explanation and an immediately actionable safety practice.',
    },
    filters: {
      all: { ar: 'جميع الحملات (7)', en: 'All Campaigns (7)' },
      focus: { ar: 'التركيز والانتباه', en: 'Focus & Alertness' },
      motion: { ar: 'السرعة والمسافة', en: 'Speed & Distance' },
      shared: { ar: 'الحماية والمشاة', en: 'Protection & Shared Road' },
    },
    tipLabel: { ar: 'نصيحة عملية', en: 'Practical Safety Tip' },
    posterAction: { ar: 'تحميل الملصق', en: 'Get Poster' },
  },
  quiz: {
    kicker: { ar: 'اختبر وعيك المروري', en: 'Interactive Awareness Quiz' },
    heading: {
      ar: 'كم تبلغ جاهزيتك لاتخاذ القرار الصحيح على الطريق؟',
      en: 'How Ready Are You to Make the Safe Call on the Road?',
    },
    subtitle: {
      ar: 'أجب عن 10 أسئلة واقعية حول السلامة المرورية واحصل على شرح فوري بعد كل إجابة.',
      en: 'Answer 10 realistic road safety questions, one at a time, with instant feedback and clear explanations.',
    },
    questionCounter: { ar: 'السؤال', en: 'Question' },
    of: { ar: 'من', en: 'of' },
    correctBadge: { ar: 'إجابة صحيحة', en: 'Correct Answer' },
    incorrectBadge: { ar: 'إجابة غير دقيقة', en: 'Needs Attention' },
    explanationTitle: { ar: 'التفسير التوعوي', en: 'Why This Matters' },
    nextQuestion: { ar: 'السؤال التالي', en: 'Next Question' },
    seeResults: { ar: 'عرض النتيجة النهائية', en: 'View Final Results' },
    resultsTitle: { ar: 'نتيجة اختبار الوعي', en: 'Your Awareness Score' },
    scoreLabel: { ar: 'النتيجة', en: 'Score' },
    percentageLabel: { ar: 'النسبة المئوية', en: 'Percentage' },
    restartButton: { ar: 'إعادة الاختبار', en: 'Restart Quiz' },
    reviewToggleShow: { ar: 'مراجعة الإجابات الصحيحة', en: 'Review Correct Answers' },
    reviewToggleHide: { ar: 'إخفاء المراجعة', en: 'Hide Review' },
    yourAnswerLabel: { ar: 'إجابتك', en: 'Your answer' },
    correctAnswerLabel: { ar: 'الإجابة الصحيحة', en: 'Correct answer' },
    feedbackTiers: {
      high: {
        title: { ar: 'وعي متقدم ويقظة عالية', en: 'Strong Awareness & Vigilance' },
        body: {
          ar: 'تُظهر إجاباتك فهماً ممتازاً لقواعد السلامة وتقدير المخاطر. استمر في تطبيق هذه العادات ومشاركتها مع من حولك.',
          en: 'Your answers reflect a strong grasp of road safety habits and risk anticipation. Keep practicing them and sharing them with those around you.',
        },
      },
      mid: {
        title: { ar: 'وعي جيد مع نقاط تستحق التركيز', en: 'Solid Foundation With Room to Sharpen' },
        body: {
          ar: 'لديك أساس جيد في السلامة المرورية، لكن بعض المواقف الدقيقة — مثل مسافة الأمان أو المشتتات اللحظية — تستحق مزيداً من الانتباه.',
          en: 'You have a solid grounding in road safety, though a few nuanced habits—such as braking space or brief distractions—deserve closer attention.',
        },
      },
      low: {
        title: { ar: 'فرصة مهمة لتعزيز عادات السلامة', en: 'An Important Opportunity to Strengthen Habits' },
        body: {
          ar: 'مراجعة دليل السلامة والحملات التوعوية ستساعدك على اكتشاف مخاطر شائعة يغفل عنها الكثيرون. أعد الاختبار بعد الاطلاع عليها.',
          en: 'Reviewing the Safety Guide and Campaigns will help highlight common everyday risks. Try retaking the quiz once you explore them.',
        },
      },
    },
  },
  guide: {
    kicker: { ar: 'دليل السلامة المرورية', en: 'Road Safety Guide' },
    heading: {
      ar: 'إرشادات عملية لكل مستخدم للطريق',
      en: 'Practical Habits for Every Role on the Road',
    },
    subtitle: {
      ar: 'السلامة المرورية منظومة متكاملة يتقاسمها السائق والراكب والماشي. اختر الفئة للاطلاع على أبرز القواعد اليومية.',
      en: 'Road safety is a shared effort across drivers, passengers, and pedestrians. Select a role to review practical everyday guidelines.',
    },
  },
  getInvolved: {
    kicker: { ar: 'شارك في المبادرة', en: 'Get Involved' },
    heading: {
      ar: 'انقل رسالة الوعي من الشاشة إلى محيطك',
      en: 'Carry the Message Beyond the Screen',
    },
    subtitle: {
      ar: 'يمكنك المساهمة في نشر ثقافة الانتباه عبر مشاركة الرسائل التوعوية مع من حولك.',
      en: 'Contribute to safer roads by sharing awareness messages with those around you.',
    },
    shareTitle: { ar: 'مشاركة رسائل التوعية', en: 'Share Awareness Messages' },
    shareSubtitle: {
      ar: 'اختر رسالة وانسخها أو شاركها مباشرة مع عائلتك وأصدقائك.',
      en: 'Copy or share a ready-to-post reminder with your family, classmates, or community.',
    },
    copyBtn: { ar: 'نسخ الرسالة', en: 'Copy Message' },
    copiedBtn: { ar: 'تم النسخ', en: 'Copied' },
    shareBtn: { ar: 'مشاركة', en: 'Share' },
    postersTitle: { ar: 'تحميل ملصقات الحملات', en: 'Download Campaign Posters' },
    postersSubtitle: {
      ar: 'اختر حملة وحمّل ملصقاً عالي الدقة بالهوية الرسمية لمبادرة ALERT للطباعة أو النشر الرقمي.',
      en: 'Select a campaign and download a high-resolution PNG poster featuring the official ALERT brand identity.',
    },
    posterLangLabel: { ar: 'لغة الملصق', en: 'Poster Language' },
    downloadPosterBtn: { ar: 'تحميل الملصق (PNG)', en: 'Download Poster (PNG)' },
    downloadingBtn: { ar: 'جاري التجهيز...', en: 'Preparing...' },
    formSectionTitle: { ar: 'تواصل معنا أو اقترح موضوعاً', en: 'Contact or Suggest a Topic' },
    formSectionSubtitle: {
      ar: 'نرحب بأفكاركم لمواضيع توعوية جديدة أو استفساراتكم حول المبادرة.',
      en: 'We welcome ideas for upcoming awareness topics and questions about the initiative.',
    },
    tabContact: { ar: 'رسالة تواصل', en: 'Contact Initiative' },
    tabSuggest: { ar: 'اقتراح موضوع توعوي', en: 'Suggest a Topic' },
    fields: {
      name: { ar: 'الاسم الكامل', en: 'Full Name' },
      namePlaceholder: { ar: 'أدخل اسمك', en: 'Enter your name' },
      email: { ar: 'البريد الإلكتروني', en: 'Email Address' },
      emailPlaceholder: { ar: 'name@example.com', en: 'name@example.com' },
      topicTitle: { ar: 'عنوان الموضوع المقترح', en: 'Suggested Topic Title' },
      topicTitlePlaceholder: { ar: 'مثال: السلامة قرب المدارس', en: 'e.g., Safety around school zones' },
      audience: { ar: 'الفئة المستهدفة', en: 'Target Audience' },
      audiences: {
        general: { ar: 'عموم مستخدمي الطريق', en: 'All Road Users' },
        youth: { ar: 'السائقون الشباب', en: 'Young Drivers' },
        families: { ar: 'الأسر والأطفال', en: 'Families & Children' },
        pedestrians: { ar: 'المشاة والدراجون', en: 'Pedestrians & Cyclists' },
      },
      message: { ar: 'التفاصيل أو الرسالة', en: 'Message or Details' },
      messagePlaceholder: {
        ar: 'اكتب رسالتك أو تفاصيل الفكرة التوعوية هنا...',
        en: 'Write your message or awareness topic details here...',
      },
      submitContact: { ar: 'إرسال الرسالة', en: 'Send Message' },
      submitSuggest: { ar: 'إرسال الاقتراح', en: 'Submit Suggestion' },
      submitting: { ar: 'جاري الإرسال...', en: 'Sending...' },
    },
    validation: {
      nameRequired: { ar: 'يرجى إدخال الاسم (حرفان على الأقل).', en: 'Please enter your name (at least 2 characters).' },
      emailInvalid: { ar: 'يرجى إدخال بريد إلكتروني صحيح.', en: 'Please enter a valid email address.' },
      topicRequired: { ar: 'يرجى كتابة عنوان الموضوع المقترح.', en: 'Please provide a suggested topic title.' },
      messageShort: { ar: 'يرجى كتابة رسالة لا تقل عن 15 حرفاً.', en: 'Please enter a message of at least 15 characters.' },
    },
    backendFeedback: {
      sentTitle: { ar: 'تم استلام رسالتك بنجاح', en: 'Message Received' },
      sentBody: {
        ar: 'شكراً لتواصلك مع مبادرة ALERT. تم إرسال رسالتك إلى خادم الاستقبال المهيأ.',
        en: 'Thank you for reaching out to ALERT. Your submission was delivered to the configured endpoint.',
      },
      errorTitle: { ar: 'تعذّر إرسال الرسالة', en: 'Unable to Send Message' },
      errorBody: {
        ar: 'حدث خطأ أثناء الاتصال بخادم الاستقبال. يمكنك نسخ الرسالة أو فتح تطبيق البريد الإلكتروني كبديل مباشر.',
        en: 'An error occurred while reaching the submission server. You can copy your formatted message or open your email app instead.',
      },
      noBackendTitle: {
        ar: 'لم يتم ربط خادم استقبال للرسائل في هذه النسخة',
        en: 'No Backend Submission Server Is Configured',
      },
      noBackendBody: {
        ar: 'تم التحقق من صحة بياناتك بنجاح، ولأن هذا الموقع يعمل كنسخة ثابتة دون خادم خلفي مهيأ (VITE_CONTACT_ENDPOINT)، لن ندّعي إرسال الرسالة تلقائياً. يمكنك نسخ رسالتك المنسّقة أو فتحها في تطبيق البريد فوراً.',
        en: 'Your form inputs are validated and ready. Because this deployment runs as a static site without a configured submission endpoint (VITE_CONTACT_ENDPOINT), this form does not pretend your message was sent. Use the options below to copy your formatted message or open it in your email app.',
      },
      copyFormatted: { ar: 'نسخ الرسالة المنسّقة', en: 'Copy Formatted Message' },
      openEmailApp: { ar: 'فتح تطبيق البريد الإلكتروني', en: 'Open in Email App' },
      resetForm: { ar: 'تعديل الرسالة', en: 'Edit Form' },
    },
  },
  footer: {
    taglineAr: 'كن يقظاً، فقد تنقذ حياة.',
    taglineEn: 'STAY ALERT. SAVE LIVES.',
    description: {
      ar: 'مبادرة توعوية مجتمعية مستقلة تعزز الانتباه والقيادة المسؤولة وسلامة الجميع على الطريق.',
      en: 'An independent community awareness initiative promoting attentiveness, safe driving, and shared responsibility on the road.',
    },
    linksHeading: { ar: 'أقسام الموقع', en: 'Navigation' },
    noteHeading: { ar: 'استقلالية المبادرة', en: 'Initiative Scope' },
    noteBody: {
      ar: 'ALERT مبادرة مجتمعية تعليمية غير تابعة لأي جهة حكومية. المحتوى لغرض التوعية العامة ولا يغني عن الأنظمة المرورية المحلية.',
      en: 'ALERT is an independent educational community initiative not affiliated with any government authority. Content supports general safety awareness alongside local traffic laws.',
    },
    copyright: {
      ar: 'مبادرة ALERT للتوعية بالسلامة المرورية',
      en: 'ALERT Road Safety Awareness Initiative',
    },
  },
};

export const CAMPAIGNS: CampaignItem[] = [
  {
    id: 'distracted-driving',
    number: '01',
    category: 'focus',
    categoryLabel: { ar: 'التركيز والانتباه', en: 'Focus & Alertness' },
    title: { ar: 'القيادة المشتتة', en: 'Distracted Driving' },
    headline: {
      ar: 'ثانية واحدة خارج الطريق تكفي لوقوع الخطر',
      en: 'One Second Off the Road Is All It Takes',
    },
    explanation: {
      ar: 'تشتّت الانتباه لا يقتصر على النظر بعيداً عن الطريق؛ بل يشمل الأكل، وضبط الشاشة، أو الانغماس في نقاش حاد يصرف ذهن السائق عن متغيرات السير المفاجئة.',
      en: 'Distraction goes beyond looking away from the asphalt. Adjusting infotainment screens, eating, or intense conversations pull visual, manual, and mental focus away from sudden hazards.',
    },
    safetyTip: {
      ar: 'اضبط نظام الملاحة والصوت والمقاعد قبل الانطلاق، وأجّل أي نشاط غير ضروري حتى تتوقف في مكان آمن.',
      en: 'Set navigation, mirrors, and audio before shifting into drive, and postpone any non-driving task until you are safely parked.',
    },
    posterTagline: {
      ar: 'العين على الطريق، والذهن حاضر.',
      en: 'Eyes on the road. Mind in the moment.',
    },
  },
  {
    id: 'speeding',
    number: '02',
    category: 'motion',
    categoryLabel: { ar: 'السرعة والمسافة', en: 'Speed & Distance' },
    title: { ar: 'السرعة الزائدة', en: 'Speeding' },
    headline: {
      ar: 'السرعة تقلّص زمن الاستجابة وتضاعف مسافة التوقف',
      en: 'Higher Speed Shrinks Reaction Time and Multiplies Stopping Distance',
    },
    explanation: {
      ar: 'الالتزام بالحد الأقصى للسرعة لا يعني أنه آمن في كل الظروف؛ فالمطر والازدحام وتقاطعات الأحياء السكنية تتطلب سرعة أبطأ تمنحك هامشاً كافياً للتوقف.',
      en: 'Posted speed limits represent a maximum for ideal conditions, not a target. Rain, congestion, and residential streets require lower speeds so your vehicle can stop before a hazard.',
    },
    safetyTip: {
      ar: 'انطلق قبل موعدك بعشر دقائق لتتجنب التسرع، واضبط سرعتك بما يتناسب مع الرؤية وحالة الطريق.',
      en: 'Leave ten minutes earlier so urgency never dictates your pace, and match your speed to visibility and road surface conditions.',
    },
    posterTagline: {
      ar: 'وصولك متأخراً دقائق أفضل من ألّا تصل.',
      en: 'Arriving minutes later is worth a lifetime.',
    },
  },
  {
    id: 'seat-belt',
    number: '03',
    category: 'shared',
    categoryLabel: { ar: 'الحماية والمشاة', en: 'Protection & Shared Road' },
    title: { ar: 'أهمية حزام الأمان', en: 'Seat Belt Importance' },
    headline: {
      ar: 'خط الدفاع الأول لكل راكب في كل رحلة',
      en: 'The First Line of Protection in Every Seat, Every Trip',
    },
    explanation: {
      ar: 'حزام الأمان يثبّت الجسم في موضع الحماية ويمنع الارتطام داخل المقصورة أو الاندفاع خارجها عند التوقف المفاجئ، وهو ضروري في المقاعد الخلفية تماماً كالأمامية.',
      en: 'A properly fastened seat belt keeps occupants secured inside the vehicle’s protective zone during sudden stops or impacts—and rear passengers need it just as much as front occupants.',
    },
    safetyTip: {
      ar: 'لا تبدأ بالتحرك قبل تأكدك من ربط حزام الأمان لجميع الركاب، مع استخدام مقاعد الأطفال المناسبة لأعمارهم.',
      en: 'Make a firm rule before moving: every person in the front and back buckles up, and children ride in age-appropriate safety seats.',
    },
    posterTagline: {
      ar: 'ثانيتان لربط الحزام تحميان عمراً كاملاً.',
      en: 'Two seconds to buckle up protects every mile ahead.',
    },
  },
  {
    id: 'following-distance',
    number: '04',
    category: 'motion',
    categoryLabel: { ar: 'السرعة والمسافة', en: 'Speed & Distance' },
    title: { ar: 'مسافة الأمان', en: 'Safe Following Distance' },
    headline: {
      ar: 'امنح نفسك مساحة للرؤية والقرار والتوقف',
      en: 'Leave Yourself Room to See, Decide, and Brake',
    },
    explanation: {
      ar: 'الاقتراب الشديد من المركبة الأمامية يحجب الرؤية ويسلبك الوقت اللازم للتفاعل إذا توقف السائق أمامك فجأة أو ظهر عائق على المسار.',
      en: 'Tailgating hides road hazards ahead and eliminates the buffer needed if the vehicle in front brakes hard or swerves unexpectedly.',
    },
    safetyTip: {
      ar: 'طبّق قاعدة الثلاث ثوانٍ في الظروف الجيدة: اختر نقطة ثابتة على الطريق، وتأكد من مرور 3 ثوانٍ على الأقل قبل وصولك إليها، وضاعفها في المطر أو الضباب.',
      en: 'Use the 3-second rule in dry conditions: pick a fixed roadside marker and count at least three full seconds after the car ahead passes it—double it in rain or fog.',
    },
    posterTagline: {
      ar: 'المسافة الكافية هي فرصتك للتوقف بأمان.',
      en: 'Space ahead is time to stop safely.',
    },
  },
  {
    id: 'pedestrian-safety',
    number: '05',
    category: 'shared',
    categoryLabel: { ar: 'الحماية والمشاة', en: 'Protection & Shared Road' },
    title: { ar: 'سلامة المشاة', en: 'Pedestrian Safety' },
    headline: {
      ar: 'المشاة شركاء الطريق وأكثرهم عرضة للخطر',
      en: 'Pedestrians Share the Road and Deserve Unconditional Priority',
    },
    explanation: {
      ar: 'لا يمتلك المشاة هيكلاً يحميهم من الصدمات. التمهل عند الممرات المخصصة والمدارس والأحياء السكنية، والتواصل البصري عند العبور، يحمي أرواحاً كل يوم.',
      en: 'People on foot have no protective shell around them. Slowing down near crosswalks, schools, and neighborhoods—paired with clear eye contact—prevents tragedies.',
    },
    safetyTip: {
      ar: 'للسائقين: خفّف السرعة قبل ممرات المشاة وأعطِ الأولوية دائماً. وللمشاة: اعبر من الأماكن المخصصة دون النظر إلى الهاتف.',
      en: 'For drivers: slow before every crosswalk and yield consistently. For pedestrians: cross at marked points and keep phones down until safely across.',
    },
    posterTagline: {
      ar: 'خفّف سرعتك عند العبور؛ حياة إنسان أغلى من دقيقة.',
      en: 'Yield at the crosswalk—a life matters more than a minute.',
    },
  },
  {
    id: 'tired-driving',
    number: '06',
    category: 'focus',
    categoryLabel: { ar: 'التركيز والانتباه', en: 'Focus & Alertness' },
    title: { ar: 'القيادة أثناء التعب', en: 'Driving While Tired' },
    headline: {
      ar: 'النعاس يبطئ الاستجابة كما تفعل أشد المشتتات',
      en: 'Fatigue Slows Judgment Just as Severely as Severe Distraction',
    },
    explanation: {
      ar: 'الغفوة اللحظية قد تحدث لثوانٍ معدودة دون أن يشعر السائق، وتقطع المركبة خلالها عشرات الأمتار دون أي توجيه أو تحكم.',
      en: 'Microsleep episodes can occur for several seconds without warning—during which a moving vehicle travels tens of meters completely unguided.',
    },
    safetyTip: {
      ar: 'لا تعتمد على القهوة أو فتح النوافذ لمقاومة النعاس؛ توقف في استراحة آمنة لنوم قصير أو بدّل القيادة مع سائق يقظ.',
      en: 'Do not rely on coffee or open windows to fight drowsiness. Pull over at a safe rest area for a short nap or switch with a rested driver.',
    },
    posterTagline: {
      ar: 'إذا ثقلت جفونك، توقّف فوراً.',
      en: 'When fatigue sets in, pulling over is the only safe move.',
    },
  },
  {
    id: 'mobile-phone',
    number: '07',
    category: 'focus',
    categoryLabel: { ar: 'التركيز والانتباه', en: 'Focus & Alertness' },
    title: { ar: 'استخدام الهاتف أثناء القيادة', en: 'Mobile Phone Use While Driving' },
    headline: {
      ar: 'لا رسالة تستحق المخاطرة بحياة على الطريق',
      en: 'No Message Is Urgent Enough to Cost a Life',
    },
    explanation: {
      ar: 'قراءة إشعار أو كتابة رد سريع لمدة خمس ثوانٍ على سرعة متوسطة تعني قطع مسافة ملعب كامل تقريباً وأنت عملياً لا ترى الطريق.',
      en: 'Glancing down to read or type a brief text for five seconds at highway speed means traveling roughly the length of a sports field without watching the road.',
    },
    safetyTip: {
      ar: 'فعّل وضع "عدم الإزعاج أثناء القيادة" وضع الهاتف بعيداً عن متناول اليد قبل تشغيل السيارة.',
      en: 'Enable Do Not Disturb While Driving and place your phone out of reach before starting the engine.',
    },
    posterTagline: {
      ar: 'اترك الهاتف جانباً؛ الطريق لا يقبل أنصاف الانتباه.',
      en: 'Put the phone away—driving demands full attention.',
    },
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    topic: { ar: 'مسافة الأمان', en: 'Safe Following Distance' },
    question: {
      ar: 'ما هي القاعدة الأساسية الموصى بها للحفاظ على مسافة أمان خلف المركبة التي أمامك في الطقس الجاف؟',
      en: 'What is the recommended baseline rule for keeping a safe following distance in dry weather?',
    },
    options: [
      { ar: 'ترك مسافة متر واحد فقط مهما كانت السرعة', en: 'Leaving one car length regardless of speed' },
      { ar: 'قاعدة الثلاث ثوانٍ على الأقل، وتُضاعف في المطر أو الضباب', en: 'At least the 3-second rule, doubled in rain or fog' },
      { ar: 'الاقتراب لتنبيه السائق الأمامي لفتح المسار', en: 'Following closely to signal the driver ahead' },
      { ar: 'الاعتماد فقط على أضواء الفرامل دون تقدير المسافة', en: 'Relying solely on brake lights without counting distance' },
    ],
    correctIndex: 1,
    explanation: {
      ar: 'قاعدة الثلاث ثوانٍ تتكيّف تلقائياً مع سرعتك، وتمنحك وقتاً للإدراك والاستجابة والفرملة الآمنة، ويجب مضاعفتها عند انخفاض الرؤية أو بلل الطريق.',
      en: 'The 3-second rule scales automatically with speed, providing time to perceive, react, and brake safely—and should be doubled when visibility or traction drops.',
    },
  },
  {
    id: 'q2',
    topic: { ar: 'استخدام الهاتف', en: 'Mobile Phone Use' },
    question: {
      ar: 'تلقيت رسالة نصية مهمة أثناء قيادتك على طريق سريع، ما التصرف الأكثر أماناً؟',
      en: 'You receive an urgent text notification while driving on a fast road. What is the safest action?',
    },
    options: [
      { ar: 'قراءة السطر الأول سريعاً عند التوقف في الإشارة فقط', en: 'Quickly glance at the first line while approaching a junction' },
      { ar: 'الإبقاء على الهاتف على المقود لمتابعة الطريق والرسالة معاً', en: 'Hold the phone on the steering wheel to watch both' },
      { ar: 'تجاهل الهاتف حتى التوقف في مكان آمن ومخصص للوقوف', en: 'Leave the phone untouched until parked in a safe spot' },
      { ar: 'كتابة رد من كلمة واحدة أثناء السير في المسار الأيمن', en: 'Type a one-word reply while staying in the right lane' },
    ],
    correctIndex: 2,
    explanation: {
      ar: 'النظر إلى الهاتف يشتت البصر واليدين والذهن في آنٍ واحد. حتى الثواني القليلة تكفي لعدم ملاحظة توقف مفاجئ أمامك. توقف في مكان آمن أولاً.',
      en: 'Checking a phone combines visual, manual, and cognitive distraction. Even a brief glance hides sudden hazards ahead—always pull over safely first.',
    },
  },
  {
    id: 'q3',
    topic: { ar: 'حزام الأمان', en: 'Seat Belt Safety' },
    question: {
      ar: 'من يحتاج إلى ربط حزام الأمان أثناء الرحلات القصيرة داخل المدينة؟',
      en: 'Who needs to wear a seat belt during short trips inside the city?',
    },
    options: [
      { ar: 'السائق والراكب الأمامي فقط', en: 'Only the driver and front passenger' },
      { ar: 'جميع الركاب في المقاعد الأمامية والخلفية دون استثناء', en: 'Every occupant in both front and rear seats without exception' },
      { ar: 'الركاب في الطرق السريعة فقط', en: 'Only occupants traveling on highways' },
      { ar: 'السائق فقط إذا كانت الرحلة أقل من خمس دقائق', en: 'Only the driver if the trip is under five minutes' },
    ],
    correctIndex: 1,
    explanation: {
      ar: 'الرحلات القصيرة داخل الأحياء قد تشهد توقفات واصطدامات مفاجئة، وعدم ربط حزام المقعد الخلفي يعرّض الراكب في الخلف والراكبين في الأمام للخطر.',
      en: 'Most everyday trips happen near home where sudden stops still occur. An unbuckled rear passenger poses a severe risk both to themselves and to front-seat occupants.',
    },
  },
  {
    id: 'q4',
    topic: { ar: 'القيادة أثناء التعب', en: 'Driving While Tired' },
    question: {
      ar: 'بدأت تشعر بتثاقل الجفون والتثاؤب المتكرر أثناء القيادة ليلاً، ما الحل الفعّال والحقيقي؟',
      en: 'Your eyelids feel heavy and you keep yawning during a night drive. What is the only genuinely safe solution?',
    },
    options: [
      { ar: 'رفع صوت الموسيقى وفتح النافذة على أقصى حد', en: 'Turning up the music and opening the window wide' },
      { ar: 'شرب القهوة ومواصلة القيادة دون توقف', en: 'Drinking coffee and pushing through without stopping' },
      { ar: 'التوقف في استراحة آمنة لأخذ قسط من النوم أو تبديل السائق', en: 'Pulling into a safe rest area to sleep or switch drivers' },
      { ar: 'زيادة السرعة للوصول إلى المنزل قبل أن يشتد النعاس', en: 'Driving faster to reach home before sleepiness worsens' },
    ],
    correctIndex: 2,
    explanation: {
      ar: 'فتح النوافذ أو رفع الصوت لا يمنعان الغفوة اللحظية. التوقف في مكان آمن للراحة أو النوم القصير هو الإجراء الموثوق لاستعادة اليقظة.',
      en: 'Loud audio and cold air do not prevent microsleep. Stopping in a safe location to rest or switch drivers is the only reliable way to restore alertness.',
    },
  },
  {
    id: 'q5',
    topic: { ar: 'سلامة المشاة', en: 'Pedestrian Safety' },
    question: {
      ar: 'عند الاقتراب من ممر مشاة وتوقّف سيارة في المسار المجاور أمام الممر، ماذا يجب عليك فعله؟',
      en: 'As you approach a crosswalk and see a vehicle stopped in the adjacent lane ahead of it, what should you do?',
    },
    options: [
      { ar: 'تجاوزها بسرعة لكي لا تتعطل حركة السير', en: 'Pass it quickly to keep traffic moving' },
      { ar: 'التمهّل والتوقف عند الممر لأن وجود سيارة متوقفة قد يحجب عابراً', en: 'Slow down and stop because the stopped car may be hiding a crossing pedestrian' },
      { ar: 'استخدام المنبّه مع الحفاظ على نفس السرعة', en: 'Honk the horn while maintaining your speed' },
      { ar: 'العبور طالما لم يظهر أحد في مسارك حتى الآن', en: 'Proceed as long as your own lane looks clear' },
    ],
    correctIndex: 1,
    explanation: {
      ar: 'توقّف مركبة عند ممر المشاة غالباً يعني وجود عابر قد تحجبه تلك المركبة عن رؤيتك. التمهل والتوقف يحولان دون خطر مباشر.',
      en: 'A vehicle stopped at a crosswalk often screens a crossing pedestrian from your view. Slowing down and stopping prevents a high-risk collision.',
    },
  },
  {
    id: 'q6',
    topic: { ar: 'السرعة الزائدة', en: 'Speed & Conditions' },
    question: {
      ar: 'تسمح اللوحة المرورية بسرعة 80 كم/س، لكن الطريق مبلل والأمطار تهطل بغزارة. كيف تتصرف؟',
      en: 'The posted limit is 80 km/h, but heavy rain has made the road slick and reduced visibility. How should you respond?',
    },
    options: [
      { ar: 'الحفاظ على سرعة 80 كم/س لأنها السرعة النظامية', en: 'Maintain 80 km/h because it is the legal limit' },
      { ar: 'خفض السرعة ومضاعفة مسافة الأمان لتناسب ظروف الطريق', en: 'Reduce speed and increase following distance to match road conditions' },
      { ar: 'تشغيل أضواء التحذير الرباعية والسير بسرعة عالية', en: 'Turn on hazard lights and drive faster to clear the rain' },
      { ar: 'الفرملة المفاجئة عند كل منعطف', en: 'Brake hard right inside every curve' },
    ],
    correctIndex: 1,
    explanation: {
      ar: 'الحد الأقصى للسرعة مخصص للظروف المثالية. في المطر تقلّ قدرة الإطارات على التماسك وتطول مسافة التوقف، لذا يجب خفض السرعة وزيادة المسافة.',
      en: 'Speed limits apply to ideal dry conditions. Wet pavement reduces tire grip and lengthens stopping distance, requiring slower speeds and extra space.',
    },
  },
  {
    id: 'q7',
    topic: { ar: 'القيادة المشتتة', en: 'In-Vehicle Distraction' },
    question: {
      ar: 'سقط غرض شخصي على أرضية السيارة بجانب قدميك أثناء القيادة. ما التصرف الصحيح؟',
      en: 'A personal item falls onto the floor near your feet while driving. What is the right action?',
    },
    options: [
      { ar: 'الانحناء سريعاً لالتقاطه مع الإمساك بالمقود بيد واحدة', en: 'Reach down quickly while steering with one hand' },
      { ar: 'ترك الغرض مكانه حتى الوصول إلى موقف آمن، أو التوقف بجانب الطريق بشكل نظامي', en: 'Leave it until you reach a safe parking spot or pull over safely' },
      { ar: 'النظر إلى الأرضية لثانيتين لتحديد مكانه أولاً', en: 'Glance at the floor for two seconds to locate it first' },
      { ar: 'طلب المساعدة من السيارة الخلفية عبر المرآة', en: 'Keep driving while trying to feel for it with your foot' },
    ],
    correctIndex: 1,
    explanation: {
      ar: 'الانحناء أو تحريك القدم للبحث عن غرض ساقط قد يؤدي إلى انحراف المقود أو انحشار الغرض أسفل دواسة الفرامل. توقف بأمان أولاً.',
      en: 'Reaching down pulls your eyes and steering off course, and fumbling near the pedals creates a mechanical hazard. Always stop safely first.',
    },
  },
  {
    id: 'q8',
    topic: { ar: 'مسؤولية الراكب', en: 'Passenger Responsibility' },
    question: {
      ar: 'ما الدور الإيجابي الذي يمكن للراكب القيام به لتعزيز سلامة الرحلة؟',
      en: 'How can a passenger actively support safety during a trip?',
    },
    options: [
      { ar: 'إدارة الهاتف والملاحة عن السائق وتجنب تشتيته وربط الحزام', en: 'Handle navigation or messages for the driver, avoid distracting them, and buckle up' },
      { ar: 'إظهار مقاطع فيديو على الهاتف للسائق أثناء السير', en: 'Show videos on a phone to the driver while moving' },
      { ar: 'تشجيع السائق على تجاوز المركبات البطيئة بسرعة', en: 'Encourage the driver to overtake slower traffic quickly' },
      { ar: 'الجلوس دون حزام في المقعد الخلفي لتسهيل الحركة', en: 'Stay unbuckled in the back seat for comfort' },
    ],
    correctIndex: 0,
    explanation: {
      ar: 'الراكب شريك في سلامة الرحلة: تولّي مهمة الخرائط أو الرد على المكالمات بدلاً من السائق وربط الحزام يرفعان مستوى الأمان للجميع.',
      en: 'Passengers are partners in safety: managing navigation, handling urgent calls, and keeping buckled up eliminate key pressures on the driver.',
    },
  },
  {
    id: 'q9',
    topic: { ar: 'نقاط العمى وتغيير المسار', en: 'Blind Spots & Lane Changes' },
    question: {
      ar: 'قبل الانتقال إلى مسار مجاور، ما التسلسل الأكثر أماناً؟',
      en: 'Before changing into an adjacent lane, what is the safest sequence?',
    },
    options: [
      { ar: 'الانحراف أولاً ثم تشغيل إشارة الانعطاف', en: 'Steer into the lane first, then turn on the indicator' },
      { ar: 'النظر في المرآة فقط دون الحاجة لإشارة', en: 'Check the side mirror only without signaling' },
      { ar: 'فحص المرايا، ثم تشغيل الإشارة، ثم فحص النقطة العمياء بنظرة سريعة على الكتف', en: 'Check mirrors, signal early, and perform a quick shoulder check of the blind spot' },
      { ar: 'زيادة السرعة فجأة والدخول أمام السيارة المجاورة', en: 'Accelerate abruptly and cut into the gap' },
    ],
    correctIndex: 2,
    explanation: {
      ar: 'المرايا لا تغطي جميع الزوايا المحيطة بالمركبة. الجمع بين المرايا والإشارة المبكرة ونظرة سريعة على النقطة العمياء يضمن انتقالاً آمناً ومتوقعاً.',
      en: 'Mirrors do not reveal every angle beside your vehicle. Combining mirrors, an early signal, and a shoulder check prevents blind-spot collisions.',
    },
  },
  {
    id: 'q10',
    topic: { ar: 'عبور المشاة', en: 'Pedestrian Crossing' },
    question: {
      ar: 'عندما تعبر الطريق سيراً على الأقدام، ما العادة التي تحميك بدرجة أكبر؟',
      en: 'When crossing a street on foot, which habit best protects your safety?',
    },
    options: [
      { ar: 'الجري السريع في منتصف الطريق خارج الممر', en: 'Running quickly across the middle of the block' },
      { ar: 'العبور من الممر المخصص مع رفع الرأس بعيداً عن الهاتف والنظر في الاتجاهين', en: 'Using marked crosswalks, keeping your head up off your phone, and looking both ways' },
      { ar: 'الاعتماد على أن جميع السائقين يرونك تلقائياً ليلاً', en: 'Assuming all drivers automatically see you at night' },
      { ar: 'وضع سماعات عازلة للصوت بالكامل وعبور التقاطع دون التوقف', en: 'Wearing noise-canceling headphones and stepping off without pausing' },
    ],
    correctIndex: 1,
    explanation: {
      ar: 'العبور من الأماكن المخصصة مع الحفاظ على الانتباه البصري والسمعي والتأكد من توقف المركبات يمنع مفاجآت الطريق ويحمي حياتك.',
      en: 'Using designated crossings while keeping your eyes off screens and verifying vehicles are stopping ensures you remain visible and reactive.',
    },
  },
];

export const SAFETY_GUIDE_GROUPS: SafetyGuideGroup[] = [
  {
    id: 'drivers',
    label: { ar: 'للسائقين', en: 'For Drivers' },
    summary: {
      ar: 'القيادة مسؤولية مستمرة تبدأ بتهيئة المركبة وتستمر بالانتباه الكامل حتى إطفاء المحرك.',
      en: 'Safe driving is an active commitment that begins before shifting into gear and lasts until you park.',
    },
    rules: [
      {
        number: '01',
        title: { ar: 'تهيئة ما قبل الانطلاق', en: 'Pre-Drive Setup' },
        detail: {
          ar: 'اضبط المقعد والمرايا ونظام الملاحة واربط حزام الأمان، وتأكد من خلو المقصورة من أي أغراض متحركة قرب الدواسات.',
          en: 'Adjust your seat, mirrors, and navigation, fasten your seat belt, and confirm no loose items can roll near the pedals.',
        },
      },
      {
        number: '02',
        title: { ar: 'الهاتف خارج دائرة الاستخدام', en: 'Keep Phones Out of Reach' },
        detail: {
          ar: 'فعّل وضع القيادة أو الصامت؛ أي نظرة سريعة على الشاشة تعني قيادة أمتار طويلة دون رؤية ما أمامك.',
          en: 'Activate Do Not Disturb mode; even a brief glance at notifications means covering significant distance blind to sudden stops.',
        },
      },
      {
        number: '03',
        title: { ar: 'مسافة أمان وسرعة متوازنة', en: 'Consistent Space & Speed' },
        detail: {
          ar: 'التزم بقاعدة الثلاث ثوانٍ وزدها في الأمطار أو الزحام أو الليل، وتجنب المناورة المفاجئة بين المسارات.',
          en: 'Maintain at least a 3-second buffer—expanding it in wet weather, darkness, or congestion—and avoid abrupt lane weaving.',
        },
      },
      {
        number: '04',
        title: { ar: 'احترام التعب والمناطق الحساسة', en: 'Respect Fatigue & Shared Zones' },
        detail: {
          ar: 'توقّف للراحة عند أول علامات النعاس، وخفّف السرعة قرب المدارس وممرات المشاة والأحياء السكنية.',
          en: 'Stop to rest at the first signs of drowsiness, and reduce speed proactively around schools, crosswalks, and residential streets.',
        },
      },
    ],
  },
  {
    id: 'passengers',
    label: { ar: 'للركاب', en: 'For Passengers' },
    summary: {
      ar: 'الراكب الواعي يسهم مباشرة في هدوء المقصورة وحماية نفسه ومن يرافقه.',
      en: 'An attentive passenger strengthens trip safety by reducing distractions and protecting everyone in the cabin.',
    },
    rules: [
      {
        number: '01',
        title: { ar: 'حزام الأمان في كل مقعد', en: 'Buckle Up in Every Seat' },
        detail: {
          ar: 'اربط الحزام في المقعد الخلفي كما في الأمامي؛ فالتوقف المفاجئ يدفع الراكب غير المثبّت بقوة خطيرة.',
          en: 'Fasten your belt in the back seat just as consistently as in the front; sudden braking turns an unrestrained body into a hazard.',
        },
      },
      {
        number: '02',
        title: { ar: 'مساعدة السائق لا تشتيته', en: 'Assist, Never Distract' },
        detail: {
          ar: 'تولَّ الرد على الرسائل أو ضبط الخريطة بدلاً من السائق، ولا تعرض عليه مقاطع أو صوراً أثناء الحركة.',
          en: 'Take over navigation updates or urgent replies for the driver, and never hold up a phone screen to show them something while moving.',
        },
      },
      {
        number: '03',
        title: { ar: 'تشجيع القيادة الهادئة', en: 'Speak Up Calmly for Safety' },
        detail: {
          ar: 'شجّع السائق بلطف على التمهّل إذا شعرت بتسرّع أو تعب، ولا تضغط عليه لبلوغ وجهة بسرعة.',
          en: 'Speak up calmly if a driver seems rushed or tired, and never pressure someone behind the wheel to speed up.',
        },
      },
      {
        number: '04',
        title: { ar: 'النزول الآمن من المركبة', en: 'Safe Vehicle Exit' },
        detail: {
          ar: 'تأكد من خلو الجانب من الدراجات والسيارات القادمة قبل فتح الباب، وفضّل النزول من جهة الرصيف.',
          en: 'Check for approaching cyclists and traffic before opening the door, and exit on the curb side whenever possible.',
        },
      },
    ],
  },
  {
    id: 'pedestrians',
    label: { ar: 'للمشاة', en: 'For Pedestrians' },
    summary: {
      ar: 'اليقظة أثناء المشي والعبور تضاعف فرص رؤيتك واستباق أي خطر قريب.',
      en: 'Staying alert on foot keeps you visible, aware of approaching traffic, and clear of blind spots.',
    },
    rules: [
      {
        number: '01',
        title: { ar: 'استخدام الأرصفة والممرات المخصصة', en: 'Use Sidewalks & Marked Crosswalks' },
        detail: {
          ar: 'التزم بالرصيف حيثما وجد، واعبر من الممرات والجسور المخصصة دون القفز بين السيارات المتوقفة.',
          en: 'Walk on sidewalks whenever available and use marked crosswalks or pedestrian bridges instead of stepping between parked cars.',
        },
      },
      {
        number: '02',
        title: { ar: 'ارفع رأسك عند العبور', en: 'Heads Up, Phones Down' },
        detail: {
          ar: 'أبعد عينيك عن الهاتف وأزل إحدى السماعات على الأقل قبل خطوة العبور لتسمع وترى حركة السير.',
          en: 'Look up from your phone and remove at least one earbud before stepping into the roadway so you can hear and track approaching vehicles.',
        },
      },
      {
        number: '03',
        title: { ar: 'تأكيد التواصل البصري', en: 'Confirm Eye Contact' },
        detail: {
          ar: 'تأكد من أن السائق قد رآك وبدأ بالتباطؤ فعلاً قبل أن تتقدم إلى منتصف الطريق.',
          en: 'Wait until oncoming drivers clearly acknowledge you and begin slowing down before you step across.',
        },
      },
      {
        number: '04',
        title: { ar: 'وضوح الرؤية ليلاً', en: 'Stay Visible After Dark' },
        detail: {
          ar: 'اختر مسارات مضاءة ليلاً وارتدِ ألواناً واضحة أو تفاصيل عاكسة تساعد السائقين على تمييزك مبكراً.',
          en: 'Choose well-lit routes at night and wear bright or reflective accents so drivers can spot you well in advance.',
        },
      },
    ],
  },
];

export const SHARE_MESSAGES: ShareMessage[] = [
  {
    id: 'share-1',
    context: { ar: 'رسالة توعية عامة', en: 'General Awareness' },
    text: {
      ar: 'الوعي قرار، والانتباه مسؤولية. قبل أن تنطلق اليوم: اربط حزامك، اترك هاتفك، واحفظ مسافة الأمان. كن يقظاً، فقد تنقذ حياة. #ALERT',
      en: 'Awareness is a choice, and attention is a responsibility. Before you drive today: buckle up, put your phone away, and leave safe space. STAY ALERT. SAVE LIVES. #ALERT',
    },
  },
  {
    id: 'share-2',
    context: { ar: 'عن الهاتف والمشتتات', en: 'Phone-Free Driving' },
    text: {
      ar: 'لا رسالة تستحق ثانية واحدة خارج الطريق. أجّل الإشعارات حتى تتوقف بأمان — كن واعياً، كن ALERT.',
      en: 'No notification is worth taking your eyes off the road. Wait until you are safely parked to reply. Be Aware. Stay ALERT.',
    },
  },
  {
    id: 'share-3',
    context: { ar: 'سلامة المشاة والركاب', en: 'Shared Road Responsibility' },
    text: {
      ar: 'الطريق مساحة مشتركة بين السائق والراكب والماشي. التمهل عند ممرات العبور وربط الحزام في كل مقعد يحميان أرواحاً نحبها. كن يقظاً، فقد تنقذ حياة.',
      en: 'Roads belong to drivers, passengers, and pedestrians together. Slowing at crosswalks and buckling every seat protect the people we care about. Stay Alert. Save Lives.',
    },
  },
];
