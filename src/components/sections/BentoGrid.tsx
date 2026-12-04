import React, { useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Maximize2,
  Network,
  Server,
  Terminal,
  Zap,
  Image as ImageIcon,
} from "lucide-react";
import { projectsData } from "../../data/projectsData";
import OrbitalNode from "../ui/OrbitalNode";
import SpotlightCard from "../ui/SpotlightCard";
import AnimatedBeam from "../ui/AnimatedBeam";
import ProjectDetailModal from "../ui/ProjectDetailModal";

const radialNodeSlots = [
  {
    className: "md:absolute md:top-8 md:left-2 lg:left-8 xl:left-16 md:w-[196px] lg:w-[224px] z-30",
    curvature: -45,
    reverse: false,
    duration: 3.0,
    delay: 0,
    floatY: 5,
    floatDuration: 4.3,
  },
  {
    className: "md:absolute md:top-1/2 md:-translate-y-1/2 md:left-0 lg:left-2 xl:left-6 md:w-[196px] lg:w-[224px] z-30",
    curvature: 0,
    reverse: false,
    duration: 3.3,
    delay: 0.5,
    floatY: 4,
    floatDuration: 4.8,
  },
  {
    className: "md:absolute md:bottom-8 md:left-2 lg:left-10 xl:left-20 md:w-[196px] lg:w-[224px] z-30",
    curvature: 45,
    reverse: false,
    duration: 3.5,
    delay: 1.0,
    floatY: 5,
    floatDuration: 5.1,
  },
  {
    className: "md:absolute md:top-8 md:right-2 lg:right-8 xl:right-16 md:w-[196px] lg:w-[224px] z-30",
    curvature: -45,
    reverse: true,
    duration: 3.1,
    delay: 0.3,
    floatY: 5,
    floatDuration: 4.6,
  },
  {
    className: "md:absolute md:top-1/2 md:-translate-y-1/2 md:right-0 lg:right-2 xl:right-6 md:w-[196px] lg:w-[224px] z-30",
    curvature: 0,
    reverse: true,
    duration: 3.4,
    delay: 0.85,
    floatY: 4,
    floatDuration: 5.0,
  },
  {
    className: "md:absolute md:bottom-8 md:right-2 lg:right-10 xl:right-20 md:w-[196px] lg:w-[224px] z-30",
    curvature: 45,
    reverse: true,
    duration: 3.2,
    delay: 1.25,
    floatY: 5,
    floatDuration: 4.5,
  },
];

