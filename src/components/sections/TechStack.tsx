import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Box,
  Cloud,
  Code2,
  Database,
  Layers,
  Server,
  Smartphone,
} from "lucide-react";
import SpotlightCard from "../ui/SpotlightCard";

type StackCategory = "all" | "frontend" | "mobile" | "backend" | "cloud";

interface StackMetric {
  value: string;
  label: string;
  context: string;
}

interface StackCardData {
  id: string;
  category: Exclude<StackCategory, "all">;
  title: string;
  summary: string;
  tools: string[];
  appliedIn: string[];
  accentColor: string;
  borderGlow: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const realPortfolioMetrics: StackMetric[] = [
  {
    value: "05",
    label: "Proyectos Desarrollados",
    context: "Web Full-Stack, FinTech, LegalTech y Android",
  },
  {
    value: "18+",
    label: "Tecnologías Activas",
    context: "Frontend, Mobile Nativo, Backend y Cloud",
  },
  {
    value: "03",
    label: "Entornos Cloud & Linux",
    context: "AWS EC2 / Aurora, Render y Vercel",
  },
  {
    value: "100%",
    label: "Enfoque Full-Stack",
    context: "Web 3D, APIs resilientes y apps Offline-First",
  },
];

const stackItems: StackCardData[] = [
  {
    id: "ui-react",
    category: "frontend",
    title: "Interfaces & Ecosistema React",
    summary:
      "Construcción de aplicaciones tipadas y responsivas con arquitectura modular, estados predecibles y diseño accesible.",
    tools: ["React", "TypeScript", "Next.js", "Tailwind CSS", "HTML5 / CSS3"],
    appliedIn: ["Autolavado POS", "Consultorio Clínico", "Crypto Analytics"],
    accentColor: "#00F0FF",
    borderGlow: "rgba(0, 240, 255, 0.7)",
    icon: Code2,
  },
  {
    id: "ui-motion",
    category: "frontend",
    title: "Gráficos 3D, Motion & Data Viz",
    summary:
      "Escenas WebGL optimizadas, microinteracciones fluidas a 60fps y visualización financiera en tiempo real.",
    tools: ["Three.js (R3F)", "Framer Motion", "GSAP", "Recharts"],
    appliedIn: ["Portafolio Espacial", "Crypto Analytics"],
    accentColor: "#38BDF8",
    borderGlow: "rgba(56, 189, 248, 0.7)",
    icon: Box,
  },
  {
    id: "be-apis",
    category: "backend",
    title: "Backend, APIs & Autenticación",
    summary:
      "Servicios REST escalables, control granular de acceso por roles (RBAC) y reglas de negocio desacopladas.",
    tools: ["Node.js", "Spring Boot", "Java", "Python", "REST APIs"],
    appliedIn: ["Autolavado POS", "Consultorio Clínico"],
    accentColor: "#8B5CF6",
    borderGlow: "rgba(139, 92, 246, 0.75)",
    icon: Layers,
  },
  {
    id: "be-data",
    category: "backend",
    title: "Bases de Datos & Sincronización",
    summary:
      "Modelado relacional, ORM con tipado seguro y estrategias híbridas entre SQLite/Room en dispositivo y bases administradas en la nube.",
    tools: ["PostgreSQL", "MySQL", "Room / SQLite", "AWS Aurora", "Prisma"],
    appliedIn: ["Autolavado POS", "Consultorio Clínico", "RoutineOS App"],
    accentColor: "#10B981",
    borderGlow: "rgba(16, 185, 129, 0.7)",
    icon: Database,
  },
  {
    id: "infra-linux",
    category: "cloud",
    title: "Infraestructura Linux & Contenedores",
    summary:
      "Entornos reproducibles, proxy inverso de alto rendimiento, certificados TLS y automatización mediante Bash.",
    tools: ["Docker", "Nginx", "Linux", "Bash", "TLS"],
    appliedIn: ["Autolavado POS", "Consultorio Clínico"],
    accentColor: "#F59E0B",
    borderGlow: "rgba(245, 158, 11, 0.7)",
    icon: Server,
  },
  {
    id: "infra-cloud",
    category: "cloud",
    title: "Cloud, CI/CD & Despliegue",
    summary:
      "Flujos continuos desde GitHub hacia instancias en la nube con políticas IAM y entrega optimizada.",
    tools: ["AWS EC2", "AWS IAM", "GitHub Actions", "Render", "Vercel"],
    appliedIn: ["Autolavado POS", "Crypto Analytics", "LexiWeb IA"],
    accentColor: "#EC4899",
    borderGlow: "rgba(236, 72, 153, 0.7)",
    icon: Cloud,
  },
  {
    id: "mob-android",
    category: "mobile",
    title: "Android Nativo & Arquitectura Offline-First",
    summary:
      "Aplicaciones nativas en Kotlin con Clean Architecture + MVVM, UI declarativa en Jetpack Compose, alarmas en segundo plano y persistencia local estructurada.",
    tools: [
      "Kotlin 2.2",
      "Jetpack Compose",
      "Material 3",
      "Room v12",
      "Hilt",
      "WorkManager",
      "DataStore",
      "Vico",
    ],
    appliedIn: ["RoutineOS App"],
    accentColor: "#22D3EE",
    borderGlow: "rgba(34, 211, 238, 0.75)",
    icon: Smartphone,
  },
];

const categoryFilters: Array<{ id: StackCategory; label: string }> = [
  { id: "all", label: "Todas las áreas" },
  { id: "frontend", label: "Frontend & 3D" },
  { id: "mobile", label: "Mobile Android" },
  { id: "backend", label: "Backend & Datos" },
  { id: "cloud", label: "Cloud & Linux" },
];

const TechStack: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<StackCategory>("all");
  const shouldReduceMotion = useReducedMotion();

