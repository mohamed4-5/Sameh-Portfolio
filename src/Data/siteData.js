const startYear = 2023;
const yearsExperience = new Date().getFullYear() - startYear;

export const personalInfo = {
  name: {
    en: "Sameh Ashraf",
    ar: "سامح أشرف",
  },

  firstName: {
    en: "Ashraf",
    ar: "أشرف",
  },
  lastName: {
    en: "Sameh",
    ar: "سامح",
  },
  fullName: {
    en: "SAMEH ASHRAF",
    ar: "سامح أشرف",
  },

  title: {
    en: "Cinematic Video Editor",
    ar: "مونتير وفيديو إديتور سينمائي",
  },

  heroDescription: {
    en: "Cinematic editing and visual storytelling for brands, creators and ambitious ideas.",
    ar: "مونتاج سينمائي وسرد بصري احترافي للعلامات التجارية، صناع المحتوى والأفكار الطموحة.",
  },

  aboutTitle: {
    en: "Every frame tells a story.",
    ar: "كل كادر وراه حكاية.",
  },

  aboutDescription: {
    en: "I don't just cut footage. I shape stories. From pacing and motion to sound and visual rhythm, every decision is made to keep the audience watching.",
    ar: "أنا مش مجرد بَقص مشاهد، أنا بصنع القصة. بداية من الإيقاع والحركة لحد الصوت والإيقاع البصري، كل قرار بيتاخد عشان يخلي المشاهد مشدود للمحتوى.",
  },

  stats: [
    {
      number: "+50",
      label: {
        en: "PROJECTS",
        ar: "مشروع مكتمل",
      },
    },
    {
      number: `+${yearsExperience}`,
      label: {
        en: "YEARS OF EXPERIENCE",
        ar: "سنوات خبرة",
      },
    },
    {
      number: "+10",
      label: {
        en: "BRANDS & CLIENTS",
        ar: "براند وعميل",
      },
    },
  ],

  // =========================
  // UI & Section Titles
  // =========================
  ui: {
    heroSectionLabel: {
      en: "HERO",
      ar: "الرئيسية",
    },
    aboutSectionLabel: {
      en: "ABOUT",
      ar: "من أنا",
    },
    aboutHeadline: {
      en: "Every Frame Tells a Story.",
      ar: "كل كادر وراه حكاية.",
    },
    cardPillTitle: {
      en: "CINEMATIC",
      ar: "سينمائي",
    },
    cardPillSubtitle: {
      en: "VIDEO EDITOR",
      ar: "مونتير فيديو",
    },
    viewWork: {
      en: "View Selected Work",
      ar: "شاهد الأعمال المختارة",
    },
    servicesSectionLabel: {
      en: "SERVICES",
      ar: "الخدمات",
    },
    whatIOffer: {
      en: "WHAT I OFFER",
      ar: "ما أقدمه",
    },
    offerHeading: {
      en: "I craft videos with a purpose",
      ar: "أصنع فيديوهات ذات هدف ورؤية",
    },
    tabServices: {
      en: "Services",
      ar: "الخدمات",
    },
    tabExpertise: {
      en: "Expertise",
      ar: "الخبرات",
    },
    toolsTitle: {
      en: "TOOLS",
      ar: "الأدوات",
    },
    expertiseTitle: {
      en: "EXPERTISE",
      ar: "الخبرات",
    },
    workSectionLabel: {
      en: "WORK",
      ar: "أعمالي",
    },
    selectedWorkTag: {
      en: "SELECTED WORK",
      ar: "أعمال مختارة",
    },
    workHeading: {
      en: "Work that speaks before I do.",
      ar: "أعمال تتحدث عن نفسها قبل أن أتكلم.",
    },
    processSectionLabel: {
      en: "WORKFLOW",
      ar: "خطوات العمل",
    },
    workflowTag: {
      en: "Workflow",
      ar: "طريقة العمل",
    },
    processHeading: {
      en: "The Process",
      ar: "مراحل العمل",
    },
    stepPrefix: {
      en: "Step",
      ar: "خطوة",
    },
    processCtaHeading: {
      en: "Ready to create something unforgettable?",
      ar: "جاهز لنصنع شيئاً لا يُنسى؟",
    },
    letsTalk: {
      en: "Let's Talk",
      ar: "تواصل معي",
    },
    contactSectionLabel: {
      en: "CONTACT",
      ar: "التواصل",
    },
    contactTag: {
      en: "Contact",
      ar: "تواصل معي",
    },
    contactHeadingLine1: {
      en: "LET'S MAKE SOMETHING",
      ar: "دعنا نصنع شيئاً",
    },
    contactHeadingLine2: {
      en: "WORTH WATCHING.",
      ar: "يستحق المشاهدة.",
    },
    contactDescription: {
      en: "Have a project, campaign or idea in mind? Let's turn it into something people remember.",
      ar: "هل لديك مشروع، حملة إعلانية، أو فكرة؟ دعنا نحولها إلى شيء يرسخ في أذهان الجميع.",
    },
  },

  // =========================
  // Services
  // =========================
  services: [
    {
      id: "01",
      title: {
        en: "Cinematic Editing",
        ar: "المونتاج السينمائي",
      },
      description: {
        en: "Story-driven edits with smooth transitions, immersive pacing and cinematic storytelling.",
        ar: "مونتاج مبني على القصة مع انتقالات سلسة، إيقاع مشوق، وسرد بصري سينمائي.",
      },
    },
    {
      id: "02",
      title: {
        en: "Commercial Ads",
        ar: "الإعلانات التجارية",
      },
      description: {
        en: "Premium advertisements designed to increase engagement and showcase brands professionally.",
        ar: "إعلانات احترافية مصممة لزيادة التفاعل وإبراز العلامات التجارية بأعلى جودة.",
      },
    },
    {
      id: "03",
      title: {
        en: "Social Media Content",
        ar: "محتوى السوشيال ميديا",
      },
      description: {
        en: "High-performing Reels, Shorts and TikTok videos optimized for every platform.",
        ar: "فيديوهات ريلز، شورتس، وتيك توك عالية الأداء ومجهزة للتوافق مع كل المنصات.",
      },
    },
    {
      id: "04",
      title: {
        en: "Color Grading",
        ar: "التلوين السينمائي",
      },
      description: {
        en: "Professional cinematic color correction and grading for a polished visual identity.",
        ar: "تصحيح وتعديل ألوان سينمائي احترافي لإعطاء الفيديوهات هوية بصرية ساحرة.",
      },
    },
  ],

  // =========================
  // Expertise
  // =========================
  expertise: {
    software: [
      "Adobe Premiere Pro",
      "Adobe After Effects",
      "DaVinci Resolve",
      "Adobe Photoshop",
    ],

    skills: [
      {
        en: "Cinematic Editing Storytelling & Visual Pacing",
        ar: "المونتاج السينمائي، سرد القصص والإيقاع البصري",
      },
      {
        en: "Motion Design Typography & Visual Movement",
        ar: "الموشن جرافيك، تحريك النصوص والحركة البصرية",
      },
      {
        en: "Sound Design SFX, Music & Audio Rhythm",
        ar: "الهندسة والمؤثرات الصوتية والموسيقى",
      },
      {
        en: "Creative Direction Concepts & Visual Direction",
        ar: "الإخراج الإبداعي والأفكار البصرية",
      },
    ],

    achievements: [
      {
        number: "+50",
        label: {
          en: "Projects Completed",
          ar: "مشروع مكتمل",
        },
      },
      {
        number: "100%",
        label: {
          en: "Client Satisfaction",
          ar: "رضا العملاء",
        },
      },
      {
        number: `+${yearsExperience}`,
        label: {
          en: "Years Experience",
          ar: "سنوات خبرة",
        },
      },
    ],
  },

  // =========================
  // Process Steps
  // =========================
  processSteps: [
    {
      number: "01",
      title: {
        en: "DISCOVER",
        ar: "الاكتشاف والفهم",
      },
      subtitle: {
        en: "UNDERSTANDING THE VISION",
        ar: "استيعاب الرؤية والهدف",
      },
      description: {
        en: "Understand the idea, audience and objective.",
        ar: "فهم الفكرة، الجمهور المستهدف، والهدف الأساسي من الفيديو.",
      },
    },
    {
      number: "02",
      title: {
        en: "SHAPE",
        ar: "التخطيط والهيكلة",
      },
      subtitle: {
        en: "BUILDING THE PACING",
        ar: "بناء الإيقاع والتوجيه البصري",
      },
      description: {
        en: "Build the structure, pacing and visual direction.",
        ar: "بناء هيكل الفيديو، تحديد رتم الإيقاع، والرؤية البصرية العامة.",
      },
    },
    {
      number: "03",
      title: {
        en: "CRAFT",
        ar: "التنفيذ والمونتاج",
      },
      subtitle: {
        en: "CRAFTING THE DETAIL",
        ar: "صناعة أدق التفاصيل",
      },
      description: {
        en: "Editing, motion, sound design and finishing.",
        ar: "المونتاج، تحريك العناصر، الهندسة الصوتية، واللمسات النهائية.",
      },
    },
    {
      number: "04",
      title: {
        en: "REFINE",
        ar: "التنقيب والمراجعة",
      },
      subtitle: {
        en: "FINAL POLISH",
        ar: "المراجعة والتسليم النهائي",
      },
      description: {
        en: "Review, polish and final delivery.",
        ar: "المراجعة مع العميل، تحسين الجودة، والتسليم بالصيغة النهائية.",
      },
    },
  ],
};

