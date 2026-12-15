export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const SITE_CONFIG = {
  monogram: 'SP',
  name: 'Snehil Priyam',
  roleLine: 'Python Developer | AI/ML Enthusiast | Problem Solver',
  footerRoleLine: 'Python Developer | AI/ML Enthusiast',
  footerClosingLine: 'Designed with curiosity. Built with code.',
  hero: {
    greeting: "Hi, I'm Snehil Priyam.",
    supportingLine: 'Python Developer | AI/ML Enthusiast | Problem Solver',
    description:
      'Passionate about building intelligent applications, exploring machine learning, and transforming complex problems into practical software solutions.',
    primaryCta: 'Explore My Work',
    secondaryCta: 'Download Resume',
    profilePhotoUrl: '/assets/images/Profile.png', // Drop your photo at public/assets/images/Profile.png and set '/assets/images/Profile.png'
    profileCardLabel: 'Snehil Priyam · Software Engineer',
  },
  profileModule: {
    moduleLabel: 'SP // PROFILE_MODULE',
    version: 'v2026.1',
    name: 'Snehil Priyam',
    role: 'Python Developer | AI/ML Enthusiast',
    bio: 'Building intelligent applications with Python, Machine Learning and AI.',
    ctaLabel: 'View Profile',
  },
  about: {
    eyebrow: 'About Me',
    heading: 'Turning messy real-world data into clean, reliable software.',
    paragraphs: [
      "I'm a Computer Science and Engineering undergraduate at VIT Bhopal University (2023–2027) focused on Python development, machine learning, and computer vision.",
      'I enjoy taking ideas from exploratory data analysis and model experimentation all the way to clean APIs and interactive web applications—combining strong engineering fundamentals with practical AI/ML workflows.',
    ],
    highlights: [
      { label: 'Focus', value: 'Python, Machine Learning & FastAPI' },
      { label: 'University', value: 'VIT Bhopal University (CSE, 2023–2027)' },
      { label: 'Academic Standing', value: '8.41 CGPA' },
      { label: 'Interests', value: 'Healthcare AI, Computer Vision & Applied ML' },
    ],
  },
  socials: {
    email: 'snehilpriyam.in@gmail.com',
    github: 'https://github.com/Snehil-1804',
    linkedin: 'https://linkedin.com/in/snehil-priyam-42165126a',
  },
  navItems: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'education', label: 'Education', href: '#education' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ] as NavItem[],
} as const;
