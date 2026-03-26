export interface NavLink {
  label: string;
  sectionId: string;
}

export interface StatCard {
  value: string;
  label: string;
}

export interface HeroData {
  name: string;
  title: string;
  bio: string;
  photoUrl: string;
  stats: StatCard[];
}

export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface Project {
  title: string;
  company: string;
  role: string;
  period: string;
  techTags: string[];
  description: string;
  achievements: string[];
}

export interface ContactLink {
  type: 'email' | 'linkedin' | 'instagram';
  label: string;
  url: string;
  icon: string;
}

export interface FooterData {
  ownerName: string;
  socialLinks: ContactLink[];
}

export interface PortfolioData {
  navLinks: NavLink[];
  hero: HeroData;
  skillCategories: SkillCategory[];
  projects: Project[];
  contactHeading: string;
  contactDescription: string;
  contactLinks: ContactLink[];
  footer: FooterData;
}

export const PORTFOLIO_DATA: PortfolioData = {
  navLinks: [
    { label: 'Home', sectionId: 'home' },
    { label: 'Skills', sectionId: 'skills' },
    { label: 'Experience', sectionId: 'projects' },
    { label: 'Contact', sectionId: 'contact' },
  ],

  hero: {
    name: 'Vignesh Kumaravel',
    title: 'Full Stack Software Engineer',
    bio: 'High-impact Full Stack Software Engineer with 3+ years of experience in Java, Spring Boot, and Angular. Specialized in developing Microservices and RESTful APIs for the banking sector, including Loan Origination Systems and Credit Card Base Products. Proven track record in Database Optimization, OAuth 2.0 security, and CI/CD automation.',
    photoUrl: 'profile.jpeg',
    stats: [
      { value: '3+', label: 'Years Experience' },
      { value: '2+', label: 'Enterprise Projects' },
      { value: '2', label: 'Promotions' },
      { value: '7.62', label: 'GPA' },
    ],
  },

  skillCategories: [
    {
      name: 'Languages & Frameworks',
      skills: [
        'Java 8',
        'Spring Boot',
        'Spring MVC',
        'Spring Data JPA',
        'Hibernate',
        'Angular 17',
        'TypeScript',
        'RxJS',
        'JavaScript',
        'HTML5',
        'CSS3',
        'SCSS',
      ],
    },
    {
      name: 'Backend & Security',
      skills: [
        'Microservices Architecture',
        'RESTful APIs',
        'JDBC',
        'OAuth 2.0',
        'JWT Authentication',
      ],
    },
    {
      name: 'Databases',
      skills: ['Oracle', 'PostgreSQL', 'SQL Query Tuning'],
    },
    {
      name: 'Tools & DevOps',
      skills: [
        'Jenkins (CI/CD)',
        'Git',
        'Maven',
        'Postman',
        'JMeter',
        'Karma',
        'Jasmine',
        'Datadog',
        'JIRA',
        'IntelliJ IDEA',
      ],
    },
    {
      name: 'Methodologies',
      skills: ['Agile', 'Scrum', 'SDLC', 'Unit Testing', 'Product Development'],
    },
  ],

  projects: [
    {
      title: 'LOS for Security Banking of Philippines',
      company: 'Intellect Design Arena',
      role: 'Consultant (Full Stack Developer)',
      period: '06/2025 - Present',
      techTags: ['Spring Boot', 'Angular 17', 'PostgreSQL', 'OAuth 2.0', 'JWT', 'Microservices'],
      description:
        'Architected Spring Boot microservices for a Banking Loan Origination System (LOS), improving backend performance and modularity.',
      achievements: [
        'Developed responsive UI components using Angular 17, reducing page load times and enhancing user experience',
        'Integrated secure third-party APIs for credit verification using OAuth 2.0 and JWT protocols',
        'Optimized SQL queries in PostgreSQL and analyzed execution plans to identify indexing bottlenecks, significantly reducing data retrieval latency',
        'Actively resolved production incidents and critical defects in core loan processing modules, performing Root Cause Analysis (RCA) and deploying hotfixes with zero downtime',
      ],
    },
    {
      title: 'Credit Cards Product Implementation',
      company: 'Intellect Design Arena',
      role: 'Associate Consultant (Full Stack Developer)',
      period: '06/2023 - 06/2025',
      techTags: ['Java', 'Angular 17', 'SCSS', 'Karma', 'Jasmine', 'JMeter', 'Jenkins'],
      description:
        'Developed Java-based APIs and UI components for Card Management Systems (CMS) covering Debit, Credit, and Corporate products.',
      achievements: [
        'Implemented comprehensive unit test suites using Karma and Jasmine, achieving high code coverage for Angular components and services',
        'Migrated legacy modules from Angular 16 to v17, adopting SCSS for improved maintainability and design consistency',
        'Established automated performance testing using JMeter within Jenkins CI/CD pipelines to ensure core product stability',
        'Translated Figma designs into pixel-perfect, accessible web components while ensuring full multilingual support for global deployments',
      ],
    },
  ],

  contactHeading: 'Get in Touch',
  contactDescription:
    "I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out through any of the channels below.",

  contactLinks: [
    {
      type: 'email',
      label: 'vigneshvks003@gmail.com',
      url: 'mailto:vigneshvks003@gmail.com',
      icon: '✉️',
    },
    {
      type: 'linkedin',
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/vignesh-kumaravel-a93336242',
      icon: '🔗',
    },
  ],

  footer: {
    ownerName: 'Vignesh Kumaravel',
    socialLinks: [
      {
        type: 'linkedin',
        label: 'LinkedIn',
        url: 'https://linkedin.com/in/vignesh-kumaravel-a93336242',
        icon: '🔗',
      },
      {
        type: 'email',
        label: 'Email',
        url: 'mailto:vigneshvks003@gmail.com',
        icon: '✉️',
      },
    ],
  },
};
