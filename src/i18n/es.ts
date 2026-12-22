import { site } from './site';

export default {
  lang: 'es',
  meta: {
    title: 'Benjamín Rodríguez · DevOps Engineer',
    description:
      'DevOps Engineer con más de 2 años de experiencia en CI/CD, cloud y automatización con Python. Azure, Linux, OpenShift y Terraform. Talca, Chile.',
  },
  nav: {
    about: 'Sobre mí',
    experience: 'Experiencia',
    stack: 'Stack',
    projects: 'Proyectos',
    contact: 'Contacto',
    menu: 'Menú',
    switchLang: 'English',
    switchLangHref: '/en/',
    skip: 'Saltar al contenido',
  },
  hero: {
    status: 'Disponible para nuevas oportunidades · Santiago, Chile · presencial, híbrido o remoto',
    titleLines: ['DevOps con foco', 'en lo que', '<em>no se ve</em>: que', 'todo funcione.'],
    intro: `Soy ${site.name}, DevOps Engineer con más de 2 años de experiencia en CI/CD, cloud y automatización con Python. Hago que los despliegues sean confiables, que la infraestructura sea reproducible y que el trabajo manual desaparezca.`,
    cv: 'Descargar CV',
    cvFile: '/cv/Benjamin-Rodriguez-CV-ES.pdf',
    projects: 'Ver proyectos',
    portraitAlt: 'Ilustración a línea de una persona programando en su notebook',
    scroll: 'Desliza',
  },
  metricsTitle: 'Resultados',
  metrics: [
    { lead: '', count: 2, post: '+ años', label: 'de experiencia en ingeniería DevOps, trabajando con infraestructura cloud, automatización y entornos empresariales.' },
    { lead: 'De 1 semana a', count: 5, post: ' minutos', label: 'Redujo el tiempo de análisis de infraestructura mediante la automatización de procesos.' },
    { lead: '', count: 30, post: '+', label: 'entornos monitoreados: diseñó e implementó desde cero una plataforma centralizada de monitoreo de infraestructura.' },
  ],
  about: {
    eyebrow: '01 — Sobre mí',
    quote:
      'Me gustan las plataformas donde la confiabilidad y la observabilidad no son un extra, sino el punto de partida.',
    body: 'He trabajado con Azure, Linux, OpenShift y Terraform en entornos empresariales, mejorando la confiabilidad de pipelines, el rendimiento de los sistemas y eliminando procesos manuales. Además viví 10 meses en Dinamarca con una visa Working Holiday, una experiencia que reforzó mi inglés y mi forma de trabajar en entornos multiculturales.',
    pillars: [
      { title: 'Entregar', text: 'Pipelines CI/CD confiables que acortan los ciclos de entrega.' },
      { title: 'Automatizar', text: 'Herramientas en Python e infraestructura como código con Terraform.' },
      { title: 'Observar', text: 'Monitoreo, alertas y respuesta a incidentes para sistemas estables.' },
    ],
  },
  experience: {
    eyebrow: '02 — Trayectoria',
    title: 'Experiencia',
    hint: 'Toca un área para ver el detalle',
    company: 'IBM',
    role: 'DevOps Engineer',
    when: 'Enero 2024 — julio 2026',
    place: 'Chile',
    areas: [
      {
        title: 'CI/CD y entrega continua',
        tags: ['Azure DevOps', 'GitHub Actions'],
        points: [
          'Diseñé y mejoré pipelines CI/CD en varios proyectos, aumentando su confiabilidad y reduciendo el trabajo manual.',
          'Optimicé flujos para reducir fallas y acelerar los ciclos de entrega.',
          'Detecté y resolví problemas de integración entre sistemas a través de los procesos de CI/CD.',
        ],
      },
      {
        title: 'Automatización con Python',
        tags: ['Python', 'Scripting', 'Tooling'],
        points: [
          'Desarrollé herramientas para análisis de infraestructura y flujos operativos.',
          'Bajé el análisis de infraestructura de cerca de una semana a cinco minutos.',
        ],
      },
      {
        title: 'Infraestructura como código',
        tags: ['Terraform', 'Azure', 'Linux RHEL'],
        points: [
          'Construí infraestructura con Terraform para despliegues reproducibles, consistentes y escalables entre entornos.',
          'Reduje la ejecución de despliegues en un entorno bancario de cerca de un día a menos de una hora.',
        ],
      },
      {
        title: 'Observabilidad y confiabilidad',
        tags: ['Checkmk', 'OpenShift', 'Incidentes'],
        points: [
          'Implementé desde cero una plataforma de monitoreo con Checkmk en más de 30 entornos, mejorando alertas y respuesta a incidentes.',
          'Diagnostiqué microservicios en OpenShift, corrigiendo problemas de configuración y despliegue.',
          'Trabajé con equipos multidisciplinarios para resolver incidentes de despliegue y sostener la entrega continua.',
        ],
      },
    ],
    educationTitle: 'Formación e idiomas',
    education: [
      { label: 'Ingeniería Civil Informática', detail: 'Universidad Católica del Maule · 2018 — 2023' },
      { label: 'Idiomas', detail: 'Español nativo · Inglés B2' },
    ],
  },
  stack: {
    eyebrow: '03 — Stack',
    title: 'Con qué trabajo',
    all: 'Todo',
    groups: [
      { id: 'cicd', name: 'CI/CD', items: ['Azure DevOps', 'GitHub Actions', 'Diseño de pipelines'] },
      { id: 'cloud', name: 'Cloud & IaC', items: ['Azure', 'Terraform', 'Linux RHEL'] },
      { id: 'containers', name: 'Contenedores', items: ['Docker', 'OpenShift', 'Kubernetes'] },
      { id: 'obs', name: 'Confiabilidad', items: ['Checkmk', 'Observabilidad', 'Respuesta a incidentes', 'Debugging'] },
      { id: 'code', name: 'Código y equipo', items: ['Python', 'Git', 'Azure Boards', 'Documentación'] },
    ],
  },
  projects: {
    eyebrow: '04 — En GitHub',
    title: 'Proyectos destacados',
    more: 'Ver todo en GitHub',
    // Terraform-Repository y br-finance-system se agregan aquí cuando tengan código.
    items: [
      {
        name: 'EducaChile AI Studio',
        repo: 'EducaChile-AI-Studio',
        desc: 'Plataforma SaaS con IA para crear, gestionar y distribuir contenido educativo personalizado para Chile. Monorepo con frontend, API, colas y CI/CD.',
        tags: ['Next.js', 'FastAPI', 'PostgreSQL', 'Redis · Celery', 'Docker Compose'],
      },
      {
        name: 'EduChile Chat',
        repo: 'educhile-chat',
        desc: 'Chatbot educativo con RAG: sincroniza material desde Google Drive, lo indexa con embeddings y responde por curso o categoría a través de una API REST.',
        tags: ['Python', 'FastAPI', 'pgvector', 'OpenAI', 'GitHub Actions'],
      },
      {
        name: 'Kubernetes',
        repo: 'Kubernetes',
        desc: 'Laboratorio de Kubernetes con manifiestos por concepto: deployments, services, ingress, RBAC, probes, cuotas de recursos y una app de práctica en Go.',
        tags: ['Kubernetes', 'Docker', 'Go'],
      },
      {
        name: 'Monitor Project',
        repo: 'Monitor-Project',
        desc: 'App web que revisa si una lista de sitios responde correctamente y muestra el estado de cada uno en un panel.',
        tags: ['Python', 'Flask', 'Monitoreo'],
      },
    ],
  },
  contact: {
    title: 'Hablemos.',
    text: 'Oportunidades, proyectos o simplemente una conversación sobre infraestructura. Respondo en español o inglés.',
    email: 'Escríbeme',
    copy: 'Copiar correo',
    copied: 'Correo copiado',
    role: 'DevOps Engineer · Ingeniero Civil Informático',
    rights: 'Todos los derechos reservados.',
  },
};
