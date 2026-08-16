const startYear = 2023;
const yearsExperience = new Date().getFullYear() - startYear;

export const personalInfo = {
  name: "Sameh Ashraf",

  title: "Cinematic Video Editor",

  heroDescription:
    "Cinematic editing and visual storytelling for brands, creators and ambitious ideas.",

  aboutTitle: "Every frame tells a story.",

  aboutDescription:
    "I don't just cut footage. I shape stories. From pacing and motion to sound and visual rhythm, every decision is made to keep the audience watching.",

  stats: [
    {
      number: "+50",
      label: "PROJECTS",
    },
    {
      number: `+${yearsExperience}`,
      label: "YEARS OF EXPERIENCE",
    },
    {
      number: "+10",
      label: "BRANDS & CLIENTS",
    },
  ],

  // =========================
  // Services
  // =========================

  services: [
    {
      id: "01",
      title: "Cinematic Editing",
      description:
        "Story-driven edits with smooth transitions, immersive pacing and cinematic storytelling.",
    },

    {
      id: "02",
      title: "Commercial Ads",
      description:
        "Premium advertisements designed to increase engagement and showcase brands professionally.",
    },

    {
      id: "03",
      title: "Social Media Content",
      description:
        "High-performing Reels, Shorts and TikTok videos optimized for every platform.",
    },

    {
      id: "04",
      title: "Color Grading",
      description:
        "Professional cinematic color correction and grading for a polished visual identity.",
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
      "Cinematic Editing Storytelling & Visual Pacing",
      "Motion Design Typography & Visual Movement",
      "Sound Design SFX, Music & Audio Rhythm",
      "Creative Direction Concepts & Visual Direction",
    ],

    achievements: [
      {
        number: "+50",
        label: "Projects Completed",
      },

      {
        number: "100%",
        label: "Client Satisfaction",
      },

      {
        number: `+${yearsExperience}`,
        label: "Years Experience",
      },
    ],
  },
};