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
  Download,
  ExternalLink,
  GitBranch,
  Maximize2,
  Network,
  Server,
  Smartphone,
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
  // 0: Superior Centro
  {
    className: "md:absolute md:top-2 md:left-1/2 md:-translate-x-1/2 md:w-[186px] lg:w-[216px] z-30",
    curvature: 0,
    reverse: false,
    duration: 2.9,
    delay: 0,
    floatY: 4,
    floatDuration: 4.2,
  },
  // 1: Superior Derecha
  {
    className: "md:absolute md:top-16 md:right-2 lg:right-6 xl:right-12 md:w-[178px] lg:w-[212px] z-30",
    curvature: -40,
    reverse: true,
    duration: 3.1,
    delay: 0.35,
    floatY: 5,
    floatDuration: 4.5,
  },
  // 2: Centro Derecha
  {
    className: "md:absolute md:top-1/2 md:-translate-y-1/2 md:right-0 lg:right-1 xl:right-4 md:w-[178px] lg:w-[212px] z-30",
    curvature: 0,
    reverse: true,
    duration: 3.3,
    delay: 0.7,
    floatY: 4,
    floatDuration: 4.9,
  },
  // 3: Inferior Derecha
  {
    className: "md:absolute md:bottom-16 md:right-2 lg:right-6 xl:right-12 md:w-[178px] lg:w-[212px] z-30",
    curvature: 40,
    reverse: true,
    duration: 3.2,
    delay: 1.05,
    floatY: 5,
    floatDuration: 4.6,
  },
  // 4: Inferior Centro
  {
    className: "md:absolute md:bottom-2 md:left-1/2 md:-translate-x-1/2 md:w-[186px] lg:w-[216px] z-30",
    curvature: 0,
    reverse: true,
    duration: 3.0,
    delay: 0.5,
    floatY: 4,
    floatDuration: 4.4,
  },
  // 5: Inferior Izquierda
  {
    className: "md:absolute md:bottom-16 md:left-2 lg:left-6 xl:left-12 md:w-[178px] lg:w-[212px] z-30",
    curvature: 40,
    reverse: false,
    duration: 3.4,
    delay: 1.25,
    floatY: 5,
    floatDuration: 5.0,
  },
  // 6: Centro Izquierda
  {
    className: "md:absolute md:top-1/2 md:-translate-y-1/2 md:left-0 lg:left-1 xl:left-4 md:w-[178px] lg:w-[212px] z-30",
    curvature: 0,
    reverse: false,
    duration: 3.3,
    delay: 0.85,
    floatY: 4,
    floatDuration: 4.8,
  },
  // 7: Superior Izquierda
  {
    className: "md:absolute md:top-16 md:left-2 lg:left-6 xl:left-12 md:w-[178px] lg:w-[212px] z-30",
    curvature: -40,
    reverse: false,
    duration: 3.0,
    delay: 0.2,
    floatY: 5,
    floatDuration: 4.3,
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
  const node6Ref = useRef<HTMLDivElement>(null);
  const node7Ref = useRef<HTMLDivElement>(null);
  const nodeRefs = [
    node0Ref,
    node1Ref,
    node2Ref,
    node3Ref,
    node4Ref,
    node5Ref,
    node6Ref,
    node7Ref,
  ];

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

      {/* Selector Linear de 5 Tarjetas con Hairline Specular Borders */}
      <div
        role="tablist"
        aria-label="Selector de proyectos"
        onKeyDown={handleKeyDown}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mb-10"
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
            className="relative w-full flex flex-col items-center justify-center md:h-[630px] lg:h-[670px] py-4 md:py-0"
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
                  background: `radial-gradient(circle, ${activeProject.accent.primary}2c 0%, transparent 65%)`,
                }}
                className="w-[380px] h-[380px] md:w-[460px] md:h-[460px] rounded-full blur-[90px] -translate-x-10 -translate-y-4 transition-colors duration-700"
              />
              <div
                style={{
                  background: `radial-gradient(circle, ${activeProject.accent.secondary}32 0%, transparent 65%)`,
                }}
                className="w-[400px] h-[400px] md:w-[480px] md:h-[480px] rounded-full blur-[95px] translate-x-10 translate-y-6 transition-colors duration-700"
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
                className="w-[420px] h-[420px] lg:w-[480px] lg:h-[480px] opacity-70"
              >
                <circle
                  cx="230"
                  cy="230"
                  r="222"
                  fill="none"
                  stroke={activeProject.accent.primary}
                  strokeWidth="1"
                  strokeOpacity="0.26"
                  strokeDasharray="10 8 2 8"
                />
                <circle
                  cx="230"
                  cy="230"
                  r="206"
                  fill="none"
                  stroke={activeProject.accent.secondary}
                  strokeWidth="1.5"
                  strokeOpacity="0.36"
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
                className="absolute w-[540px] h-[540px] lg:w-[630px] lg:h-[630px] opacity-60"
              >
                <circle
                  cx="320"
                  cy="320"
                  r="312"
                  fill="none"
                  stroke={activeProject.accent.secondary}
                  strokeWidth="1"
                  strokeOpacity="0.22"
                  strokeDasharray="4 10"
                />
                <circle
                  cx="320"
                  cy="320"
                  r="294"
                  fill="none"
                  stroke={activeProject.accent.primary}
                  strokeWidth="1.25"
                  strokeOpacity="0.28"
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

            {/* 8 NODOS CLAVE DEL PROYECTO EN ÓRBITA (Desktop MD+) */}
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

            {/* NÚCLEO CENTRAL DEL GRAFO (Integrado al diseño Cyber / Linear) */}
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
              className="relative z-20 w-full max-w-[340px] md:max-w-[270px] lg:max-w-[345px]"
            >
              {/* Botón lateral izquierdo (<) para cambiar al proyecto anterior */}
              <div
                style={{
                  background: `linear-gradient(135deg, ${activeProject.accent.primary}66, rgba(255,255,255,0.12) 55%, ${activeProject.accent.secondary}55)`,
                  boxShadow: `0 8px 24px -8px ${activeProject.accent.glow}`,
                }}
                className="absolute left-3.5 md:-left-11 lg:-left-14 top-1/2 -translate-y-1/2 z-30 p-px rounded-xl transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrev();
                  }}
                  aria-label="Proyecto anterior"
                  style={{
                    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.1)",
                  }}
                  className="group w-8 h-10 md:w-9 md:h-12 lg:w-10 lg:h-12 rounded-[11px] bg-[#070912]/88 hover:bg-[#0D1122]/95 backdrop-blur-xl flex items-center justify-center text-slate-300 hover:text-white transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                >
                  <ChevronLeft
                    size={18}
                    style={{ color: activeProject.accent.primary }}
                    className="transition-transform duration-200 group-hover:-translate-x-0.5"
                  />
                </button>
              </div>

              {/* Botón lateral derecho (>) para cambiar al siguiente proyecto */}
              <div
                style={{
                  background: `linear-gradient(135deg, ${activeProject.accent.primary}66, rgba(255,255,255,0.12) 55%, ${activeProject.accent.secondary}55)`,
                  boxShadow: `0 8px 24px -8px ${activeProject.accent.glow}`,
                }}
                className="absolute right-3.5 md:-right-11 lg:-right-14 top-1/2 -translate-y-1/2 z-30 p-px rounded-xl transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNext();
                  }}
                  aria-label="Siguiente proyecto"
                  style={{
                    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.1)",
                  }}
                  className="group w-8 h-10 md:w-9 md:h-12 lg:w-10 lg:h-12 rounded-[11px] bg-[#070912]/88 hover:bg-[#0D1122]/95 backdrop-blur-xl flex items-center justify-center text-slate-300 hover:text-white transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                >
                  <ChevronRight
                    size={18}
                    style={{ color: activeProject.accent.primary }}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </button>
              </div>

              <SpotlightCard
                spotlightColor={`${activeProject.accent.primary}28`}
                borderGlowColor={activeProject.accent.primary}
                innerClassName="bg-[#060811]/88 backdrop-blur-2xl"
              >
                {/* Cabecera HUD del Núcleo (reemplaza ventana genérica macOS) */}
                <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-white/[0.02] border-b border-white/[0.08]">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      style={{
                        backgroundColor: activeProject.accent.primary,
                        boxShadow: `0 0 10px ${activeProject.accent.primary}`,
                      }}
                      className="w-2 h-2 rounded-full shrink-0"
                    />
                    <span className="font-mono text-[10px] tracking-widest uppercase text-slate-400">
                      Núcleo
                    </span>
                    <span className="text-slate-600" aria-hidden="true">
                      /
                    </span>
                    <span className="font-mono text-[11px] text-slate-200 truncate">
                      {activeProject.slug}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    aria-label="Ampliar vista del proyecto"
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-[10px] font-mono text-slate-300 hover:text-white transition-colors cursor-pointer shrink-0"
                  >
                    <Maximize2 size={11} />
                    <span className="hidden sm:inline">Vista</span>
                  </button>
                </div>

                {/* Viewport Holográfico de la Captura Real */}
                <div
                  onClick={() => setModalOpen(true)}
                  className="group relative cursor-pointer p-2.5 bg-[#05060C]"
                >
                  <div className="relative rounded-xl overflow-hidden border border-white/[0.08] bg-[#04050A]">
                    {!imgError && activeProject.platform === "android" ? (
                      <div className="relative h-44 md:h-40 lg:h-48 w-full overflow-hidden">
                        {/* Fondo ambiental difuminado derivado de la misma captura */}
                        <img
                          src={activeProject.image}
                          alt=""
                          aria-hidden="true"
                          referrerPolicy="no-referrer"
                          className="absolute inset-0 w-full h-full object-cover scale-150 blur-2xl opacity-40 saturate-125 pointer-events-none"
                        />
                        <div
                          aria-hidden="true"
                          style={{
                            background: `linear-gradient(145deg, ${activeProject.accent.primary}20 0%, rgba(4,6,11,0.58) 50%, ${activeProject.accent.secondary}26 100%)`,
                          }}
                          className="pointer-events-none absolute inset-0"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_38%,rgba(5,6,12,0.82)_100%)]"
                        />

                        {/* Composición: Dispositivo móvil real + ficha compacta */}
                        <div className="relative z-10 h-full w-full flex items-center justify-center gap-3.5 md:gap-3 lg:gap-4 px-3.5 py-2.5">
                          <div
                            style={{
                              boxShadow: `0 16px 34px -10px rgba(0,0,0,0.9), 0 0 22px -10px ${activeProject.accent.primary}66`,
                            }}
                            className="h-full aspect-[9/19] shrink-0 rounded-[14px] p-[2.5px] bg-gradient-to-b from-white/30 via-white/12 to-white/5 transition-transform duration-500 group-hover:scale-[1.04] group-hover:-rotate-1"
                          >
                            <div className="relative w-full h-full rounded-[11.5px] overflow-hidden bg-[#060A0B]">
                              <span
                                aria-hidden="true"
                                className="absolute top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-black/85 ring-1 ring-white/15 z-10"
                              />
                              <img
                                src={activeProject.image}
                                alt={`Vista previa de ${activeProject.title}`}
                                referrerPolicy="no-referrer"
                                onError={() => setFailedImageSrc(activeProject.image)}
                                className="w-full h-full object-cover object-bottom brightness-[0.96] group-hover:brightness-105 transition-all duration-500"
                              />
                            </div>
                          </div>

                          <div className="min-w-0 text-left space-y-1.5">
                            <span
                              style={{ color: activeProject.accent.primary }}
                              className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-widest"
                            >
                              <Smartphone size={10} />
                              <span>Android App</span>
                            </span>
                            <p className="font-display font-bold text-xs lg:text-[13px] text-white leading-tight">
                              Interfaz móvil en Compose
                            </p>
                            <div className="flex flex-wrap gap-1 pt-0.5">
                              <span className="px-1.5 py-0.5 rounded bg-black/45 border border-white/12 font-mono text-[9px] text-slate-200">
                                Room v12
                              </span>
                              <span className="px-1.5 py-0.5 rounded bg-black/45 border border-white/12 font-mono text-[9px] text-slate-200">
                                v1.0.0
                              </span>
                            </div>
                            <p className="hidden lg:block font-mono text-[9px] text-slate-400 pt-0.5">
                              Clic para ampliar vista
                            </p>
                          </div>
                        </div>
                      </div>
                    ) : !imgError ? (
                      <>
                        <img
                          src={activeProject.image}
                          alt={`Vista previa de ${activeProject.title}`}
                          referrerPolicy="no-referrer"
                          onError={() => setFailedImageSrc(activeProject.image)}
                          className="w-full h-36 md:h-36 lg:h-44 object-cover object-top brightness-[0.84] contrast-[1.06] saturate-[0.9] group-hover:brightness-100 group-hover:saturate-100 group-hover:scale-[1.04] transition-all duration-500"
                        />
                        {/* Tinte atmosférico + viñeta oscura para fundir capturas web con el fondo */}
                        <div
                          aria-hidden="true"
                          style={{
                            background: `linear-gradient(155deg, ${activeProject.accent.primary}22 0%, transparent 45%, ${activeProject.accent.secondary}26 100%)`,
                          }}
                          className="pointer-events-none absolute inset-0 opacity-85 group-hover:opacity-45 transition-opacity duration-500"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(5,6,12,0.82)_100%)]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05060C] via-[#05060C]/20 to-transparent"
                        />
                      </>
                    ) : activeProject.platform === "android" ? (
                      <div className="h-36 md:h-36 lg:h-44 flex items-center justify-center gap-3.5 px-4 bg-[#05070E]">
                        <div
                          style={{ borderColor: `${activeProject.accent.primary}45` }}
                          className="w-16 h-28 rounded-xl border bg-white/[0.03] flex flex-col items-center justify-between py-2 px-1.5 shrink-0"
                        >
                          <span className="w-5 h-0.5 rounded-full bg-white/20" />
                          <Smartphone
                            size={20}
                            style={{ color: activeProject.accent.primary }}
                          />
                          <div className="w-full space-y-1">
                            <span className="block h-1 w-full rounded bg-white/15" />
                            <span className="block h-1 w-2/3 rounded bg-white/10" />
                          </div>
                        </div>
                        <div className="text-left min-w-0">
                          <span
                            style={{ color: activeProject.accent.primary }}
                            className="block font-mono text-[10px] uppercase tracking-wider mb-1"
                          >
                            Android Offline-First
                          </span>
                          <p className="text-xs font-medium text-slate-200 leading-snug">
                            Captura móvil pendiente
                          </p>
                          <p className="font-mono text-[10px] text-slate-500 mt-1 truncate">
                            {activeProject.image}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="h-40 flex flex-col items-center justify-center gap-2 text-slate-400">
                        <ImageIcon size={28} />
                        <span className="text-xs">{activeProject.title}</span>
                      </div>
                    )}

                    {/* Retícula HUD sutil en las esquinas del viewport */}
                    <span
                      aria-hidden="true"
                      style={{ borderColor: `${activeProject.accent.primary}90` }}
                      className="pointer-events-none absolute top-2 left-2 w-2.5 h-2.5 border-t border-l rounded-tl-[2px] opacity-75"
                    />
                    <span
                      aria-hidden="true"
                      style={{ borderColor: `${activeProject.accent.primary}90` }}
                      className="pointer-events-none absolute top-2 right-2 w-2.5 h-2.5 border-t border-r rounded-tr-[2px] opacity-75"
                    />
                    <span
                      aria-hidden="true"
                      style={{ borderColor: `${activeProject.accent.secondary}90` }}
                      className="pointer-events-none absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l rounded-bl-[2px] opacity-75"
                    />
                    <span
                      aria-hidden="true"
                      style={{ borderColor: `${activeProject.accent.secondary}90` }}
                      className="pointer-events-none absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r rounded-br-[2px] opacity-75"
                    />
                  </div>
                </div>

                {/* Pie integrado del Núcleo (título + nodo activo + acción Demo) */}
                <div className="px-3.5 pb-3 pt-1 flex items-center justify-between gap-2.5">
                  <div className="min-w-0">
                    <span
                      style={{ color: activeProject.accent.primary }}
                      className="block font-mono text-[9px] uppercase tracking-widest truncate"
                    >
                      {activeProject.category}
                    </span>
                    <span className="block font-display font-bold text-sm text-white truncate">
                      {activeProject.shortTitle}
                    </span>
                  </div>

                  {activeProject.link ? (
                    <a
                      href={activeProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      style={{
                        boxShadow: `0 6px 18px -6px ${activeProject.accent.glow}`,
                      }}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-[11px] font-semibold text-white bg-gradient-to-r ${activeProject.accent.gradientClass} hover:brightness-110 transition-all whitespace-nowrap shrink-0`}
                    >
                      {activeProject.linkLabel ? "Demo v1" : "Demo"}
                      <ExternalLink size={11} />
                    </a>
                  ) : activeProject.apkUrl ? (
                    <a
                      href={activeProject.apkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                      aria-label={`Descargar APK de ${activeProject.title}`}
                      onClick={(e) => e.stopPropagation()}
                      style={{
                        boxShadow: `0 6px 18px -6px ${activeProject.accent.glow}`,
                      }}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-[11px] font-semibold text-white bg-gradient-to-r ${activeProject.accent.gradientClass} hover:brightness-110 transition-all whitespace-nowrap shrink-0`}
                    >
                      APK
                      <Download size={11} />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setModalOpen(true)}
                      style={{
                        boxShadow: `0 6px 18px -6px ${activeProject.accent.glow}`,
                      }}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-[11px] font-semibold text-white bg-gradient-to-r ${activeProject.accent.gradientClass} hover:brightness-110 transition-all whitespace-nowrap shrink-0 cursor-pointer`}
                    >
                      <Smartphone size={11} />
                      {activeProject.platform === "android" ? "APK" : "Detalle"}
                    </button>
                  )}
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
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-2xl font-display font-bold text-white leading-tight text-balance">
                        {activeProject.title}
                      </h3>
                      {activeProject.statusTag && (
                        <span
                          style={{
                            color: activeProject.accent.primary,
                            borderColor: `${activeProject.accent.primary}40`,
                            backgroundColor: activeProject.accent.badgeBg,
                          }}
                          className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md border font-mono text-[11px] shrink-0"
                        >
                          {activeProject.statusTag}
                        </span>
                      )}
                    </div>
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

                <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2 border-t border-white/[0.08]">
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
                      {activeProject.linkLabel ?? "Live Demo"}
                      <ExternalLink size={15} />
                    </a>
                  )}
                  {activeProject.apkUrl && (
                    <a
                      href={activeProject.apkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                      style={{
                        boxShadow: `0 10px 28px -8px ${activeProject.accent.glow}`,
                      }}
                      className={`flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r ${activeProject.accent.gradientClass} hover:brightness-110 transition-all whitespace-nowrap`}
                    >
                      Descargar APK (v1.0.0)
                      <Download size={15} />
                    </a>
                  )}
                  {activeProject.repoUrl && (
                    <a
                      href={activeProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm text-slate-200 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 hover:border-white/30 transition-all whitespace-nowrap"
                    >
                      <GitBranch size={15} style={{ color: activeProject.accent.primary }} />
                      Rama develop
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    className={`${
                      !activeProject.link && !activeProject.apkUrl ? "flex-1 " : ""
                    }inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm text-slate-200 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 hover:border-white/30 transition-all cursor-pointer whitespace-nowrap`}
                  >
                    {activeProject.platform === "android" && (
                      <Smartphone size={15} style={{ color: activeProject.accent.primary }} />
                    )}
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