  const visibleItems =
    selectedCategory === "all"
      ? stackItems
      : stackItems.filter((item) => item.category === selectedCategory);

  const jumpToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="stack"
      className="py-24 px-4 sm:px-6 max-w-7xl mx-auto relative z-10"
    >
      {/* Cuadrícula sutil coherente con Hero y Proyectos */}
      <div
        aria-hidden="true"
        style={{
          maskImage:
            "radial-gradient(ellipse 78% 68% at 50% 50%, rgba(0,0,0,0.85) 20%, transparent 82%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 78% 68% at 50% 50%, rgba(0,0,0,0.85) 20%, transparent 82%)",
        }}
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:32px_32px]"
      />

      {/* Encabezado Editorial + Filtros */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col xl:flex-row xl:items-end justify-between gap-5 mb-10"
      >
        <div className="min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <span className="w-1.5 h-8 rounded-full bg-[#3B82F6] shadow-[0_0_14px_#3B82F6]" />
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight">
              Stack Tecnológico & Capacidades
            </h2>
          </div>
          <p className="text-slate-300/85 text-sm sm:text-base ml-4 max-w-2xl">
            Elijo cada herramienta según el problema, la escala y la estabilidad que
            requiere el sistema en producción.
          </p>
        </div>

        {/* Selector de categorías en una sola fila limpia */}
        <div
          role="tablist"
          aria-label="Filtrar tecnologías por categoría"
          className="flex items-center gap-1 p-1 rounded-2xl bg-black/55 backdrop-blur-md border border-white/10 w-fit max-w-full overflow-x-auto shrink-0"
        >
          {categoryFilters.map((filter) => {
            const active = selectedCategory === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(filter.id)}
                className={`relative px-3 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active ? "text-white" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="stackCategoryTab"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#00F0FF]/20 to-[#7B2CBF]/25 border border-[#00F0FF]/40"
                  />
                )}
                <span className="relative z-10">{filter.label}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Tira de Métricas Reales del Portafolio */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {realPortfolioMetrics.map((metric, idx) => (
          <motion.div
            key={metric.label}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.42,
              delay: shouldReduceMotion ? 0 : idx * 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <SpotlightCard
              spotlightColor="rgba(0, 240, 255, 0.12)"
              borderGlowColor="rgba(59, 130, 246, 0.6)"
              className="h-full"
              innerClassName="p-5 bg-[#080910]/60"
            >
              <span className="block font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums mb-1">
                {metric.value}
              </span>
              <span className="block text-sm font-semibold text-slate-200 mb-1">
                {metric.label}
              </span>
              <span className="block text-xs text-slate-400 leading-snug">
                {metric.context}
              </span>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>

      {/* Matriz Interactiva de Stack con SpotlightCards */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        <AnimatePresence mode="popLayout">
          {visibleItems.map((item, idx) => {
            const Icon = item.icon;
            const spanFullOnAll =
              selectedCategory === "all" && item.id === "mob-android";
            return (
              <motion.div
                key={item.id}
                layout
                initial={
                  shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.97 }
                }
                whileInView={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }
                }
                viewport={{ once: true, amount: 0.12 }}
                exit={
                  shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }
                }
                transition={{
                  duration: 0.35,
                  delay: shouldReduceMotion ? 0 : idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={spanFullOnAll ? "md:col-span-2 lg:col-span-3" : ""}
              >
                <SpotlightCard
                  spotlightColor={`${item.accentColor}1c`}
                  borderGlowColor={item.borderGlow}
                  className="h-full"
                  innerClassName="p-6 flex flex-col justify-between gap-5 bg-[#080910]/65"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div
                        style={{
                          backgroundColor: `${item.accentColor}1c`,
                          borderColor: `${item.accentColor}45`,
                          color: item.accentColor,
                        }}
                        className="w-10 h-10 rounded-xl border flex items-center justify-center shrink-0"
                      >
                        <Icon size={19} />
                      </div>

                      <button
                        type="button"
                        onClick={jumpToProjects}
                        className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 hover:text-white transition-colors cursor-pointer"
                      >
                        <span>Ver en proyectos</span>
                        <ArrowUpRight size={12} />
                      </button>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-lg font-display font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-2.5 py-1 rounded-lg text-xs font-mono text-slate-200 bg-white/[0.04] border border-white/[0.09]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/[0.08] text-xs font-mono text-slate-400 truncate">
                    Aplicado en:{" "}
                    <span className="text-slate-200">
                      {item.appliedIn.join(" · ")}
                    </span>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default TechStack;
