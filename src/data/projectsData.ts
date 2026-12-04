export type OrbitalNodeCategory =
  | "security"
  | "frontend"
  | "database"
  | "integration"
  | "deploy"
  | "analytics";

export interface OrbitalNodeData {
  id: string;
  category: OrbitalNodeCategory;
  label: string;
  title: string;
  tech: string;
  detail: string;
  color: string;
  connections: number[]; // Índices de otros nodos conectados en la red neuronal
}

export interface ProjectAccent {
  primary: string;
  secondary: string;
  glow: string;
  badgeBg: string;
  gradientClass: string;
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  role: string;
  deploy: string;
  description: string;
  longDesc: string;
  image: string;
  tags: string[];
  highlights: string[];
  features: string[];
  link: string;
  accent: ProjectAccent;
  orbitalNodes: OrbitalNodeData[];
}

export const projectsData: Project[] = [
  {
    id: 1,
    slug: "autolavado.tsx",
    title: "Sistema de Gestión para Autolavado",
    shortTitle: "Autolavado POS",
    category: "Full-Stack & Cloud",
    role: "Arquitectura Full-Stack",
    deploy: "EC2 · Nginx · Render",
    description:
      "Solución integral para administración de autolavado con gestión de órdenes en tiempo real, control de inventario, roles de usuario y reportes financieros automatizados.",
    longDesc:
      "Este proyecto incluye módulos completos para gestión de clientes y administradores, control de inventario y generación de informes financieros. Su arquitectura híbrida sincroniza bases de datos locales (MySQL) con la nube (AWS Aurora). Actualmente el despliegue en AWS es temporal para uso académico y puede dejar de estar disponible; el panel de administrador requiere credenciales para acceder.",
    image: "/img/autolavado.png",
    tags: ["React", "Node.js", "TypeScript", "AWS", "Docker", "MySQL", "Nginx"],
    highlights: [
      "Órdenes en Tiempo Real",
      "Sincronización Híbrida",
      "Reportes Financieros",
    ],
    features: [
      "Arquitectura contenerizada con Docker.",
      "Panel interactivo para administración.",
      "Sincronización bidireccional MySQL local + AWS Aurora.",
      "Generación automatizada de informes financieros.",
      "Despliegue en EC2 con CI/CD mediante GitHub.",
      "Seguridad con certificados TLS y políticas IAM.",
      "Proxy inverso Nginx para optimización.",
    ],
    link: "https://proyecto-integrador-603-1.onrender.com/",
    accent: {
      primary: "#00F0FF",
      secondary: "#8B5CF6",
      glow: "rgba(139, 92, 246, 0.28)",
      badgeBg: "rgba(0, 240, 255, 0.12)",
      gradientClass: "from-[#7C3AED] to-[#6D28D9]",
    },
    orbitalNodes: [
      {
        id: "auto-pos",
        category: "frontend",
        label: "MÓDULO POS",
        title: "Órdenes & Caja",
        tech: "React + TypeScript",
        detail:
          "Panel administrativo tipado para gestionar clientes, órdenes activas e inventario en tiempo real.",
        color: "#00F0FF",
        connections: [1, 3],
      },
      {
        id: "auto-fin",
        category: "analytics",
        label: "FINANZAS",
        title: "Reportes Auto",
        tech: "Cortes & Métricas",
        detail:
          "Generación automatizada de informes financieros y balance operativo por turno.",
        color: "#38BDF8",
        connections: [0, 2],
      },
      {
        id: "auto-db",
        category: "database",
        label: "SINCRONIZACIÓN",
        title: "MySQL ↔ Aurora",
        tech: "Arquitectura Híbrida",
        detail:
          "Sincronización bidireccional entre MySQL local y AWS Aurora en la nube.",
        color: "#A855F7",
        connections: [1, 4],
      },
      {
        id: "auto-sec",
        category: "security",
        label: "SEGURIDAD",
        title: "TLS & Políticas IAM",
        tech: "Hardening Cloud",
        detail:
          "Cifrado con certificados TLS y control granular de permisos mediante AWS IAM.",
        color: "#F59E0B",
        connections: [0, 4],
      },
      {
        id: "auto-api",
        category: "integration",
        label: "BACKEND",
        title: "Node + Nginx Proxy",
        tech: "API REST Optimizada",
        detail:
          "Servidor Node.js detrás de proxy inverso Nginx para enrutamiento y rendimiento.",
        color: "#3B82F6",
        connections: [2, 3, 5],
      },
      {
        id: "auto-dep",
        category: "deploy",
        label: "INFRA & CI/CD",
        title: "Docker + AWS EC2",
        tech: "GitHub Actions",
        detail:
          "Arquitectura contenerizada con Docker desplegada en EC2 con integración continua desde GitHub.",
        color: "#D946EF",
        connections: [4],
      },
    ],
  },
  {
    id: 2,
    slug: "consultorio.tsx",
    title: "Consultorio Multidisciplinario",
    shortTitle: "Consultorio Clínico",
    category: "Plataforma Multi-Rol",
    role: "Sistema Clínico & Agenda",
    deploy: "Render · Cloud DB",
    description:
      "Plataforma médica multi-especialidad con reserva de citas para clientes, gestión de agenda clínica, reseñas verificadas y panel administrativo por roles.",
    longDesc:
      "La plataforma permite que los clientes agenden citas con profesionales de distintas especialidades. Los profesionales pueden gestionar su agenda, servicios, reseñas y atender a clientes registrados u ocasionales. También incluye un panel para administradores con control completo del sistema. El despliegue está en Render como proyecto académico; para acceder al panel administrativo o probar distintos perfiles, se deben solicitar credenciales.",
    image: "/img/consultorio.png",
    tags: ["React", "Node.js", "Docker", "MySQL", "PostgreSQL", "Prisma"],
    highlights: [
      "Agenda Multi-Especialidad",
      "Control de 3 Roles",
      "Alertas Contextuales",
    ],
    features: [
      "Sistema de autenticación con roles: cliente, profesional y administrador.",
      "Reserva de citas para clientes registrados y ocasionales.",
      "Gestión de agenda para profesionales con soporte de reseñas y alertas.",
      "Notificaciones contextuales reutilizables para todos los roles.",
      "Base de datos híbrida: MySQL local (desarrollo) y PostgreSQL en la nube (producción).",
    ],
    link: "https://app-consultorios-1.onrender.com/home",
    accent: {
      primary: "#10B981",
      secondary: "#06B6D4",
      glow: "rgba(16, 185, 129, 0.24)",
      badgeBg: "rgba(16, 185, 129, 0.12)",
      gradientClass: "from-[#059669] to-[#0891B2]",
    },
    orbitalNodes: [
      {
        id: "con-citas",
        category: "frontend",
        label: "PACIENTES",
        title: "Reserva de Citas",
        tech: "Registrados & Ocasionales",
        detail:
          "Flujo ágil para agendar consultas médicas por especialidad sin fricción.",
        color: "#06B6D4",
        connections: [1, 3],
      },
      {
        id: "con-agenda",
        category: "analytics",
        label: "PROFESIONALES",
        title: "Agenda & Reseñas",
        tech: "Gestión de Servicios",
        detail:
          "Administración de horarios, catálogo de servicios clínicos y valoraciones de pacientes.",
        color: "#10B981",
        connections: [0, 2],
      },
      {
        id: "con-db",
        category: "database",
        label: "PERSISTENCIA",
        title: "Prisma · PostgreSQL",
        tech: "MySQL Dev / PG Cloud",
        detail:
          "Esquema relacional híbrido con MySQL en desarrollo y PostgreSQL en producción.",
        color: "#3B82F6",
        connections: [1, 4],
      },
      {
        id: "con-rbac",
        category: "security",
        label: "AUTENTICACIÓN",
        title: "3 Roles RBAC",
        tech: "Cliente · Médico · Admin",
        detail:
          "Control de acceso y vistas dedicadas para cada perfil dentro del consultorio.",
        color: "#F59E0B",
        connections: [0, 4],
      },
      {
        id: "con-alert",
        category: "integration",
        label: "COMUNICACIÓN",
        title: "Alertas Reutilizables",
        tech: "Notificaciones por Rol",
        detail:
          "Sistema contextual de avisos y confirmaciones compartido entre todos los módulos.",
        color: "#8B5CF6",
        connections: [2, 3, 5],
      },
      {
        id: "con-dep",
        category: "deploy",
        label: "DESPLIEGUE",
        title: "Docker + Render",
        tech: "Node.js Runtime",
        detail:
          "Servicios contenerizados y publicados en la nube listos para pruebas multiusuario.",
        color: "#EC4899",
        connections: [4],
      },
    ],
  },
  {
    id: 3,
    slug: "crypto-dashboard.tsx",
    title: "Crypto Dashboard",
    shortTitle: "Crypto Analytics",
    category: "FinTech & Data Viz",
    role: "Interfaz & Visualización",
    deploy: "Vercel Edge",
    description:
      "Panel de análisis y seguimiento de criptomonedas en tiempo real con gráficos interactivos, transiciones fluidas con GSAP y selector de tema claro/oscuro.",
    longDesc:
      "Este proyecto fue desarrollado con React y permite a los usuarios visualizar información en tiempo real de las criptomonedas más populares. La interfaz incluye animaciones con GSAP, gráficos interactivos con Recharts y una experiencia inmersiva gracias a transiciones suaves y efectos visuales.",
    image: "/img/crypto-dashboard.png",
    tags: ["React", "JavaScript", "GSAP", "Recharts", "HTML", "CSS"],
    highlights: [
      "Datos en Tiempo Real",
      "Gráficos Recharts",
      "Animaciones GSAP",
    ],
    features: [
      "Interfaz inmersiva con animaciones GSAP.",
      "Modo oscuro y claro configurable.",
      "Datos en tiempo real de criptomonedas usando una API externa.",
      "Gráfico interactivo con Recharts para visualizar variación porcentual de Bitcoin.",
      "Transiciones suaves y efectos visuales.",
    ],
    link: "https://crypto-dashboard-puce.vercel.app/",
    accent: {
      primary: "#F59E0B",
      secondary: "#3B82F6",
      glow: "rgba(245, 158, 11, 0.22)",
      badgeBg: "rgba(245, 158, 11, 0.12)",
      gradientClass: "from-[#D97706] to-[#2563EB]",
    },
    orbitalNodes: [
      {
        id: "cry-gsap",
        category: "frontend",
        label: "MOTION",
        title: "Coreografía GSAP",
        tech: "Transiciones Fluidas",
        detail:
          "Animaciones de entrada y microinteracciones inmersivas impulsadas por GSAP.",
        color: "#00F0FF",
        connections: [1, 3],
      },
      {
        id: "cry-btc",
        category: "analytics",
        label: "VISUALIZACIÓN",
        title: "Variación Bitcoin",
        tech: "Gráficos Recharts",
        detail:
          "Gráficas interactivas con tooltips para analizar variación porcentual en tiempo real.",
        color: "#3B82F6",
        connections: [0, 2],
      },
      {
        id: "cry-api",
        category: "integration",
        label: "FEED EN VIVO",
        title: "API Criptomonedas",
        tech: "Precios & Mercado",
        detail:
          "Consumo dinámico de cotizaciones de las criptomonedas principales desde API externa.",
        color: "#10B981",
        connections: [1, 4],
      },
      {
        id: "cry-theme",
        category: "security",
        label: "EXPERIENCIA UI",
        title: "Modo Claro / Oscuro",
        tech: "Tema Configurable",
        detail:
          "Cambio instantáneo de paleta visual adaptado para lectura prolongada de métricas.",
        color: "#F59E0B",
        connections: [0, 4],
      },
      {
        id: "cry-react",
        category: "database",
        label: "ESTADO",
        title: "Componentes React",
        tech: "JS + CSS Moderno",
        detail:
          "Arquitectura modular en React para refresco rápido de tarjetas y series de datos.",
        color: "#8B5CF6",
        connections: [2, 3, 5],
      },
      {
        id: "cry-dep",
        category: "deploy",
        label: "ENTREGA",
        title: "Vercel Edge",
        tech: "Build Optimizado",
        detail:
          "Despliegue continuo con entrega instantánea en red global edge.",
        color: "#D946EF",
        connections: [4],
      },
    ],
  },
  {
    id: 4,
    slug: "lexiweb.tsx",
    title: "Sitio Web LexiWeb",
    shortTitle: "LexiWeb IA",
    category: "LegalTech & IA",
    role: "Exploración Normativa",
    deploy: "GitHub Pages",
    description:
      "Plataforma enfocada en facilitar el acceso, búsqueda y comprensión de normativas legales mediante una interfaz limpia y herramientas de análisis asistido.",
    longDesc:
      "Desarrollado con tecnologías web estándar como HTML, CSS y JavaScript, LexiWeb permite a los usuarios buscar, visualizar y analizar normativas de manera práctica y eficiente.",
    image: "/img/sitio-wb.png",
    tags: ["HTML", "CSS", "JavaScript", "IA"],
    highlights: [
      "Búsqueda Normativa",
      "Análisis con IA",
      "Lectura Estructurada",
    ],
    features: [
      "Búsqueda y análisis de normativas legales.",
      "Interfaz limpia y fácil de usar.",
      "Optimizado para una navegación práctica.",
    ],
    link: "https://alanq549.github.io/mejora-de-trabajo/",
    accent: {
      primary: "#38BDF8",
      secondary: "#6366F1",
      glow: "rgba(99, 102, 241, 0.25)",
      badgeBg: "rgba(56, 189, 248, 0.12)",
      gradientClass: "from-[#4F46E5] to-[#0284C7]",
    },
    orbitalNodes: [
      {
        id: "lex-search",
        category: "integration",
        label: "CONSULTA",
        title: "Buscador Normativo",
        tech: "Filtrado Rápido",
        detail:
          "Localización práctica de leyes, artículos y disposiciones legales desde el navegador.",
        color: "#10B981",
        connections: [1, 3],
      },
      {
        id: "lex-ia",
        category: "analytics",
        label: "INTELIGENCIA",
        title: "Análisis con IA",
        tech: "Comprensión Legal",
        detail:
          "Asistencia enfocada en traducir lenguaje jurídico denso a puntos claros y accionables.",
        color: "#6366F1",
        connections: [0, 2],
      },
      {
        id: "lex-js",
        category: "frontend",
        label: "LÓGICA WEB",
        title: "JavaScript Nativo",
        tech: "HTML5 + CSS3",
        detail:
          "Interfaz ligera y responsiva sin sobrecarga de frameworks pesados.",
        color: "#F59E0B",
        connections: [1, 4],
      },
      {
        id: "lex-ux",
        category: "security",
        label: "USABILIDAD",
        title: "Lectura Limpia",
        tech: "Navegación Práctica",
        detail:
          "Jerarquía visual diseñada para facilitar el estudio y revisión de documentos legales.",
        color: "#38BDF8",
        connections: [0, 4],
      },
      {
        id: "lex-view",
        category: "database",
        label: "ESTRUCTURA",
        title: "Visor de Artículos",
        tech: "Índice Contextual",
        detail:
          "Organización clara de secciones legales para saltar rápidamente entre apartados.",
        color: "#A855F7",
        connections: [2, 3, 5],
      },
      {
        id: "lex-dep",
        category: "deploy",
        label: "HOSTING",
        title: "GitHub Pages",
        tech: "Entrega Estática",
        detail:
          "Despliegue estático directo con carga inmediata y alta disponibilidad.",
        color: "#D946EF",
        connections: [4],
      },
    ],
  },
];
