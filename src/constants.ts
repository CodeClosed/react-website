import { 
  Code2, 
  Cpu, 
  Globe, 
  Mail, 
  Github, 
  Linkedin, 
  GraduationCap, 
  Award, 
  Terminal, 
  Layout, 
  Layers,
  ExternalLink,
  ChevronRight,
  Database,
  Braces
} from 'lucide-react';

export const DATA = {
  name: "Vihaan Varshney",
  role: "Problem Solver & Quick Learner",
  tagline: "Building elegant solutions at the intersection of clean code and intelligent systems.",
  status: "Open to Internship Opportunities",
  email: "vihaan.varshney@outlook.com",
  links: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
  },
  about: {
    pronouns: "He/Him",
    focus: "Problem Solving",
    languages: "English & Hindi",
    availability: "Available for Internships",
    description: "I am a B.Tech – Computer Science and Engineering student at VIT Vellore with a strong foundation in programming and problem-solving. My journey in tech is driven by a curiosity to understand how complex systems work and a passion for building user-centric solutions. I have hands-on experience with Python, C++, Java, and web technologies. Currently, I am focusing on bridging the gap between robust backend logic and intuitive frontend design, while actively exploring the realms of Artificial Intelligence and Machine Learning.",
  },
  skills: [
    {
      category: "Languages",
      icon: Code2,
      items: ["Python", "Java", "C / C++", "JavaScript"]
    },
    {
      category: "Web Development",
      icon: Globe,
      items: ["HTML5", "CSS3", "WordPress", "React", "Tailwind CSS"]
    },
    {
      category: "Tools & Platforms",
      icon: Terminal,
      items: ["Git & GitHub", "VS Code", "Gemini CLI"]
    }
  ],
  projects: [
    {
      title: "Portfolio Website",
      description: "A personal portfolio website built with React and Tailwind CSS, featuring dark/light theming, glassmorphism design, and interactive animations.",
      tech: ["React", "Tailwind CSS", "Motion"],
      featured: true,
      link: "#",
      github: "#"
    },
    {
      title: "AI/ML Exploration",
      description: "New projects in development focusing on bridging backend logic with intelligent systems. Stay tuned for updates.",
      tech: ["Python", "AI/ML"],
      featured: false,
      link: "#",
      github: "#"
    }
  ],
  education: [
    {
      year: "2025",
      gpa: "9.27",
      title: "Semester 3",
      institution: "VIT Vellore",
      description: "Advanced curriculum strengthening object-oriented programming in Java, algorithmic thinking, data structure implementation, digital logic, and mathematical foundations.",
      tags: ["Java", "DSA", "Digital Systems", "Linear Algebra", "Discrete Math"]
    },
    {
      year: "2025",
      gpa: "9.45",
      title: "Semester 2",
      institution: "VIT Vellore",
      description: "Rigorous curriculum advancing proficiency in structured and object-oriented programming, strengthening mathematical foundation in differential equations.",
      tags: ["OOP", "Diff Equations", "Quantitative Skills"]
    },
    {
      year: "2024",
      gpa: "9.12",
      title: "Semester 1",
      institution: "VIT Vellore",
      description: "Foundational curriculum with hands-on Python problem solving, analytical and mathematical reasoning via calculus.",
      tags: ["Python", "Calculus", "Problem Solving"]
    },
    {
      year: "2024",
      gpa: "94.33%",
      title: "Class 12 (CBSE)",
      institution: "Gurukul The School",
      description: "Higher secondary education in the Science stream, specializing in Computer Science. Built a strong foundation in programming and analytical thinking.",
      tags: ["Computer Science", "Science Stream"]
    }
  ],
  certifications: [
    {
      title: "CS50P",
      year: "2024",
      subtitle: "Intro to Programming with Python",
      issuer: "Harvard University",
      tags: ["Python", "HarvardX", "Verified"]
    }
  ]
};
