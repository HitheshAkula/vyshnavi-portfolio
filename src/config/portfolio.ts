/**
 * Central Portfolio Configuration — Bitra Sri Vyshnavi
 *
 * Edit this file to update personal details, contact links, technical skills,
 * projects, Kuchipudi milestones, achievements, and certificates.
 *
 * Integrity rule: Empty arrays and blank strings are gracefully hidden in the UI
 * so no placeholder or fabricated claims ever appear on the live portfolio.
 */

export interface EducationItem {
  id: string;
  stage: string;
  institution: string;
  program: string;
  status: string;
  description: string;
  logoOrPhoto?: string;
}

export interface TechSkillGroup {
  category: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  description: string;
  techStack: string[];
  thumbnail?: string;
  githubUrl?: string;
  liveUrl?: string;
  year?: string;
  category?: "Academic" | "Personal";
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  category:
    | "Academic"
    | "Technical"
    | "Kuchipudi"
    | "Dance Award"
    | "Art"
    | "Participation";
  image?: string;
  credentialUrl?: string;
  description?: string;
}

export interface PerformanceItem {
  id: string;
  title: string;
  venue?: string;
  date?: string;
  description?: string;
  image?: string;
  videoUrl?: string;
}

export interface ArtworkItem {
  id: string;
  title: string;
  medium?: string;
  category?: string;
  year?: string;
  description?: string;
  image: string;
  width: number;
  height: number;
  alt: string;
}

export interface SocialLinks {
  email: string;
  linkedin: string;
  github: string;
  instagram: string;
  resumeUrl: string;
}

