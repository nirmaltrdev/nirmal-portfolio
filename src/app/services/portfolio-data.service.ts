import { Injectable } from '@angular/core';

export interface Project {
  title: string;
  description: string[];
  technologies: string[];
  icon: string;
  github?: string;
  demo?: string;
}

export interface SkillGroup {
  category: string;
  icon: string;
  skills: string[];
}

export interface Experience {
  role: string;
  company: string;
  duration: string;
  description: string[];
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
}

export interface Certification {
  name: string;
  issuer: string;
}

export interface Publication {
  title: string;
  authors: string;
  date: string;
  doi: string;
  url?: string;
}

export interface Membership {
  name: string;
  role: string;
}

export interface Achievement {
  title: string;
  description: string;
  icon: string;
}

@Injectable({
  providedIn: 'root'
})
export class PortfolioDataService {

  coreCompetencies: string[] = [
    'Full-Stack Development (Angular, PHP, MySQL)',
    'Angular and TypeScript Frontends',
    'PHP Application Development',
    'REST API Design and Integration',
    'MySQL Database Design and Optimization',
    'Linux and AWS EC2 Deployment',
    'Apache Configuration',
    'Production Support and Troubleshooting',
    'Third-Party API Integration',
    'Application Security (JWT, RBAC)',
    'Enterprise CRM Development',
    'Team Mentoring and Client Communication'
  ];

