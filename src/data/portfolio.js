import {
  Code2, Globe, Github, Linkedin, Mail, Phone, MapPin,
  GraduationCap, Calendar, ExternalLink, ChevronRight,
  Cpu, Palette, Wrench, Users, Award, BookOpen,
  Layout, Terminal, Figma, Camera, Lightbulb, Target,
  Smartphone, Shield, Clock, Star
} from 'lucide-react';

export const personalInfo = {
  name: "Kirtiman Raj",
  role: "B.Tech CSE Student | Frontend Developer | Problem Solver",
  shortIntro: "I am a passionate Computer Science Engineering student at SVIET, Chandigarh, focused on building innovative web applications and solving real-world problems through technology.",
  email: "rajkirtiman024@gmail.com",
  phone: "+91 8709972185",
  github: "https://github.com/rajkirtiman",
  linkedin: "https://www.linkedin.com/in/kirtiman-raj-b44304380/",
  location: "SVIET, Chandigarh",
  resumeUrl: "#",
};

export const aboutData = {
  description: "I am a second-year Computer Science Engineering student at Swami Vivekanand Institute of Engineering & Technology (SVIET), Chandigarh. I enjoy learning new technologies, developing web applications, and creating impactful solutions. My interests include Web Development, Software Engineering, UI/UX Design, and Problem Solving.",
  cards: [
    {
      icon: GraduationCap,
      title: "Education",
      text: "B.Tech CSE, 2nd Year at SVIET, Chandigarh",
      color: "from-blue-500 to-cyan-400",
    },
    {
      icon: MapPin,
      title: "Location",
      text: "SVIET, Chandigarh",
      color: "from-purple-500 to-pink-400",
    },
    {
      icon: Code2,
      title: "Skills Focus",
      text: "Web Development, React, UI/UX Design",
      color: "from-cyan-500 to-blue-400",
    },
    {
      icon: Target,
      title: "Career Goal",
      text: "Aspiring Software Engineer building impactful solutions",
      color: "from-violet-500 to-purple-400",
    },
  ],
};

export const skillsData = [
  {
    category: "Programming Languages",
    icon: Terminal,
    color: "from-blue-500 to-cyan-400",
    skills: [
      { name: "C++", level: 75 },
      { name: "Python", level: 70 },
      { name: "JavaScript", level: 80 },
    ],
  },
  {
    category: "Web Technologies",
    icon: Globe,
    color: "from-purple-500 to-pink-400",
    skills: [
      { name: "HTML", level: 90 },
      { name: "CSS", level: 85 },
      { name: "Tailwind CSS", level: 80 },
      { name: "React.js", level: 75 },
    ],
  },
  {
    category: "Tools",
    icon: Wrench,
    color: "from-cyan-500 to-blue-400",
    skills: [
      { name: "Git", level: 70 },
      { name: "GitHub", level: 75 },
      { name: "VS Code", level: 85 },
      { name: "Canva", level: 70 },
      { name: "Photoshop", level: 60 },
    ],
  },
  {
    category: "Soft Skills",
    icon: Users,
    color: "from-violet-500 to-purple-400",
    skills: [
      { name: "Teamwork", level: 85 },
      { name: "Leadership", level: 80 },
      { name: "Communication", level: 85 },
      { name: "Problem Solving", level: 80 },
    ],
  },
];

export const projectsData = [
  {
    title: "Calculator App",
    description: "A responsive calculator application developed using modern web technologies to perform basic arithmetic operations efficiently.",
    techStack: ["HTML", "CSS", "JavaScript"],
    features: ["Responsive UI", "Arithmetic Operations", "User-Friendly Design"],
    github: "https://github.com/rajkirtiman",
    liveDemo: null,
    gradient: "from-blue-600 to-cyan-500",
    icon: Cpu,
  },
  {
    title: "CampusSahayak",
    description: "An intelligent campus assistance platform designed to help students access college information, resources, and support services efficiently.",
    techStack: ["React", "JavaScript", "Tailwind CSS"],
    features: ["Student Support", "Easy Navigation", "Resource Management"],
    github: "https://github.com/rajkirtiman",
    liveDemo: null,
    gradient: "from-purple-600 to-pink-500",
    icon: BookOpen,
  },
  {
    title: "Emergency SOS Website",
    description: "A web-based emergency response platform enabling users to quickly send SOS alerts and access emergency assistance.",
    techStack: ["React", "JavaScript", "Tailwind CSS"],
    features: ["Emergency Alerts", "Quick Access Interface", "User-Friendly Design"],
    github: "https://github.com/rajkirtiman",
    liveDemo: null,
    gradient: "from-red-600 to-orange-500",
    icon: Shield,
  },
];

export const educationData = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Swami Vivekanand Institute of Engineering & Technology (SVIET)",
    location: "Chandigarh",
    duration: "2025 – 2029",
    status: "Currently Pursuing (2nd Year)",
    icon: GraduationCap,
    color: "from-blue-500 to-purple-500",
  },
];

export const achievementsData = [
  {
    title: "Academic Projects",
    description: "Successfully developed and deployed multiple academic and personal web projects.",
    icon: Code2,
    color: "from-blue-500 to-cyan-400",
  },
  {
    title: "Technical Skills Development",
    description: "Continuously expanding expertise in modern web technologies and programming languages.",
    icon: Lightbulb,
    color: "from-purple-500 to-pink-400",
  },
  {
    title: "Web Development Learning",
    description: "Dedicated to mastering frontend development with React, Tailwind CSS, and JavaScript.",
    icon: Globe,
    color: "from-cyan-500 to-blue-400",
  },
  {
    title: "Open Source Learning",
    description: "Actively exploring open source projects and contributing to the developer community on GitHub.",
    icon: Github,
    color: "from-violet-500 to-purple-400",
  },
];

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];