export const portfolioConfig = {
  personal: {
    fullName: "Bitra Sri Vyshnavi",
    displayFirst: "Bitra Sri",
    displayLast: "Vyshnavi",
    monogram: "BSV",
    greeting: "HELLO, I'M",
    roleLine: "Aspiring Software Engineer • Kuchipudi Dancer • Artist",
    concept: "Where Logic Meets Grace.",
    tagline:
      "Engineering the Future. Preserving Tradition. Creating with Passion.",
    heroDescription:
      "I am a Computer Science Engineering student with a passion for technology, a 13-year journey in Kuchipudi classical dance, and a creative spirit expressed through art. My world brings together innovation, tradition and imagination.",
    currentEducationShort: "B.Tech in Computer Science & Engineering",
    currentYear: "Third Year",
    college: "Velagapudi Ramakrishna Siddhartha Engineering College",
    classicalDanceForm: "Kuchipudi",
    danceExperienceYears: 13,
    siteUrl: "https://bitrasrivyshnavi.com",
  },

  navigation: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Education", href: "#education" },
    { label: "Technology", href: "#technology" },
    { label: "Kuchipudi", href: "#kuchipudi" },
    { label: "Art", href: "#art" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ],

  identities: [
    {
      id: "engineer",
      index: "01",
      label: "The Engineer",
      subtitle: "Logic & Systems",
      description:
        "Exploring computer science, software development and technology to transform ideas into meaningful digital experiences.",
      href: "#technology",
      cta: "Explore Technology",
      imageKey: "engineerPortrait" as const,
      isIllustrative: false,
    },
    {
      id: "dancer",
      index: "02",
      label: "The Dancer",
      subtitle: "13 Years of Kuchipudi",
      description:
        "Celebrating the beauty of Indian classical dance through 13 years of dedication to Kuchipudi.",
      href: "#kuchipudi",
      cta: "Experience Kuchipudi",
      imageKey: "kuchipudiPortrait" as const,
      isIllustrative: false,
    },
    {
      id: "artist",
      index: "03",
      label: "The Artist",
      subtitle: "Imagination & Craft",
      description:
        "Expressing imagination, emotion and individuality through artistic creativity.",
      href: "#art",
      cta: "Enter the Atelier",
      imageKey: "artistEditorial" as const,
      isIllustrative: true,
    },
  ],

  about: {
    heading: "Between Algorithms & Abhinaya.",
    paragraphs: [
      "I am a third-year Computer Science and Engineering student at Velagapudi Ramakrishna Siddhartha Engineering College, with a passion for exploring technology and expressing creativity.",
      "Beyond academics, Kuchipudi has been an integral part of my life for the past 13 years. My journey in classical dance has shaped my appreciation for discipline, dedication, expression and Indian cultural heritage.",
      "Art is another meaningful part of my identity, allowing me to explore imagination and express ideas beyond words.",
      "Through technology, dance and art, I aspire to create a life that embraces innovation while staying connected to creativity and tradition.",
    ],
    pullQuote:
      "Discipline shapes the mind; rhythm shapes the soul; imagination gives both a voice.",
    highlightNumber: "13+",
    highlightLabel: "Years of Kuchipudi Experience",
    highlightCaption:
      "A continuous classical journey rooted in rhythm, expression, and dedication.",
  },

  education: [
    {
      id: "btech",
      stage: "Current Education",
      institution: "Velagapudi Ramakrishna Siddhartha Engineering College",
      program: "Bachelor of Technology — Computer Science and Engineering",
      status: "Third Year — Currently Pursuing",
      description:
        "Building strong foundations in computer science and software engineering while balancing classical dance and artistic practice.",
    },
    {
      id: "intermediate",
      stage: "Intermediate Education",
      institution: "Narayana Junior College",
      program: "Intermediate Education",
      status: "Completed",
      description:
        "Pre-university academic foundation preparing for engineering studies in computer science.",
    },
    {
      id: "schooling",
      stage: "School Education",
      institution: "Sri Krishnaveni Talent School",
      program: "School Education",
      status: "Completed",
      description:
        "Early academic years during which curiosity, creative expression, and classical Kuchipudi discipline grew side by side.",
    },
  ] as EducationItem[],

  technology: {
    headline: "Building Ideas Through Technology.",
    intro:
      "As a third-year Computer Science and Engineering student at Velagapudi Ramakrishna Siddhartha Engineering College, my technical portfolio continues to evolve with each semester and exploration.",
    // Add verified programming languages, web technologies, and tools here.
    skills: [] as TechSkillGroup[],
    // Add verified academic and personal projects here.
    projects: [] as ProjectItem[],
    // Add verified technical GitHub repositories here.
    repositories: [] as { name: string; description: string; url: string; language?: string }[],
    // Add verified technical certifications here (also reflected in Achievements).
    certifications: [] as CertificationItem[],
    // Foundational pillars — strictly reflecting verified identity, zero invented skills.
    pillars: [
      {
        number: "I",
        title: "Computer Science Foundations",
        text: "Third-year B.Tech studies in Computer Science & Engineering at Velagapudi Ramakrishna Siddhartha Engineering College.",
      },
      {
        number: "II",
        title: "Thoughtful Engineering",
        text: "Approaching problem-solving with structured thinking, curiosity, and the same precision cultivated over 13 years of classical training.",
      },
      {
        number: "III",
        title: "Creative Technology",
        text: "Bridging analytical software engineering with an artist's eye for composition, clarity, and meaningful digital experiences.",
      },
    ],
  },

  kuchipudi: {
    headline: "13 Years of Rhythm, Grace & Dedication.",
    quote:
      "Every movement tells a story. Every expression carries an emotion. Every performance celebrates a tradition.",
    description:
      "Kuchipudi has been a meaningful part of my life for 13 years, allowing me to connect with Indian classical traditions through rhythm, expression, movement and storytelling.",
    // Add verified stage performances here when available.
    performances: [] as PerformanceItem[],
    // Add verified dance achievements and titles here when available.
    achievements: [] as string[],
    // Add verified performance video embeds/links here when available.
    videos: [] as { title: string; url: string; caption?: string }[],
    pillars: [
      {
        sanskrit: "Tāla",
        title: "Rhythm",
        text: "Precision of footwork and cadence refined across 13 years of classical practice.",
      },
      {
        sanskrit: "Abhinaya",
        title: "Expression",
        text: "Quiet storytelling conveyed through gaze, gesture, and heartfelt emotion.",
      },
      {
        sanskrit: "Sādhanā",
        title: "Dedication",
        text: "Unwavering discipline honoring the living heritage of Andhra's classical dance form.",
      },
    ],
  },

  art: {
    headline: "Beyond Words, Through Art.",
    description:
      "Art is a quiet space for imagination — where observation, emotion, and colour come together beyond words.",
    // Add original artwork entries (stored in public/images/art/) here.
    artworks: [] as ArtworkItem[],
  },

  // Populate with verified certificates/awards extracted from uploaded files.
  // The Achievements section hides automatically while this array is empty.
  achievements: [] as CertificationItem[],

  contact: {
    headline: "Let's Create Something Meaningful.",
    description:
      "Whether it's technology, classical dance, art or a creative collaboration, I would love to connect and explore new opportunities.",
    // Provide real contact details & links below to activate interactive buttons.
    links: {
      email: "",
      linkedin: "https://www.linkedin.com/in/sri-vyshnavi-5aa75831b/",
      github: "",
      instagram: "https://www.instagram.com/_itsvysh_/",
      resumeUrl: "",
    } as SocialLinks,
    // Set to true only after wiring a real form submission endpoint (e.g. Formspree / API route).
    formEnabled: false,
    formEndpoint: "",
  },

  footer: {
    pillars: "Technology • Tradition • Creativity",
    closingStatement:
      "Rooted in tradition. Inspired by creativity. Driven by innovation.",
  },
} as const;
