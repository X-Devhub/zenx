export interface Project {
  id: string;
  title: string;
  category: 'Web Dev' | 'UI Design' | 'Creative' | 'Other';
  description: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string; // Lucide icon name
  skills: string[];
  color: string; // Accent color hex or Tailwind class
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  type: string;
  description: string;
  highlights: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  status: string;
  subjects: string[];
  achievement: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  verifyUrl: string;
}

export const PERSONAL_INFO = {
  fullName: "ZenX",
  shortName: "ZX",
  location: "Nepal 🇳🇵",
  email: "funinlife24@gmail.com",
  github: "https://github.com/X-Devhub",
  linkedin: "https://www.linkedin.com/in/zen-x-8046b7280/?skipRedirect=true",
  twitter: "https://twitter.com",
  youtube: "https://youtube.com",
  status: "Available for opportunities",
  responseTime: "I reply within 24 hours.",
  bio: "Computer Science student from Nepal crafting premium web interfaces, visual identities, and multimedia content. I bring code and creativity together — one pixel at a time."
};

export const PROFESSION_TITLES = [
  "Frontend Developer",
  "UI/UX Designer",
  "Video Editor",
  "Graphic Designer",
  "CS Student"
];

export const STATS = [
  { value: "5+", label: "Projects Completed" },
  { value: "3+", label: "Years of Learning" },
  { value: "3+", label: "Technologies" },
  { value: "5", label: "Creative Disciplines" }
];

export const ABOUT_COPY = {
  label: "ABOUT ME",
  heading: "A developer who thinks like a designer.",
  paragraphs: [
    "I'm ZenX — a Computer Science student and frontend developer. I build clean, fast, and visually polished web experiences, and I care deeply about the small details that separate good from great.",
    "Beyond writing code, I work as a UI designer, video editor, and graphic designer. This multi-disciplinary background means I approach every project thinking about user experience, visual storytelling, and motion — not just functionality.",
    "Currently, I'm expanding my horizon into AI tools and workflows — because I believe the most interesting futures are built by people who learn across disciplines."
  ],
  traits: ["Clean Code", "Pixel Perfect", "Fast Learner", "Creative Thinker", "Detail-Oriented"]
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    icon: "Code",
    skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "React", "Next.js", "Tailwind CSS", "Framer Motion", "Responsive Design"],
    color: "from-blue-500 to-indigo-600"
  },
  {
    id: "programming",
    title: "Programming Languages",
    icon: "Terminal",
    skills: ["Python", "C Programming", "TypeScript", "Basic SQL", "Git & GitHub"],
    color: "from-purple-500 to-pink-600"
  },
  {
    id: "design",
    title: "UI/UX Design",
    icon: "Palette",
    skills: ["Figma", "UI Design", "UX Principles", "Color Theory", "Typography", "Wireframing", "Prototyping"],
    color: "from-pink-500 to-rose-600"
  },
  {
    id: "creative",
    title: "Creative & Video",
    icon: "Video",
    skills: ["Adobe Photoshop", "Canva", "Graphic Design", "Motion Graphics", "Thumbnail Design"],
    color: "from-orange-500 to-amber-600"
  },
  {
    id: "ai",
    title: "AI & Emerging Tools",
    icon: "Sparkles",
    skills: ["ChatGPT", "Cloud AI", "Google AI Studio", "Prompt Engineering"],
    color: "from-cyan-500 to-teal-600"
  },
  {
    id: "other",
    title: "Other Core Skills",
    icon: "Star",
    skills: ["Problem Solving", "Communication", "Adaptability", "Collaboration"],
    color: "from-green-500 to-emerald-600"
  }
];