export default function BentoGrid() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [failedImageSrc, setFailedImageSrc] = useState<string | null>(null);

  const stageContainerRef = useRef<HTMLDivElement>(null);
  const centerCoreRef = useRef<HTMLDivElement>(null);
  const node0Ref = useRef<HTMLDivElement>(null);
  const node1Ref = useRef<HTMLDivElement>(null);
  const node2Ref = useRef<HTMLDivElement>(null);
  const node3Ref = useRef<HTMLDivElement>(null);
  const node4Ref = useRef<HTMLDivElement>(null);
  const node5Ref = useRef<HTMLDivElement>(null);
  const nodeRefs = [node0Ref, node1Ref, node2Ref, node3Ref, node4Ref, node5Ref];

  const shouldReduceMotion = useReducedMotion();
  const activeProject = projectsData[activeIndex];
  const imgError = failedImageSrc === activeProject.image;

  // Cursor spotlight suave detrás del grafo orbital
  const spotlightX = useSpring(useMotionValue(500), { stiffness: 120, damping: 24 });
  const spotlightY = useSpring(useMotionValue(280), { stiffness: 120, damping: 24 });
  const spotlightBg = useMotionTemplate`radial-gradient(430px circle at ${spotlightX}px ${spotlightY}px, ${activeProject.accent.primary}26, ${activeProject.accent.secondary}18 45%, transparent 72%)`;

  // Inclinación 3D sutil para el núcleo central
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [4, -4]), {
    stiffness: 180,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-5, 5]), {
    stiffness: 180,
    damping: 24,
  });

  const activeNodeIndex = useMemo(() => {
    const targetId = hoveredNodeId ?? selectedNodeId;
    if (!targetId) return 0;
    const found = activeProject.orbitalNodes.findIndex((n) => n.id === targetId);
    return found >= 0 ? found : 0;
  }, [activeProject, hoveredNodeId, selectedNodeId]);

  const activeNode = activeProject.orbitalNodes[activeNodeIndex] ?? activeProject.orbitalNodes[0];

  // Aristas únicas entre nodos del grafo neuronal (ej. [0,1], [1,2], [0,3], etc.)
  const uniqueSynapseEdges = useMemo(() => {
    const seen = new Set<string>();
    const edges: Array<[number, number]> = [];
    activeProject.orbitalNodes.forEach((node, fromIdx) => {
      node.connections.forEach((toIdx) => {
        if (toIdx < activeProject.orbitalNodes.length && toIdx !== fromIdx) {
          const key = fromIdx < toIdx ? `${fromIdx}-${toIdx}` : `${toIdx}-${fromIdx}`;
          if (!seen.has(key)) {
            seen.add(key);
            edges.push([fromIdx, toIdx]);
          }
        }
      });
    });
    return edges;
  }, [activeProject]);

  const selectProject = (nextIndex: number) => {
    setActiveIndex(nextIndex);
    setSelectedNodeId(projectsData[nextIndex]?.orbitalNodes[0]?.id ?? null);
    setHoveredNodeId(null);
  };

  const handlePrev = () => {
    selectProject((activeIndex - 1 + projectsData.length) % projectsData.length);
  };

  const handleNext = () => {
    selectProject((activeIndex + 1) % projectsData.length);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !stageContainerRef.current) return;
    const rect = stageContainerRef.current.getBoundingClientRect();
    spotlightX.set(e.clientX - rect.left);
    spotlightY.set(e.clientY - rect.top);
  };

  const handleViewportMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleViewportMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <section
      id="projects"
      className="py-24 px-4 sm:px-6 max-w-7xl mx-auto relative z-10"
    >
      {/* Subtle Background Grid con máscara radial (mantiene visible el fondo 3D) */}
      <div
        aria-hidden="true"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 48%, rgba(0,0,0,0.85) 20%, transparent 82%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 48%, rgba(0,0,0,0.85) 20%, transparent 82%)",
        }}
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:32px_32px]"
      />

      {/* Encabezado Linear-like + Controles */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span
              style={{
                backgroundColor: activeProject.accent.primary,
                boxShadow: `0 0 14px ${activeProject.accent.primary}`,
              }}
              className="w-1.5 h-8 rounded-full transition-colors duration-500"
            />
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight">
              Proyectos Seleccionados
            </h2>
          </div>
          <p className="text-slate-300/85 text-sm sm:text-base ml-4 max-w-2xl">
            Explora cada sistema como un grafo neuronal: pasa el cursor o selecciona
            cualquier nodo en órbita para ver cómo se conecta con el resto del proyecto.
          </p>
        </div>

        <div
          className="flex items-center gap-3 self-start lg:self-auto"
          onKeyDown={handleKeyDown}
        >
          <span className="font-mono text-xs tabular-nums text-slate-300 mr-1">
            0{activeIndex + 1} / 0{projectsData.length}
          </span>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Proyecto anterior"
            className="w-10 h-10 rounded-xl bg-black/45 backdrop-blur-md border border-white/15 hover:border-white/35 hover:bg-white/10 text-slate-200 hover:text-white flex items-center justify-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Siguiente proyecto"
            className="w-10 h-10 rounded-xl bg-black/45 backdrop-blur-md border border-white/15 hover:border-white/35 hover:bg-white/10 text-slate-200 hover:text-white flex items-center justify-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Selector Linear de 4 Tarjetas con Hairline Specular Borders */}
      <div
        role="tablist"
        aria-label="Selector de proyectos"
        onKeyDown={handleKeyDown}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mb-10"
      >
        {projectsData.map((project, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={project.id}
              style={{
                background: isActive
                  ? `linear-gradient(135deg, ${project.accent.primary}88, rgba(255,255,255,0.12) 50%, ${project.accent.secondary}88)`
                  : "linear-gradient(135deg, rgba(255,255,255,0.12), rgba(255,255,255,0.03) 50%, rgba(255,255,255,0.08))",
                boxShadow: isActive
                  ? `0 12px 34px -14px ${project.accent.glow}`
                  : "none",
              }}
              className="p-px rounded-2xl transition-all duration-300"
            >
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectProject(idx)}
                style={{
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08)",
                }}
                className={`group relative w-full h-full text-left p-4 rounded-[15px] backdrop-blur-xl transition-colors duration-300 cursor-pointer overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
                  isActive ? "bg-[#090B14]/85" : "bg-[#07080F]/55 hover:bg-[#090B14]/75"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeProjectRail"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    style={{
                      background: `radial-gradient(circle at 20% 0%, ${project.accent.primary}20, transparent 70%)`,
                    }}
                    className="absolute inset-0 pointer-events-none"
                  />
                )}

                <div className="relative z-10 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-[11px] font-mono mb-1.5">
                      <span
                        style={{
                          color: isActive ? project.accent.primary : "#94A3B8",
                        }}
                        className="tabular-nums font-semibold"
                      >
                        0{idx + 1}
                      </span>
                      <span className="text-slate-500">/</span>
                      <span className="text-slate-400 truncate">
                        {project.category}
                      </span>
                    </div>
                    <p className="font-display font-bold text-base text-white truncate">
                      {project.shortTitle}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={16}
                    style={{
                      color: isActive ? project.accent.primary : undefined,
                    }}
                    className={`shrink-0 transition-transform duration-200 ${
                      isActive
                        ? "translate-x-0.5 -translate-y-0.5"
                        : "text-slate-500 group-hover:text-slate-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    }`}
                  />
                </div>

                <div className="relative z-10 mt-3 h-0.5 w-full bg-white/[0.07] rounded-full overflow-hidden">
                  <div
                    style={{
                      background: `linear-gradient(90deg, ${project.accent.primary}, ${project.accent.secondary})`,
                      transform: isActive ? "scaleX(1)" : "scaleX(0)",
                    }}
                    className="h-full w-full origin-left transition-transform duration-300"
                  />
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {/* GRAFO NEURONAL ORBITAL DE ANCHO COMPLETO (Transparente sobre el 3D) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeProject.id}
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8"
        >
          {/* ESCENARIO DEL GRAFO ORBITAL */}
          <div
            ref={stageContainerRef}
            onMouseMove={handleStageMouseMove}
            className="relative w-full flex flex-col items-center justify-center md:h-[540px] lg:h-[580px] py-4 md:py-0"
          >
            {/* Cursor Spotlight detrás del grafo completo */}
            <motion.div
              aria-hidden="true"
              style={{ background: spotlightBg }}
              className="pointer-events-none absolute inset-0 rounded-3xl blur-2xl"
            />

            {/* Ambient Radial Glow dual-tone detrás del núcleo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <div
                style={{
                  background: `radial-gradient(circle, ${activeProject.accent.primary}28 0%, transparent 65%)`,
                }}
                className="w-[360px] h-[360px] md:w-[440px] md:h-[440px] rounded-full blur-[90px] -translate-x-10 -translate-y-4 transition-colors duration-700"
              />
              <div
                style={{
                  background: `radial-gradient(circle, ${activeProject.accent.secondary}30 0%, transparent 65%)`,
                }}
                className="w-[380px] h-[380px] md:w-[460px] md:h-[460px] rounded-full blur-[95px] translate-x-10 translate-y-6 transition-colors duration-700"
              />
            </div>

            {/* Anillos Concéntricos J.A.R.V.I.S. / FUI contrarrotatorios */}
            <div
              aria-hidden="true"
              className="hidden md:flex absolute inset-0 items-center justify-center pointer-events-none"
            >
              {/* Órbita Interna (Giro horario) */}
              <motion.svg
                viewBox="0 0 460 460"
                animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
                className="w-[390px] h-[390px] lg:w-[450px] lg:h-[450px] opacity-65"
              >
                <circle
                  cx="230"
                  cy="230"
                  r="222"
                  fill="none"
                  stroke={activeProject.accent.primary}
                  strokeWidth="1"
                  strokeOpacity="0.24"
                  strokeDasharray="10 8 2 8"
                />
                <circle
                  cx="230"
                  cy="230"
                  r="206"
                  fill="none"
                  stroke={activeProject.accent.secondary}
                  strokeWidth="1.5"
                  strokeOpacity="0.34"
                  strokeDasharray="95 230"
                  strokeLinecap="round"
                />
                <circle cx="230" cy="8" r="3" fill={activeProject.accent.primary} />
              </motion.svg>

              {/* Órbita Externa (Giro antihorario) */}
              <motion.svg
                viewBox="0 0 640 640"
                animate={shouldReduceMotion ? undefined : { rotate: -360 }}
                transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
                className="absolute w-[510px] h-[510px] lg:w-[610px] lg:h-[610px] opacity-55"
              >
                <circle
                  cx="320"
                  cy="320"
                  r="312"
                  fill="none"
                  stroke={activeProject.accent.secondary}
                  strokeWidth="1"
                  strokeOpacity="0.2"
                  strokeDasharray="4 10"
                />
                <circle
                  cx="320"
                  cy="320"
                  r="294"
                  fill="none"
                  stroke={activeProject.accent.primary}
                  strokeWidth="1.25"
                  strokeOpacity="0.26"
                  strokeDasharray="140 310"
                  strokeLinecap="round"
                />
                <circle cx="632" cy="320" r="2.5" fill={activeProject.accent.secondary} />
              </motion.svg>
            </div>

            {/* CAPA DE HACES ANIMADOS (Nodos -> Núcleo Y Nodo <-> Nodo) */}
            <div className="hidden md:block">
              {/* 1. Conexiones entre nodos hermanos (Sinapsis del grafo neuronal) */}
              {uniqueSynapseEdges.map(([fromIdx, toIdx], edgeIdx) => {
                const fromNode = activeProject.orbitalNodes[fromIdx];
                const toNode = activeProject.orbitalNodes[toIdx];
                const isEdgeHighlighted =
                  activeNodeIndex === fromIdx || activeNodeIndex === toIdx;

                return (
                  <AnimatedBeam
                    key={`synapse-${activeProject.id}-${fromIdx}-${toIdx}`}
                    containerRef={stageContainerRef}
                    fromRef={nodeRefs[fromIdx]}
                    toRef={nodeRefs[toIdx]}
                    curvature={edgeIdx % 2 === 0 ? 35 : -35}
                    duration={3.8 + (edgeIdx % 3) * 0.4}
                    delay={edgeIdx * 0.25}
                    pathWidth={1.25}
                    pathOpacity={0.14}
                    gradientStartColor={fromNode.color}
                    gradientStopColor={toNode.color}
                    isActive={isEdgeHighlighted}
                    className="z-10"
                  />
                );
              })}

              {/* 2. Conexiones directas de cada nodo clave al núcleo del proyecto */}
              {activeProject.orbitalNodes.map((node, idx) => {
                const slot = radialNodeSlots[idx] ?? radialNodeSlots[0];
                const isDirectActive = activeNodeIndex === idx;
                return (
                  <AnimatedBeam
                    key={`core-beam-${activeProject.id}-${node.id}`}
                    containerRef={stageContainerRef}
                    fromRef={nodeRefs[idx]}
                    toRef={centerCoreRef}
                    curvature={slot.curvature}
                    reverse={slot.reverse}
                    duration={slot.duration}
                    delay={slot.delay}
                    gradientStartColor={node.color}
                    gradientStopColor={activeProject.accent.primary}
                    isActive={isDirectActive}
                    className="z-10"
                  />
                );
              })}
            </div>

            {/* 6 NODOS CLAVE DEL PROYECTO EN ÓRBITA (Desktop MD+) */}
            {activeProject.orbitalNodes.map((node, idx) => {
              const slot = radialNodeSlots[idx] ?? radialNodeSlots[0];
              const isSelected = activeNodeIndex === idx;
              const isNeighbor = activeNode?.connections.includes(idx) ?? false;

              return (
                <motion.div
                  key={`${activeProject.id}-${node.id}`}
                  ref={nodeRefs[idx]}
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : { y: [0, -slot.floatY, 0] }
                  }
                  transition={{
                    duration: slot.floatDuration,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: idx * 0.3,
                  }}
                  className={`hidden md:block ${slot.className}`}
                >
                  <OrbitalNode
                    node={node}
                    compact
                    isSelected={isSelected}
                    isConnected={isNeighbor}
                    onSelect={() => setSelectedNodeId(node.id)}
                    onHoverStart={() => setHoveredNodeId(node.id)}
                    onHoverEnd={() => setHoveredNodeId(null)}
                  />
                </motion.div>
              );
            })}

            {/* NÚCLEO CENTRAL DEL GRAFO */}
            <motion.div
              ref={centerCoreRef}
              onMouseMove={handleViewportMouseMove}
              onMouseLeave={handleViewportMouseLeave}
              style={
                shouldReduceMotion
                  ? undefined
                  : {
                      rotateX,
                      rotateY,
                      transformPerspective: 1100,
                    }
              }
              className="relative z-20 w-full max-w-[340px] md:max-w-[295px] lg:max-w-[355px]"
            >
              <SpotlightCard
                spotlightColor={`${activeProject.accent.primary}22`}
                borderGlowColor={`${activeProject.accent.primary}95`}
                innerClassName="bg-[#07080F]/85"
              >
                {/* Barra Terminal / macOS */}
                <div className="flex items-center justify-between px-3.5 py-2.5 bg-white/[0.025] border-b border-white/[0.08]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                  </div>
                  <span className="font-mono text-[11px] text-slate-400">
                    {activeProject.slug}
                  </span>
                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    aria-label="Ampliar vista del proyecto"
                    className="inline-flex items-center gap-1 text-[11px] text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    <Maximize2 size={12} />
                  </button>
                </div>

                {/* Captura Real Clickable */}
                <div
                  onClick={() => setModalOpen(true)}
                  className="group relative cursor-pointer overflow-hidden bg-[#05060B]"
                >
                  {!imgError ? (
                    <img
                      src={activeProject.image}
                      alt={`Vista previa de ${activeProject.title}`}
                      referrerPolicy="no-referrer"
                      onError={() => setFailedImageSrc(activeProject.image)}
                      className="w-full h-44 lg:h-48 object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="h-44 flex flex-col items-center justify-center gap-2 text-slate-400">
                      <ImageIcon size={28} />
                      <span className="text-xs">{activeProject.title}</span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#07080F] via-black/25 to-transparent pointer-events-none" />

                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] text-slate-200/90 truncate bg-black/65 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10">
                      {activeProject.shortTitle}
                    </span>

                    {activeProject.link && (
                      <a
                        href={activeProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold text-white bg-gradient-to-r ${activeProject.accent.gradientClass} shadow-md hover:brightness-110 transition-all whitespace-nowrap shrink-0`}
                      >
                        Demo
                        <ExternalLink size={11} />
                      </a>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>

            {/* Grid Responsivo para Móvil (< MD) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full mt-5 md:hidden">
              {activeProject.orbitalNodes.map((node, idx) => (
                <OrbitalNode
                  key={`mobile-${activeProject.id}-${node.id}`}
                  node={node}
                  compact
                  isSelected={activeNodeIndex === idx}
                  isConnected={activeNode?.connections.includes(idx) ?? false}
                  onSelect={() => setSelectedNodeId(node.id)}
                />
              ))}
            </div>
          </div>

          {/* PANEL DE INGENIERÍA & SINAPSIS ACTIVA (Debajo del Grafo Orbital) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Inspector de Sinapsis / Nodo Activo (5 cols) */}
            <div className="lg:col-span-5">
              {activeNode && (
                <SpotlightCard
                  spotlightColor={`${activeNode.color}22`}
                  borderGlowColor={`${activeNode.color}90`}
                  className="h-full"
                  innerClassName="p-5 sm:p-6 flex flex-col justify-between gap-5"
                >
                  <motion.div
                    key={activeNode.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-mono">
                      <span
                        style={{ color: activeNode.color }}
                        className="inline-flex items-center gap-1.5 uppercase tracking-wider"
                      >
                        <Zap size={13} />
                        {activeNode.label}
                      </span>
                      <span className="text-slate-400">{activeNode.tech}</span>
                    </div>

                    <h4 className="text-xl font-display font-bold text-white">
                      {activeNode.title}
                    </h4>

                    <p className="text-sm text-slate-300 leading-relaxed">
                      {activeNode.detail}
                    </p>
                  </motion.div>

                  {/* Navegación rápida por nodos conectados en el grafo */}
                  <div className="pt-4 border-t border-white/[0.08] space-y-2.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                      <Network size={13} style={{ color: activeNode.color }} />
                      <span>Conexiones en la arquitectura</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {activeNode.connections.map((neighborIdx) => {
                        const neighbor = activeProject.orbitalNodes[neighborIdx];
                        if (!neighbor) return null;
                        return (
                          <button
                            key={neighbor.id}
                            type="button"
                            onClick={() => setSelectedNodeId(neighbor.id)}
                            style={{
                              borderColor: `${neighbor.color}45`,
                            }}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border text-xs text-slate-200 hover:text-white transition-colors cursor-pointer"
                          >
                            <span
                              style={{ backgroundColor: neighbor.color }}
                              className="w-1.5 h-1.5 rounded-full"
                            />
                            <span>{neighbor.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </SpotlightCard>
              )}
            </div>

            {/* Descripción, Stack & Acciones del Proyecto (7 cols) */}
            <div className="lg:col-span-7">
              <SpotlightCard
                spotlightColor={`${activeProject.accent.primary}1a`}
                borderGlowColor={`${activeProject.accent.secondary}95`}
                className="h-full"
                innerClassName="p-5 sm:p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-400 pb-3 border-b border-white/[0.08]">
                    <span className="inline-flex items-center gap-1.5 text-slate-300">
                      <Terminal size={13} style={{ color: activeProject.accent.primary }} />
                      <span>{activeProject.role}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-slate-400">
                      <Server size={12} />
                      <span>{activeProject.deploy}</span>
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-display font-bold text-white leading-tight text-balance">
                      {activeProject.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {activeProject.longDesc}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <Code2
                      size={14}
                      style={{ color: activeProject.accent.secondary }}
                      className="mr-1 shrink-0"
                    />
                    {activeProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono text-slate-200 bg-white/[0.04] border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-white/[0.08]">
                  {activeProject.link && (
                    <a
                      href={activeProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        boxShadow: `0 10px 28px -8px ${activeProject.accent.glow}`,
                      }}
                      className={`flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r ${activeProject.accent.gradientClass} hover:brightness-110 transition-all whitespace-nowrap`}
                    >
                      Live Demo
                      <ExternalLink size={15} />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm text-slate-200 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 hover:border-white/30 transition-all cursor-pointer whitespace-nowrap"
                  >
                    Arquitectura & Captura
                  </button>
                </div>
              </SpotlightCard>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Modal de Arquitectura y Captura Completa */}
      <ProjectDetailModal
        project={activeProject}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </section>
  );
}