import { SafetyGuideGroup, ShareMessage } from '../types/alert';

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
          ar: 'تقديم رسائل حديثة واضحة قريبة من الشباب وتصلح لجميع الفئات العمرية.',
          en: 'Offering clear, accessible educational materials tailored for youth while remaining valuable for all ages.',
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
