import { site } from './site';
import type es from './es';

const en: typeof es = {
  lang: 'en',
  meta: {
    title: 'Benjamín Rodríguez · DevOps Engineer',
    description:
      'Computer Science Engineer and DevOps Engineer based in Santiago, Chile. I run, automate and monitor Linux, Kubernetes and Azure infrastructure.',
  },
  nav: {
    about: 'About',
    experience: 'Experience',
    stack: 'Stack',
    projects: 'Projects',
    contact: 'Contact',
    menu: 'Menu',
    switchLang: 'Español',
    switchLangHref: '/',
    skip: 'Skip to content',
  },
  hero: {
    status: 'Available · Santiago, Chile · on-site, hybrid or remote',
    titleLines: ['DevOps focused', 'on what you', '<em>don’t see</em>:', 'things just work.'],
    intro: `I'm ${site.name}, a Computer Science Engineer at IBM Chile. I run, automate and monitor Linux, Kubernetes and Azure infrastructure for teams that need stable services.`,
    cv: 'Download CV',
    projects: 'See projects',
    portraitAlt: 'Portrait of Benjamín Rodríguez',
    scroll: 'Scroll',
  },
  metrics: [
    { value: 30, suffix: '+', label: 'environments monitored with a Checkmk platform I built from scratch' },
    { value: 2, suffix: '+ years', label: 'running pre-production and production at IBM' },
    { value: 3, suffix: ' roles', label: 'at IBM: automation, cloud and operations' },
  ],
  about: {
    eyebrow: '01 — About',
    quote: 'I like platforms where reliability and observability are not an extra, but the starting point.',
    body: 'I started by automating processes with Python, moved on to managing deployments on Azure and OpenShift, and today I run critical on-premise environments. I also lived in Denmark for 10 months on a Working Holiday, which strengthened my English and the way I work with people from other cultures.',
    pillars: [
      { title: 'Operations', text: 'Monitoring and stability of Linux infrastructure in critical environments.' },
      { title: 'Automation', text: 'CI/CD pipelines and Python to remove repetitive work.' },
      { title: 'Collaboration', text: 'Clear documentation and work with distributed teams, in Spanish or English.' },
    ],
  },
  experience: {
    eyebrow: '02 — IBM Chile',
    title: 'Experience',
    hint: 'Tap a role to see the details',
    jobs: [
      {
        when: 'January 2025 — present',
        title: 'DevOps / Systems Engineer',
        tags: ['RHEL 7/8', 'Checkmk', 'Monitoring', 'Incidents'],
        desc: 'I run on-premise pre-production and production environments on RHEL, keeping critical services available.',
        highlights: [
          'Designed and built a Checkmk monitoring platform from scratch.',
          'It now supervises more than 30 environments.',
          'Incident management and application server stability.',
        ],
      },
      {
        when: 'July 2024 — January 2025',
        title: 'DevOps Engineer · Cloud & on-prem deployments',
        tags: ['Azure', 'ARM', 'CI/CD', 'OpenShift'],
        desc: 'Project focused on managing deployments to Azure and OpenShift.',
        highlights: [
          'Infrastructure as code with ARM templates.',
          'Defined build and release pipelines.',
          'Troubleshot CI/CD issues across cloud and on-premise.',
        ],
      },
      {
        when: 'January 2024 — July 2024',
        title: 'Automation Developer · Ticket integration',
        tags: ['Python', 'OOP & SOLID', 'Azure Boards', 'APIs'],
        desc: 'A solution that keeps tickets in sync between the client’s ITSM platform and Azure Boards.',
        highlights: [
          'Object-oriented Python following SOLID principles.',
          'Integration of multiple APIs.',
          'Robust error handling and logging.',
        ],
      },
    ],
  },
  stack: {
    eyebrow: '03 — Stack',
    title: 'What I work with',
    all: 'All',
    groups: [
      { id: 'cloud', name: 'DevOps & Cloud', items: ['Kubernetes', 'Docker', 'OpenShift', 'Azure', 'Azure DevOps', 'ARM Templates', 'CI/CD'] },
      { id: 'infra', name: 'Infrastructure', items: ['Linux RHEL 7/8', 'Application servers', 'On-premise'] },
      { id: 'obs', name: 'Observability', items: ['Checkmk', 'Alerting', 'Incident management'] },
      { id: 'code', name: 'Code', items: ['Python', 'Bash', 'REST APIs', 'Git · GitHub', 'n8n'] },
    ],
  },
  projects: {
    eyebrow: '04 — Side projects',
    title: 'Projects',
    items: [
      {
        title: 'Personal finance manager',
        desc: 'Finds payments, transfers and purchases in your inbox and organizes them in a spreadsheet, account by account, with no manual work.',
        tags: ['Automation', 'AI', 'Cloud'],
        image: '/img/finance_ai.png',
        alt: 'Screenshot of the personal finance manager',
      },
      {
        title: 'AI chat for education',
        desc: 'An assistant that answers only from each course or category’s content, so answers stay focused and relevant.',
        tags: ['AI', 'Education', 'Cloud'],
        image: '/img/edtech_chat.png',
        alt: 'Screenshot of the AI chat for an education platform',
      },
    ],
  },
  contact: {
    title: 'Let’s talk.',
    text: 'Opportunities, projects or just a conversation about infrastructure. I reply in Spanish or English.',
    email: 'Email me',
    copy: 'Copy email',
    copied: 'Email copied',
    role: 'Computer Science Engineer · DevOps Engineer',
    rights: 'All rights reserved.',
  },
};

export default en;
