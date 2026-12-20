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
  platform?: "web" | "android";
  statusTag?: string;
  role: string;
  deploy: string;
  description: string;
  longDesc: string;
  image: string;
  tags: string[];
  highlights: string[];
  features: string[];
  link: string;
  linkLabel?: string;
  repoUrl?: string;
  apkUrl?: string;
  accent: ProjectAccent;
  orbitalNodes: OrbitalNodeData[];
}

export const projectsData: Project[] = [
  {
    id: 1,
    slug: "consultorio.tsx",
    title: "Consultorio Multidisciplinario",
    shortTitle: "Consultorio Clínico",
    category: "En Migración · develop",
    platform: "web",
    statusTag: "En migración · rama develop",
    role: "Sistema Clínico Multi-Rol",
    deploy: "Rama develop (GitHub) · Demo v1 en Render",
    description:
      "Plataforma médica multi-especialidad actualmente en migración activa (rama develop), con reserva de citas, agenda para profesionales, reseñas y control administrativo por roles.",
    longDesc:
      "Actualmente en proceso de migración activa dentro de la rama develop en GitHub. La plataforma permite agendar citas con profesionales de distintas especialidades, gestionar agendas, servicios y reseñas para clientes registrados u ocasionales, e incluye un panel administrativo por roles (cliente, médico y admin). El enlace en Render corresponde a la versión previa desplegada como referencia mientras avanza la nueva arquitectura en develop.",
    image: "/img/consultorio.png",
    tags: ["React", "Node.js", "Docker", "MySQL", "PostgreSQL", "Prisma"],
    highlights: [
      "Migración Activa (develop)",
      "Agenda Multi-Especialidad",
      "Control de 3 Roles",
    ],
    features: [
      "Proyecto actualmente en migración activa dentro de la rama develop en GitHub.",
      "Sistema de autenticación con tres roles: cliente, profesional y administrador.",
      "Reserva de citas para clientes registrados y ocasionales.",
      "Gestión de agenda para profesionales con soporte de reseñas y alertas.",
      "Notificaciones contextuales reutilizables compartidas entre todos los módulos.",
      "Base de datos híbrida: MySQL local (desarrollo) y PostgreSQL en la nube (producción).",
    ],
    link: "https://app-consultorios-1.onrender.com/home",
    linkLabel: "Demo v1 (Render)",
    repoUrl: "https://github.com/alanq549/App-Consultorios/tree/develop",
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
        connections: [1, 6, 7],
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
        connections: [0, 2, 4],
      },
      {
        id: "con-esp",
        category: "frontend",
        label: "COBERTURA",
        title: "Multi-Especialidad",
        tech: "Directorio Clínico",
        detail:
          "Organización de múltiples áreas médicas y profesionales disponibles dentro de la misma plataforma.",
        color: "#38BDF8",
        connections: [1, 3],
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
        connections: [2, 4, 5],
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
        connections: [1, 3, 5],
      },
      {
        id: "con-dep",
        category: "deploy",
        label: "MIGRACIÓN & DEPLOY",
        title: "Rama develop + Render",
        tech: "Migración Activa",
        detail:
          "Plataforma actualmente en migración activa dentro de la rama develop en GitHub, con despliegue base previo en Render.",
        color: "#EC4899",
        connections: [3, 4, 6],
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
        connections: [0, 5, 7],
      },
      {
        id: "con-admin",
        category: "security",
        label: "GOBERNANZA",
        title: "Panel Administrativo",
        tech: "Control Integral",
        detail:
          "Supervisión centralizada de usuarios, especialidades, citas y estado general del consultorio.",
        color: "#00F0FF",
        connections: [0, 6],
      },
    ],
  },
  {
    id: 2,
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
        connections: [1, 6, 7],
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
        connections: [0, 2, 4],
      },
      {
        id: "auto-inv",
        category: "database",
        label: "INVENTARIO",
        title: "Stock e Insumos",
        tech: "Control en Vivo",
        detail:
          "Seguimiento continuo de existencias, insumos operativos y movimientos registrados en sucursal.",
        color: "#10B981",
        connections: [1, 3],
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
        connections: [2, 4, 5],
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
        connections: [1, 3, 5],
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
        connections: [3, 4, 6],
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
        connections: [0, 5, 7],
      },
      {
        id: "auto-rbac",
        category: "security",
        label: "ROLES Y ACCESO",
        title: "Clientes & Admin",
        tech: "Sesión Protegida",
        detail:
          "Módulos diferenciados para operación diaria de clientes y gestión administrativa con credenciales.",
        color: "#EC4899",
        connections: [0, 6],
      },
    ],
  },
  {
    id: 3,
    slug: "routine-os.kt",
    title: "RoutineOS — Gestor de Rutinas Android",
    shortTitle: "RoutineOS App",
    category: "Android · Offline-First",
    platform: "android",
    statusTag: "v1.0.0 · APK Disponible",
    role: "Arquitectura Mobile & Motor Local",
    deploy: "APK Android v1.0.0 · minSdk 26 / targetSdk 36",
    description:
      "Aplicación Android Offline-First para diseñar rutinas personales jerárquicas, organizar la agenda semanal, registrar métricas al completar pasos y disparar alarmas o check-ins diarios.",
    longDesc:
      "RoutineOS separa la definición estructural de los hábitos de su ejecución diaria en cuatro espacios principales: Hoy, Agenda, Catálogo y Métricas/Cuenta. Toda la persistencia de rutinas, pasos anidados, instancias diarias, notas y métricas se almacena localmente en SQLite mediante Room v12 y DataStore Preferences. Integra autenticación contra backend en Render, Google Sign-In con Credential Manager y proyección de eventos del calendario del dispositivo; el esquema v12 incluye campos preparatorios para sincronización remota bidireccional aún por implementar.",
    image: "/assets/aistudio/image_db051a87.png",
    tags: [
      "Kotlin 2.2",
      "Jetpack Compose",
      "Material 3",
      "Room v12",
      "Hilt",
      "WorkManager",
      "DataStore",
      "Vico",
    ],
    highlights: [
      "Arquitectura Offline-First",
      "Árbol Jerárquico de Rutinas",
      "Alarmas & Check-ins",
    ],
    features: [
      "Panel Hoy (Today) con línea de tiempo jerárquica, tarjeta de próxima actividad y detección de empalmes.",
      "Agenda semanal (Planning) con simulación previa de conflictos, gestión de excepciones y Backlog sin fecha.",
      "Catálogo por Sistemas de Vida (Salud, Carrera, Personal) con pasos/sub-pasos anidados y reglas de horario.",
      "Persistencia local en dispositivo con Room v12 (SQLite) y preferencias reactivas en DataStore.",
      "Alarmas puntuales con AlarmManager / AlarmRingingActivity y check-ins diarios (08:30, 14:00, 21:00) vía WorkManager.",
      "Métricas de cumplimiento, horas planificadas vs ejecutadas y gráficas históricas con Vico + efecto Haze.",
      "Autenticación en Render + Google Credential Manager y proyección de Google Calendar mediante CalendarContract.",
    ],
    link: "",
    apkUrl:
      "https://github.com/alanq549/RoutineOS_IASTUDIO/releases/download/v1.0.0/app-release.apk",
    accent: {
      primary: "#22D3EE",
      secondary: "#10B981",
      glow: "rgba(16, 185, 129, 0.28)",
      badgeBg: "rgba(34, 211, 238, 0.12)",
      gradientClass: "from-[#0EA5E9] to-[#10B981]",
    },
    orbitalNodes: [
      {
        id: "ros-today",
        category: "frontend",
        label: "HOY (TODAY)",
        title: "Timeline Jerárquico",
        tech: "Compose + UseCases",
        detail:
          "Panel de ejecución diaria con progreso sobre hojas ejecutables, detección de solapamientos y captura rápida de métricas.",
        color: "#22D3EE",
        connections: [1, 6, 7],
      },
      {
        id: "ros-planning",
        category: "analytics",
        label: "AGENDA (PLANNING)",
        title: "Vista Semanal & Backlog",
        tech: "Detección de Conflictos",
        detail:
          "Reorganización de bloques con simulación previa de choques de horario, excepciones del día y backlog de pendientes.",
        color: "#10B981",
        connections: [0, 2, 4],
      },
      {
        id: "ros-catalog",
        category: "frontend",
        label: "CATÁLOGO",
        title: "Sistemas de Vida",
        tech: "Árbol de Rutinas",
        detail:
          "Creación de sistemas (Salud, Carrera, Personal), pasos/sub-pasos anidados, frecuencia y esquemas de metadatos.",
        color: "#38BDF8",
        connections: [1, 3],
      },
      {
        id: "ros-room",
        category: "database",
        label: "OFFLINE-FIRST",
        title: "Room v12 & DataStore",
        tech: "SQLite en Dispositivo",
        detail:
          "Persistencia local de rutinas, instancias y métricas; esquema v12 preparado con campos base para futura sincronización remota.",
        color: "#A855F7",
        connections: [2, 4, 5],
      },
      {
        id: "ros-stats",
        category: "analytics",
        label: "MÉTRICAS (STATS)",
        title: "Gráficas Vico & KPIs",
        tech: "Día · Semana · Mes · Año",
        detail:
          "Análisis de cumplimiento, días activos, horas planificadas vs ejecutadas y evolución de métricas numéricas.",
        color: "#3B82F6",
        connections: [1, 3, 5],
      },
      {
        id: "ros-alarms",
        category: "integration",
        label: "SEGUNDO PLANO",
        title: "AlarmManager & Work",
        tech: "Check-ins Diarios",
        detail:
          "Alarmas puntuales con pantalla dedicada y recordatorios programados (08:30, 14:00, 21:00) orquestados con WorkManager.",
        color: "#F59E0B",
        connections: [3, 4, 6],
      },
      {
        id: "ros-auth",
        category: "security",
        label: "CUENTA & CALENDAR",
        title: "Credential Manager",
        tech: "Auth + CalendarContract",
        detail:
          "Login/registro en Render, Google Sign-In nativo y proyección de eventos del calendario del dispositivo.",
        color: "#EC4899",
        connections: [0, 5, 7],
      },
      {
        id: "ros-arch",
        category: "deploy",
        label: "ARQUITECTURA",
        title: "Clean + MVVM + Hilt",
        tech: "Kotlin 2.2 · Material 3",
        detail:
          "Compilación Android moderna edge-to-edge con Jetpack Compose, desenfoque Haze, tipografía local y KSP.",
        color: "#00F0FF",
        connections: [0, 6],
      },
    ],
  },
  {
    id: 4,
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
        connections: [1, 6, 7],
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
        connections: [0, 2, 4],
      },
      {
        id: "cry-kpi",
        category: "analytics",
        label: "MÉTRICAS",
        title: "Mercado en Vivo",
        tech: "Precios & Tendencias",
        detail:
          "Seguimiento comparativo de cotizaciones y comportamiento diario de los activos principales.",
        color: "#38BDF8",
        connections: [1, 3],
      },
      {
        id: "cry-api",
        category: "integration",
        label: "FEED EN VIVO",
        title: "API Criptomonedas",
        tech: "Datos Externos",
        detail:
          "Consumo dinámico de cotizaciones de las criptomonedas principales desde API externa.",
        color: "#10B981",
        connections: [2, 4, 5],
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
        connections: [1, 3, 5],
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
        connections: [3, 4, 6],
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
        connections: [0, 5, 7],
      },
      {
        id: "cry-fx",
        category: "frontend",
        label: "INTERACCIÓN",
        title: "Efectos Visuales",
        tech: "UI Inmersiva",
        detail:
          "Transiciones cuidadas entre vistas y tarjetas para mantener fluidez en cada cambio de datos.",
        color: "#EC4899",
        connections: [0, 6],
      },
    ],
  },
  {
    id: 5,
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
        connections: [1, 6, 7],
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
        connections: [0, 2, 4],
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
        connections: [1, 3],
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
        connections: [2, 4, 5],
      },
      {
        id: "lex-speed",
        category: "analytics",
        label: "RENDIMIENTO",
        title: "Carga Ligera",
        tech: "Web Estándar",
        detail:
          "Ejecución directa en el navegador sin dependencias complejas para respuestas inmediatas.",
        color: "#00F0FF",
        connections: [1, 3, 5],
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
        connections: [3, 4, 6],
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
        connections: [0, 5, 7],
      },
      {
        id: "lex-nav",
        category: "frontend",
        label: "ACCESO",
        title: "Flujo Directo",
        tech: "Experiencia Ágil",
        detail:
          "Recorrido simplificado para encontrar disposiciones y revisarlas en pocos clics.",
        color: "#EC4899",
        connections: [0, 6],
      },
    ],
  },
];
