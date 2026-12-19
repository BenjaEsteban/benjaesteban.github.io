import { site } from './site';

export default {
  lang: 'es',
  meta: {
    title: 'Benjamín Rodríguez · DevOps Engineer',
    description:
      'Ingeniero Civil Informático y DevOps Engineer en Santiago de Chile. Opero, automatizo y monitoreo infraestructura Linux, Kubernetes y Azure.',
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
    status: 'Disponible · Santiago de Chile · presencial, híbrido o remoto',
    titleLines: ['DevOps con foco', 'en lo que', '<em>no se ve</em>: que', 'todo funcione.'],
    intro: `Soy ${site.name}, Ingeniero Civil Informático en IBM Chile. Opero, automatizo y monitoreo infraestructura Linux, Kubernetes y Azure para equipos que necesitan servicios estables.`,
    cv: 'Descargar CV',
    projects: 'Ver proyectos',
    portraitAlt: 'Retrato de Benjamín Rodríguez',
    scroll: 'Desliza',
  },
  metrics: [
    { value: 30, suffix: '+', label: 'entornos monitoreados con una plataforma Checkmk que construí desde cero' },
    { value: 2, suffix: '+ años', label: 'operando preproducción y producción en IBM' },
    { value: 3, suffix: ' roles', label: 'en IBM: automatización, cloud y operación' },
  ],
  about: {
    eyebrow: '01 — Sobre mí',
    quote:
      'Me gustan las plataformas donde la confiabilidad y la observabilidad no son un extra, sino el punto de partida.',
    body: 'Empecé automatizando procesos con Python, pasé a gestionar despliegues en Azure y OpenShift, y hoy opero entornos on-premise críticos. Además viví 10 meses en Dinamarca con una Working Holiday, una experiencia que reforzó mi inglés y mi forma de trabajar con personas de otras culturas.',
    pillars: [
      { title: 'Operación', text: 'Monitoreo y estabilidad de infraestructura Linux en entornos críticos.' },
      { title: 'Automatización', text: 'Pipelines CI/CD y Python para eliminar el trabajo repetitivo.' },
      { title: 'Colaboración', text: 'Documentación clara y trabajo con equipos distribuidos, en español o inglés.' },
    ],
  },
  experience: {
    eyebrow: '02 — IBM Chile',
    title: 'Experiencia',
    hint: 'Toca un rol para ver el detalle',
    jobs: [
      {
        when: 'Enero 2025 — hoy',
        title: 'DevOps / Ingeniero de Sistemas',
        tags: ['RHEL 7/8', 'Checkmk', 'Monitoreo', 'Incidentes'],
        desc: 'Administro entornos on-premise de preproducción y producción sobre RHEL, asegurando la disponibilidad de servicios críticos.',
        highlights: [
          'Diseñé e implementé desde cero una plataforma de monitoreo con Checkmk.',
          'Hoy supervisa más de 30 entornos.',
          'Gestión de incidentes y estabilidad de servidores de aplicación.',
        ],
      },
      {
        when: 'Julio 2024 — enero 2025',
        title: 'DevOps Engineer · Despliegues cloud y on-prem',
        tags: ['Azure', 'ARM', 'CI/CD', 'OpenShift'],
        desc: 'Proyecto enfocado en la gestión de despliegues hacia Azure y OpenShift.',
        highlights: [
          'Infraestructura como código con plantillas ARM.',
          'Definición de pipelines de build y release.',
          'Resolución de fallas en procesos CI/CD en cloud y on-premise.',
        ],
      },
      {
        when: 'Enero 2024 — julio 2024',
        title: 'Desarrollador de automatización · Integración de tickets',
        tags: ['Python', 'POO & SOLID', 'Azure Boards', 'APIs'],
        desc: 'Solución para sincronizar automáticamente los tickets entre la plataforma ITSM del cliente y Azure Boards.',
        highlights: [
          'Python orientado a objetos y principios SOLID.',
          'Integración de múltiples APIs.',
          'Manejo robusto de errores y logging.',
        ],
      },
    ],
  },
  stack: {
    eyebrow: '03 — Stack',
    title: 'Con qué trabajo',
    all: 'Todo',
    groups: [
      { id: 'cloud', name: 'DevOps & Cloud', items: ['Kubernetes', 'Docker', 'OpenShift', 'Azure', 'Azure DevOps', 'ARM Templates', 'CI/CD'] },
      { id: 'infra', name: 'Infraestructura', items: ['Linux RHEL 7/8', 'Servidores de aplicación', 'On-premise'] },
      { id: 'obs', name: 'Observabilidad', items: ['Checkmk', 'Alertas', 'Gestión de incidentes'] },
      { id: 'code', name: 'Código', items: ['Python', 'Bash', 'APIs REST', 'Git · GitHub', 'n8n'] },
    ],
  },
  projects: {
    eyebrow: '04 — Propios',
    title: 'Proyectos',
    items: [
      {
        title: 'Gestor de finanzas personales',
        desc: 'Detecta pagos, transferencias y compras en tus correos y los ordena en una planilla, cuenta por cuenta, sin trabajo manual.',
        tags: ['Automatización', 'IA', 'Cloud'],
        image: '/img/finance_ai.png',
        alt: 'Vista del gestor de finanzas personales',
      },
      {
        title: 'Chat con IA para educación',
        desc: 'Un asistente que responde solo con el contenido de cada curso o categoría, para que las respuestas sean enfocadas y relevantes.',
        tags: ['IA', 'Educación', 'Cloud'],
        image: '/img/edtech_chat.png',
        alt: 'Vista del chat con IA para una plataforma educativa',
      },
    ],
  },
  contact: {
    title: 'Hablemos.',
    text: 'Oportunidades, proyectos o simplemente una conversación sobre infraestructura. Respondo en español o inglés.',
    email: 'Escríbeme',
    copy: 'Copiar correo',
    copied: 'Correo copiado',
    role: 'Ingeniero Civil Informático · DevOps Engineer',
    rights: 'Todos los derechos reservados.',
  },
};
