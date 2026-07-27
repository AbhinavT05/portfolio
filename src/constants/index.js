// ── Personal Links ─────────────────────────────────────────────────────────
export const LINKS = {
  github:   'https://github.com/abhinavT05',
  linkedin: 'https://linkedin.com/in/akt752',
  leetcode: 'https://leetcode.com/abhinavT05',
  email:    'mailto:abhinavtiwary2005@email.com',
  resume:   '/resume.pdf',
}

// ── EmailJS ─────────────────────────────────────────────────────────────────
export const EMAILJS = {
  serviceId:  'YOUR_SERVICE_ID',
  templateId: 'YOUR_TEMPLATE_ID',
  publicKey:  'YOUR_PUBLIC_KEY',
}

// ── Navigation ───────────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { label: 'About',        href: '#about' },
  { label: 'Skills',       href: '#skills' },
  { label: 'Experience',   href: '#experience' },
  { label: 'Projects',     href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact',      href: '#contact' },
]

// ── Skills ───────────────────────────────────────────────────────────────────
export const SKILLS = {
  Languages: [
    { name: 'C++',        icon: '⚙️' },
    { name: 'Java',       icon: '☕' },
    { name: 'JavaScript', icon: '⚡' },
    { name: 'Python',     icon: '🐍' },
    { name: 'SQL',        icon: '🗄️' },
  ],
  Technologies: [
    { name: 'React',     icon: '⚛️' },
    { name: 'Node.js',   icon: '🟢' },
    { name: 'Express',   icon: '🚂' },
    { name: 'MongoDB',   icon: '🍃' },
    { name: 'Next.js',   icon: '▲' },
    { name: 'Git',       icon: '🔀' },
    { name: 'REST APIs', icon: '🌐' },
    { name: 'JWT',       icon: '🔐' },
    { name: 'Tailwind',  icon: '🎨' },
  ],
  Concepts: [
    { name: 'DSA',             icon: '🧠' },
    { name: 'OOP',             icon: '🏗️' },
    { name: 'DBMS',            icon: '💾' },
    { name: 'OS',              icon: '💻' },
    { name: 'Networks',        icon: '🌍' },
    { name: 'System Design',   icon: '📐' },
  ],
}

// ── Projects ─────────────────────────────────────────────────────────────────
export const PROJECTS = [
  {
    title: 'LoanFlow',
    tagline: 'Full Stack Loan Management System',
    description:
      'End-to-end loan management platform with role-based access, EMI calculator, real-time analytics, and multi-stage approval workflows.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'JWT', 'Recharts'],
    features: ['JWT Authentication', 'Role-Based Access', 'EMI Calculator', 'Analytics Dashboard', 'Loan Approval Workflow'],
    live: 'https://your-loanflow-demo.vercel.app',
    github: 'https://github.com/YOUR_GITHUB_USERNAME/loanflow',
    accent: '#3b6ef6',
    icon: '💳',
  },
  {
    title: 'MediPredict',
    tagline: 'ML-Powered Disease Prediction System',
    description:
      'Full-stack machine learning app that predicts 41 diseases from 132 symptoms using a Random Forest classifier with 5-fold cross-validation and GridSearchCV tuning.',
    tech: ['Python', 'FastAPI', 'Scikit-learn', 'React', 'Tailwind', 'Render'],
    features: ['Random Forest Classifier', '5-Fold Cross-Validation', 'GridSearchCV Tuning', 'Confidence Scoring', 'REST API'],
    live: 'https://medical-symptom-predictor.vercel.app',
    github: 'https://github.com/abhinavT05/medical-symptom-predictor',
    accent: '#ec4899',
    icon: '🩺',
  },
  {
    title: 'Attendance Tracker',
    tagline: 'Smart Attendance & Risk Analytics',
    description:
      'Intelligent attendance management system with predictive risk analysis, visual dashboards, and real-time sync via MongoDB Atlas.',
    tech: ['JavaScript', 'Node.js', 'MongoDB', 'HTML', 'CSS'],
    features: ['Attendance Analytics', 'Risk Prediction', 'Authentication', 'MongoDB Atlas', 'Responsive Dashboard'],
    live: 'https://your-attendance-demo.vercel.app',
    github: 'https://github.com/YOUR_GITHUB_USERNAME/attendance-tracker',
    accent: '#22c55e',
    icon: '📊',
  },
  {
    title: 'PathFinder',
    tagline: 'Interactive Graph Algorithm Visualizer',
    description:
      'Real-time visualization of shortest-path algorithms including Dijkstra and Bellman-Ford on interactive graphs. Built for clarity and performance.',
    tech: ['React', 'JavaScript', 'Canvas API'],
    features: ["Dijkstra's Algorithm", 'Bellman-Ford', 'Graph Visualization', 'Step-by-step Walkthrough'],
    live: 'https://your-pathfinder-demo.vercel.app',
    github: 'https://github.com/YOUR_GITHUB_USERNAME/pathfinder',
    accent: '#f59e0b',
    icon: '🗺️',
  },
]

// ── Experience ────────────────────────────────────────────────────────────────
export const EXPERIENCE = [
  {
    role: 'Network Engineering Intern',
    company: 'BSNL',
    period: 'Summer 2025',
    description:
      'Worked with network engineers on live telecommunications infrastructure. Gained hands-on exposure to optical fiber systems, broadband architecture, and enterprise routing and switching protocols.',
    skills: ['Optical Fiber', 'Broadband', 'Routing', 'Switching', 'Network Infrastructure', 'Telecom Networks'],
  },
]

// ── Achievements ──────────────────────────────────────────────────────────────
export const ACHIEVEMENTS = [
  //{ value: 150,  suffix: '+', label: 'Problems Solved',       sub: 'LeetCode · GFG · HackerRank', icon: '🧩' },
  { value: 8.2,  suffix: '',  label: 'CGPA',                  sub: 'Information Science & Engg.', icon: '🎓', decimal: true },
  { value: 4,    suffix: '',  label: 'Projects Shipped',       sub: 'Full-stack + ML production',  icon: '🚀' },
  { value: 2,    suffix: '',  label: 'Certifications',         sub: 'SQL · Forage SWE Simulation',  icon: '🏅' },
]
