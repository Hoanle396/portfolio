// All portfolio content lives here — edit this file to update the site.

export const site = {
  url: "https://hooandev.cv",
  title: "Hoan Le — Fullstack Developer",
  description:
    "Hoan Le is a fullstack developer in Da Nang, Vietnam, building fast, reliable web products with React, Next.js, NestJS and Go.",
};

export const profile = {
  name: "Lê Hữu Hoàn",
  displayName: "Hoan Le",
  role: "Fullstack Developer",
  company: "Var Meta",
  companyRole: "Software Engineer",
  hometown: "Ha Tinh, Vietnam",
  location: "Da Nang, Vietnam",
  timeZone: "Asia/Ho_Chi_Minh",
  birthYear: 2002,
  avatar: "https://avatars.githubusercontent.com/u/89791546",
  email: "hoanle396@gmail.com",
  intro:
    "I'm Hoan, a fullstack developer based in Da Nang, Vietnam. I turn ideas into fast, reliable products — React & Next.js on the front, NestJS & Go on the back, Docker & Kubernetes underneath.",
  about: [
    "I'm a fullstack developer born in 2002, originally from Ha Tinh and now a Software Engineer at Var Meta in Da Nang.",
    "I love taking an idea all the way to production: polished interfaces, solid APIs, and the infrastructure that keeps them running — with a bit of Web3 along the way.",
    "Outside of work I maintain open-source libraries, solve algorithm problems and listen to a lot of music.",
  ],
  funFact: "Team camelCase. snake_case makes me a little uncomfortable.",
  stats: [
    { value: "5+", label: "Years coding" },
    { value: "59+", label: "Public repos" },
    { value: "30+", label: "Technologies" },
    { value: "3", label: "OSS packages" },
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/Hoanle396", icon: "github" },
    { label: "Telegram", href: "https://t.me/lhhoan", icon: "telegram" },
    { label: "Facebook", href: "https://facebook.com/hoanle396", icon: "facebook" },
    { label: "Discord", href: "https://discord.com/users/934653009479217282", icon: "discord" },
  ],
} as const;

export type SkillGroup = { name: string; items: string[] };

export const skills: SkillGroup[] = [
  { name: "Frontend", items: ["TypeScript", "React", "Next.js", "Vue / Nuxt", "Redux", "Zustand", "React Query", "Tailwind CSS", "Sass", "MUI"] },
  { name: "Backend", items: ["Node.js", "NestJS", "Express", "Go", "Java / Spring", "PHP / Laravel", "Python / Flask", "C#", "GraphQL", "SQL", "Kafka"] },
  { name: "Mobile", items: ["React Native", "Kotlin"] },
  { name: "DevOps", items: ["Git", "Docker", "Kubernetes", "Vercel"] },
  { name: "Web3 & Games", items: ["Solidity", "Unity", "Godot"] },
];

export type Preview = "ui" | "qr" | "framework" | "logger" | "pdf" | "plate";

export type Project = {
  name: string;
  description: string;
  tags: string[];
  repo?: string;
  live?: string;
  preview?: Preview;
};

export const featuredProject: Project = {
  name: "Nexus Code",
  description:
    "An AI-powered code review SaaS. It learns from team feedback, understands business context, and supports team collaboration with Web3 (USDC) payments.",
  tags: ["Next.js", "NestJS", "AI", "Web3"],
  repo: "https://github.com/Hoanle396/nexus-code",
  live: "https://nexus-code.hoanle.app/",
};

export const projects: Project[] = [
  {
    name: "Nexus UI",
    preview: "ui",
    description: "A modern React component library built on top of Tailwind CSS.",
    tags: ["React", "Tailwind", "TypeScript"],
    repo: "https://github.com/Hoanle396/nexus-ui",
  },
  {
    name: "viet-qr",
    preview: "qr",
    description: "Node.js library that generates bank-transfer QR codes following the VietQR / NAPAS standard.",
    tags: ["Node.js", "npm", "Fintech"],
    repo: "https://github.com/Hoanle396/viet-qr",
    live: "https://www.npmjs.com/package/@hoanle396/viet-qr",
  },
  {
    name: "hdrajs",
    preview: "framework",
    description: "A TypeScript web framework for Node.js with dependency injection, decorators, validation, middleware and a CLI.",
    tags: ["TypeScript", "Node.js", "Framework"],
    repo: "https://github.com/Hoanle396/hdrajs",
    live: "https://www.npmjs.com/package/hdrajs",
  },
  {
    name: "logger",
    preview: "logger",
    description: "Structured logging for Go with customizable prefixes and multiple log levels.",
    tags: ["Go", "Open source"],
    repo: "https://github.com/Hoanle396/logger",
  },
  {
    name: "Image to PDF",
    preview: "pdf",
    description: "An Android app that converts images into PDF files.",
    tags: ["Kotlin", "Android"],
    repo: "https://github.com/Hoanle396/Image-To-Pdf",
  },
  {
    name: "License Plate Detection",
    preview: "plate",
    description: "Vehicle license plate recognition using SVM-based machine learning in Python.",
    tags: ["Python", "ML"],
    repo: "https://github.com/Hoanle396/SVM-Detection-License-Plate",
  },
];

export const openSource = [
  { name: "@hoanle396/viet-qr", note: "VietQR codes for Node.js", href: "https://www.npmjs.com/package/@hoanle396/viet-qr" },
  { name: "hdrajs", note: "TypeScript web framework", href: "https://www.npmjs.com/package/hdrajs" },
  { name: "hoanle396/logger", note: "Structured logging for Go", href: "https://github.com/Hoanle396/logger" },
];

export type Milestone = { period: string; title: string; place: string; description: string; tags: string[] };

// Add or edit milestones (education, previous companies…) here.
export const experience: Milestone[] = [
  {
    period: "Now",
    title: "Software Engineer",
    place: "Var Meta · Da Nang",
    description:
      "Building fullstack products: React/Next.js interfaces, NestJS and Go services, Web3 integrations, shipped with Docker and Kubernetes.",
    tags: ["Next.js", "NestJS", "Go", "Web3"],
  },
  {
    period: "Ongoing",
    title: "Open-source maintainer",
    place: "GitHub · npm",
    description: "Writing and maintaining public libraries — viet-qr, hdrajs, a Go logger and Nexus UI — plus learning projects shared with the community.",
    tags: ["TypeScript", "Go", "npm"],
  },
  {
    period: "2021",
    title: "Where it started",
    place: "Self-taught & side projects",
    description: "Explored everything: Java Spring, Laravel, Android with Kotlin, machine learning in Python, Unity games — and competitive programming.",
    tags: ["Java", "Kotlin", "Python", "C++"],
  },
];

export const nav = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "stack", label: "Stack" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];