  // Kept in step with the resume (resume/resume.html)
  skills: SkillGroup[] = [
    {
      category: 'Frontend',
      icon: 'layout',
      skills: ['Angular 15', 'TypeScript', 'RxJS', 'NgRx', 'Reactive Forms', 'HTTP Interceptors', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS']
    },
    {
      category: 'Backend',
      icon: 'database',
      skills: ['PHP 8 (7.4 / 8.0)', 'CodeIgniter 4', 'REST APIs', 'JSON', 'cURL', 'Java', 'Spring Boot']
    },
    {
      category: 'Databases',
      icon: 'hdd',
      skills: ['MySQL 8', 'MariaDB', 'Schema Design', 'Complex SQL (joins, subqueries, transactions)', 'Indexing and Query Optimization', 'Migrations', 'Backup and Restore']
    },
    {
      category: 'Cloud and Hosting',
      icon: 'server',
      skills: ['Linux', 'AWS EC2', 'AWS S3', 'Apache (mod_rewrite, .htaccess)', 'Cron Jobs', 'SSH']
    },
    {
      category: 'Integrations',
      icon: 'plug',
      skills: ['WhatsApp Cloud API and Webhooks', 'Firebase Cloud Messaging', 'OpenAI API', 'Yeastar PBX', 'Socket.IO', 'WebSockets']
    },
    {
      category: 'Security',
      icon: 'shield',
      skills: ['JWT', 'Role-Based Access Control', 'CORS', 'IP Allow-Listing', 'Secure File Upload Validation']
    },
    {
      category: 'Tools',
      icon: 'screwdriver-wrench',
      skills: ['Git', 'GitHub', 'Postman', 'PHPUnit', 'PHPStan', 'MySQL Workbench', 'VS Code', 'mPDF']
    }
  ];

  achievements: Achievement[] = [
    {
      title: 'SQL query optimization',
      description: 'Reduced a core CRM search query from over 60 seconds to under 2 seconds (over 95% faster) through SQL query optimization.',
      icon: 'fas fa-bolt'
    },
    {
      title: 'Production CRM ownership',
      description: 'Owned and supported a production CRM used daily by automobile service centers in Abu Dhabi and Dubai since 2023.',
      icon: 'fas fa-car'
    },
    {
      title: 'Third-party integrations',
      description: 'Integrated 5 external platforms into one CRM: WhatsApp Cloud API, Firebase Cloud Messaging, AWS S3, OpenAI and Yeastar PBX.',
      icon: 'fas fa-plug'
    },
    {
      title: 'WhatsApp bulk messaging engine',
      description: 'Built an automated WhatsApp bulk messaging engine that runs every minute through Linux cron, with throttling and error handling.',
      icon: 'fab fa-whatsapp'
    },
    {
      title: 'Codebase consolidation plan',
      description: 'Planned the consolidation of two production codebases into a shared core with environment-specific modules.',
      icon: 'fas fa-code-branch'
    },
    {
      title: 'Mentoring',
      description: 'Mentored 2–4 developers through code reviews and technical guidance.',
      icon: 'fas fa-users'
    }
  ];

  projects: Project[] = [
    {
      title: 'Enterprise CRM for Automobile Service Centers (UAE)',
      description: [
        'Production CRM owned since joining LogicInfeel, used daily by service centers in Abu Dhabi and Dubai. It supports the full customer cycle: customer management, lead intake, appointments, workshop operations and job cards, quotations, follow-up and customer retention.',
        'Customer retention features: service reminders, customer recall, lost customer tracking, WhatsApp campaigns and bulk messaging.',
        'Real-time WhatsApp chat with Socket.IO, push notifications with Firebase, call-center integration with Yeastar PBX, AI-powered chat summaries and lead scoring with OpenAI, plus dashboards and PDF reporting across modules.',
        'Runs as two separate production environments with a shared core and region-specific modules, each with its own live and test setup.'
      ],
      technologies: ['Angular 15', 'TypeScript', 'PHP', 'CodeIgniter 4', 'MySQL', 'Java', 'Spring Boot', 'REST APIs', 'AWS EC2', 'AWS S3', 'Apache', 'Linux', 'Socket.IO'],
      icon: 'user-switch',
      github: 'https://github.com/nirmaltrdev'
    },
    {
      title: 'Vehicle Inspection and Job Card Management System',
      description: [
        'Developed a Java Spring Boot companion module to the CRM that lets inspectors create inspection reports linked to job cards, generate PDF reports and share them externally.',
        'Designed time-bound token validation so shared report links expire without exposing the rest of the CRM.',
        'Integrated S3 file storage and job card data with the CRM backend through secure REST APIs.'
      ],
      technologies: ['Java', 'Spring Boot', 'REST APIs', 'AWS S3', 'Token-Based Authentication'],
      icon: 'car',
      github: 'https://github.com/nirmaltrdev'
    }
  ];

  experiences: Experience[] = [
    {
      role: 'Software Engineer',
      company: 'LogicInfeel, Thiruvananthapuram, Kerala, India',
      duration: 'Feb 2023 – Present',
      description: [
        "Build and maintain the company's main production CRM for a UAE automobile dealer group across an Angular 15 frontend, a CodeIgniter 4 REST API and MySQL (see Projects).",
        'Built Angular screens with TypeScript and reactive forms, including live line-item and labour-discount totals for multi-version service quotations, and used NgRx for session state and the real-time incoming-call popup for call-center agents.',
        'Stopped duplicate WhatsApp quote sends by adding RxJS exhaustMap and debounceTime to the submit flow, and attach the JWT to every API call through an Angular HTTP interceptor.',
        'Built and maintain the REST API with JWT authentication, role-based access control, IP allow-listing, CORS, file upload validation and a user activity audit log; tested and documented the APIs with Postman.',
        'Built the WhatsApp Cloud API webhook gateway (inbound messages and media, templates, automatic lead creation for unknown numbers) with agent alerts through Firebase Cloud Messaging and Google OAuth2, and integrated AWS S3, OpenAI and Yeastar PBX call events over PHP cURL.',
        'Design and maintain MySQL databases across two production environments and their test setups, including a shared common database, schema design, migrations and transactional Excel bulk imports that roll back on failure.',
        'Built scheduled jobs with CodeIgniter Spark commands and Linux cron (per-minute WhatsApp bulk sender, appointment status updates, background S3 uploads) and mPDF reports for job cards, quotations and inspections.',
        'Deploy and support releases on Linux AWS EC2 with separate live and test environments; configured Apache mod_rewrite for routing, redirects and JWT header handling, and hardened upload directories against script execution.',
        'Audited two production backend codebases and planned a shared core with environment-specific modules; work directly with client stakeholders on requirements, testing and production issues.'
      ]
    },
    {
      role: 'Software Engineer',
      company: 'Bitbridge Technologies, Thiruvananthapuram, Kerala, India',
      duration: 'Jul 2022 – Feb 2023',
      description: [
        'Developed authentication systems and reusable frontend modules for web applications.',
        'Built responsive user interfaces and integrated REST APIs between frontend and backend services.',
        'Delivered features on schedule with backend teams in an Agile workflow.'
      ]
    }
  ];

  education: Education[] = [
    {
      degree: 'B.Tech in Computer Science and Engineering',
      institution: 'APJ Abdul Kalam Technological University',
      year: '2021'
    }
  ];

  certifications: Certification[] = [
    { name: 'AWS Development Tools and Services', issuer: 'AWS' },
    { name: 'Java Programming Masterclass', issuer: 'Udemy' },
    { name: 'Certified Secure Computer User', issuer: 'EC-Council' },
    { name: 'Cybersecurity and IoT', issuer: 'Coursera' },
    { name: 'Google Analytics for Beginners', issuer: 'Google' }
  ];

  publications: Publication[] = [
    {
      title: 'Healthcare Data Fusion',
      authors: 'Adithya Jayaprakash Pillai, Nirmal T R, Asif Ali, Asni KK',
      date: 'July 2021',
      doi: '10.17577/IJERTCONV9IS13031',
      url: 'https://www.ijert.org/healthcare-data-fusion'
    }
  ];

  memberships: Membership[] = [
    { name: 'IEEE', role: 'Associate Member' },
    { name: 'CSI', role: 'Associate Member' }
  ];

  constructor() { }
}
