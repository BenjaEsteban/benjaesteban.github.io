import { site } from './site';
import type es from './es';

const en: typeof es = {
  lang: 'en',
  meta: {
    title: 'Benjamín Rodríguez · DevOps Engineer',
    description:
      'DevOps Engineer with 2+ years of experience in CI/CD, cloud and Python automation. Azure, Linux, OpenShift and Terraform. Based in Talca, Chile.',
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
    status: 'Open to new opportunities · Santiago, Chile · on-site, hybrid or remote',
    titleLines: ['DevOps focused', 'on what you', '<em>don’t see</em>:', 'things just work.'],
    intro: `I'm ${site.name}, a DevOps Engineer with 2+ years of experience in CI/CD, cloud and Python automation. I make deployments reliable, infrastructure reproducible and manual work disappear.`,
    cv: 'Download CV',
    cvFile: '/cv/Benjamin-Rodriguez-CV-EN.pdf',
    projects: 'See projects',
    portraitAlt: 'Line drawing of a person coding on a laptop',
    scroll: 'Scroll',
  },
  metricsTitle: 'Results',
  metrics: [
    { lead: '', count: 2, post: '+ years', label: 'of experience in DevOps engineering, working with cloud infrastructure, automation and enterprise environments.' },
    { lead: 'From 1 week to', count: 5, post: ' minutes', label: 'Reduced infrastructure analysis time by automating processes.' },
    { lead: '', count: 30, post: '+', label: 'environments monitored: designed and implemented a centralized infrastructure monitoring platform from scratch.' },
  ],
  about: {
    eyebrow: '01 — About',
    quote: 'I like platforms where reliability and observability are not an extra, but the starting point.',
    body: 'I have worked with Azure, Linux, OpenShift and Terraform in enterprise environments, making pipelines more reliable, improving system performance and removing manual processes. I also lived in Denmark for 10 months on a Working Holiday visa, an experience that strengthened my English skills and my ability to work in multicultural environments.',
    pillars: [
      { title: 'Deliver', text: 'Reliable CI/CD pipelines that shorten delivery cycles.' },
      { title: 'Automate', text: 'Python tooling and infrastructure as code with Terraform.' },
      { title: 'Observe', text: 'Monitoring, alerting and incident response for stable systems.' },
    ],
  },
  experience: {
    eyebrow: '02 — Career',
    title: 'Experience',
    hint: 'Tap an area to see the details',
    company: 'IBM',
    role: 'DevOps Engineer',
    when: 'January 2024 — July 2026',
    place: 'Chile',
    areas: [
      {
        title: 'CI/CD and continuous delivery',
        tags: ['Azure DevOps', 'GitHub Actions'],
        points: [
          'Designed and improved CI/CD pipelines across multiple projects, increasing reliability and reducing manual effort.',
          'Optimized workflows to reduce failures and speed up delivery cycles.',
          'Identified and resolved integration issues across systems through CI/CD processes.',
        ],
      },
      {
        title: 'Python automation',
        tags: ['Python', 'Scripting', 'Tooling'],
        points: [
          'Built tools for infrastructure analysis and operational workflows.',
          'Cut infrastructure analysis from about one week to five minutes.',
        ],
      },
      {
        title: 'Infrastructure as code',
        tags: ['Terraform', 'Azure', 'Linux RHEL'],
        points: [
          'Built infrastructure with Terraform for reproducible, consistent and scalable deployments across environments.',
          'Cut deployment execution in a banking environment from about one day to under an hour.',
        ],
      },
      {
        title: 'Observability and reliability',
        tags: ['Checkmk', 'OpenShift', 'Incidents'],
        points: [
          'Implemented a Checkmk monitoring platform from scratch across 30+ environments, improving alerting and incident response.',
          'Troubleshot microservices on OpenShift, fixing configuration and deployment issues.',
          'Worked with cross-functional teams to resolve deployment issues and support continuous delivery.',
        ],
      },
    ],
    educationTitle: 'Education and languages',
    education: [
      { label: 'Computer Science Engineering', detail: 'Universidad Católica del Maule · 2018 — 2023' },
      { label: 'Languages', detail: 'Spanish (native) · English (B2)' },
    ],
  },
  stack: {
    eyebrow: '03 — Stack',
    title: 'What I work with',
    all: 'All',
    groups: [
      { id: 'cicd', name: 'CI/CD', items: ['Azure DevOps', 'GitHub Actions', 'Pipeline design'] },
      { id: 'cloud', name: 'Cloud & IaC', items: ['Azure', 'Terraform', 'Linux RHEL'] },
      { id: 'containers', name: 'Containers', items: ['Docker', 'OpenShift', 'Kubernetes'] },
      { id: 'obs', name: 'Reliability', items: ['Checkmk', 'Observability', 'Incident response', 'Debugging'] },
      { id: 'code', name: 'Code & team', items: ['Python', 'Git', 'Azure Boards', 'Documentation'] },
    ],
  },
  projects: {
    eyebrow: '04 — On GitHub',
    title: 'Featured projects',
    more: 'See everything on GitHub',
    items: [
      {
        name: 'EducaChile AI Studio',
        repo: 'EducaChile-AI-Studio',
        desc: 'AI-powered SaaS platform to create, manage and distribute personalized educational content for Chile. Monorepo with frontend, API, queues and CI/CD.',
        tags: ['Next.js', 'FastAPI', 'PostgreSQL', 'Redis · Celery', 'Docker Compose'],
      },
      {
        name: 'EduChile Chat',
        repo: 'educhile-chat',
        desc: 'Educational RAG chatbot: syncs material from Google Drive, indexes it with embeddings and answers per course or category through a REST API.',
        tags: ['Python', 'FastAPI', 'pgvector', 'OpenAI', 'GitHub Actions'],
      },
      {
        name: 'Kubernetes',
        repo: 'Kubernetes',
        desc: 'Kubernetes lab with manifests by concept: deployments, services, ingress, RBAC, probes, resource quotas and a practice app in Go.',
        tags: ['Kubernetes', 'Docker', 'Go'],
      },
      {
        name: 'Monitor Project',
        repo: 'Monitor-Project',
        desc: 'Web app that checks whether a list of sites responds correctly and shows the status of each one on a dashboard.',
        tags: ['Python', 'Flask', 'Monitoring'],
      },
    ],
  },
  contact: {
    title: 'Let’s talk.',
    text: 'Opportunities, projects or just a conversation about infrastructure. I reply in Spanish or English.',
    email: 'Email me',
    copy: 'Copy email',
    copied: 'Email copied',
    role: 'DevOps Engineer · Computer Science Engineer',
    rights: 'All rights reserved.',
  },
};

export default en;