export const PROJECTS: Project[] = [
  {
    id: "portfolio",
    title: "Premium Portfolio Website",
    category: "Web Dev",
    description: "A premium, fully responsive, animation-driven portfolio built with Next.js & Tailwind, achieving sleek glassmorphic aesthetics and structured styling.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    liveUrl: "#",
    githubUrl: "https://github.com/X-Devhub",
    image: "portfolio_thumbnail"
  },
  {
    id: "design-system",
    title: "UI Design System",
    category: "UI Design",
    description: "A comprehensive core design framework constructed in Figma containing 200+ responsive atomic components, global design tokens, and documentation guidelines.",
    tech: ["Figma", "Design Systems", "Typography", "UX Rules"],
    liveUrl: "#",
    githubUrl: "https://github.com/X-Devhub",
    image: "design_system_thumbnail"
  },
  {
    id: "brand-identity",
    title: "Brand Identity Design",
    category: "Creative",
    description: "Full modern brand identity packages for startups including logo files, balanced color palettes, expressive typographical grids, and complete visual guidelines.",
    tech: ["Photoshop", "Brand Design", "Canva", "Graphic Design"],
    liveUrl: "#",
    githubUrl: "https://github.com/X-Devhub",
    image: "brand_identity_thumbnail"
  },
  {
    id: "video-motion",
    title: "Creative Video Edits",
    category: "Creative",
    description: "Cinematic digital edits and tech logs highlighting custom animations, tailored soundscaping and narrative cuts designed for engaging audiences on popular search feeds.",
    tech: ["Motion Graphics", "YouTube Tube Edits", "Thumbnail Design"],
    liveUrl: "https://youtube.com",
    image: "video_editing_thumbnail"
  },
  {
    id: "ai-prompt-sandbox",
    title: "AI Prompt Sandbox",
    category: "Other",
    description: "A structured playground of fine-tuned system contexts & chains that utilize zero-shot prompting techniques to orchestrate smart, context-sensitive responses.",
    tech: ["Google AI Studio", "Claude", "ChatGPT API", "JSON Schema"],
    liveUrl: "#",
    githubUrl: "https://github.com/X-Devhub",
    image: "ai_sandbox_thumbnail"
  },
  {
    id: "c-algorithms",
    title: "DSA in CompSci",
    category: "Web Dev",
    description: "A set of highly performance-optimized custom algorithms, linear memory arrays, and binary trees built in compliance with C academic modules standard.",
    tech: ["C Programming", "Algorithms", "Binary Trees", "GDB Debugging"],
    liveUrl: "#",
    githubUrl: "https://github.com/X-Devhub",
    image: "dsa_thumbnail"
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: "freelance-dev",
    role: "Freelance Frontend Developer & Designer",
    company: "Self-Employed",
    period: "2023 – Present",
    type: "Freelance",
    description: "Building custom client websites and designing polished visual content across various creative streams. Specialized in responsive, modern web interfaces and functional brand identities.",
    highlights: ["Delivered 10+ client projects successfully", "Fitted seamless responsive frontend layouts", "Created unified visual and typographical guidelines"]
  },
  {
    id: "video-creator",
    role: "Video Editor & Content Creator",
    company: "YouTube / Social Media",
    period: "2022 – Present",
    type: "Creative",
    description: "Creating and editing video content focused on technology, application design, and continuous development pathways. Managed the full production cycles from early scripts to rendering.",
    highlights: ["Integrated custom color grading schemes", "Designed high-CTR click-through thumbnails", "Compiled narrative audio with matching visual guides"]
  },
  {
    id: "ui-ux-design",
    role: "UI/UX Designer",
    company: "Personal Projects & Practice",
    period: "2022 – Present",
    type: "Design",
    description: "Designing modern high-fidelity screens, testing design tokens inside Figma, researching popular web platform layouts, and executing clean grid systems.",
    highlights: ["Designed 50+ rich interface screens", "Formulated custom design systems", "Spearheaded user research and wireframing best practices"]
  }
];

export const EDUCATION_LIST: Education[] = [
  {
    id: "bcs",
    degree: "Bachelor of Computer Science (BCS) / BSc. CSIT",
    institution: "Nanjing Normal University, China",
    period: "2022 – Present (Expected 2026)",
    status: "Currently Enrolled",
    subjects: ["Data Structures & Algorithms", "Object-Oriented Programming", "Web Technologies", "Database Management", "Computer Networks", "Software Engineering"],
    achievement: "Actively pursuing frontend engineering and responsive designer workflows alongside formal core theory."
  },
  {
    id: "online",
    degree: "Online Learning & Self-Development",
    institution: "Udemy, Coursera, freeCodeCamp & Frontend Mentor",
    period: "2022 – Present",
    status: "Continuous Learner",
    subjects: ["React & Next.js Advanced Architecture", "UI/UX Design Fundamentals", "Python Programming", "Tailwind CSS Mastery", "Figma Design Tokens"],
    achievement: "Believer in continuous training — proving that dedicated skill development paves the ultimate professional path."
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "cert-1",
    title: "Responsive Web Design Certification",
    issuer: "freeCodeCamp",
    date: "2023",
    verifyUrl: "https://freecodecamp.org"
  },
  {
    id: "cert-2",
    title: "JavaScript Algorithms & Data Structures",
    issuer: "freeCodeCamp",
    date: "2023",
    verifyUrl: "https://freecodecamp.org"
  },
  {
    id: "cert-3",
    title: "The Complete React Developer Course",
    issuer: "Udemy",
    date: "2023",
    verifyUrl: "https://udemy.com"
  },
  {
    id: "cert-4",
    title: "UI/UX Design Fundamentals",
    issuer: "Coursera / Google",
    date: "2023",
    verifyUrl: "https://coursera.org"
  },
  {
    id: "cert-5",
    title: "Python for Everybody Specialization",
    issuer: "Coursera / University of Michigan",
    date: "2022",
    verifyUrl: "https://coursera.org"
  },
  {
    id: "cert-6",
    title: "Tailwind CSS From Scratch",
    issuer: "Udemy",
    date: "2023",
    verifyUrl: "https://udemy.com"
  }
];
