import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Code2,
  Download,
  ExternalLink,
  GitBranch,
  Layers,
  Server,
  Smartphone,
  X,
  Image as ImageIcon,
} from "lucide-react";
import type { Project } from "../../data/projectsData";

interface ProjectDetailModalProps {
  project: Project | null;
  open: boolean;
  onClose: () => void;
}

export default function ProjectDetailModal({
  project,
  open,
  onClose,
}: ProjectDetailModalProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const imgError = Boolean(project && failedSrc === project.image);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && project && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            style={{
              borderColor: `${project.accent.primary}35`,
              boxShadow: `0 25px 80px -20px ${project.accent.glow}`,
            }}
            className="relative z-10 w-full max-w-4xl max-h-[88vh] overflow-y-auto overscroll-contain rounded-2xl bg-[#0B0C12] border text-white"
          >
            {/* Header del modal */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 py-4 bg-[#0B0C12]/95 backdrop-blur-md border-b border-white/10">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-xs text-slate-400 truncate">
                  {project.slug}
                </span>
                <span className="hidden sm:inline text-slate-600">·</span>
                <span
                  style={{ color: project.accent.primary }}
                  className="hidden sm:inline text-xs font-medium truncate"
                >
                  {project.category}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar detalle del proyecto"
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              {/* Vista previa en alta resolución */}
              <div className="relative rounded-xl overflow-hidden border border-white/10 bg-[#07080D]">
                {!imgError && project.platform === "android" ? (
                  <div className="relative overflow-hidden">
                    {/* Fondo ambiental difuminado derivado de la captura */}
                    <img
                      src={project.image}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover scale-125 blur-3xl opacity-35 saturate-125 pointer-events-none"
                    />
                    <div
                      aria-hidden="true"
                      style={{
                        background: `linear-gradient(135deg, rgba(6,10,16,0.78) 0%, ${project.accent.primary}18 48%, rgba(6,8,14,0.92) 100%)`,
                      }}
                      className="pointer-events-none absolute inset-0"
                    />

                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 p-6 sm:p-8">
                      {/* Marco realista de teléfono Android */}
                      <div
                        style={{
                          boxShadow: `0 28px 70px -18px rgba(0,0,0,0.95), 0 0 42px -16px ${project.accent.primary}55`,
                        }}
                        className="w-[205px] sm:w-[228px] aspect-[9/19] shrink-0 rounded-[28px] p-[6px] bg-gradient-to-b from-white/25 via-[#141A22] to-white/10 border border-white/15"
                      >
                        <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-[#060A0B]">
                          <span
                            aria-hidden="true"
                            className="absolute top-2 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#040608] ring-1 ring-white/15 z-10"
                          />
                          <img
                            src={project.image}
                            alt={`Captura de pantalla de ${project.title}`}
                            referrerPolicy="no-referrer"
                            onError={() => setFailedSrc(project.image)}
                            className="w-full h-full object-cover object-bottom"
                          />
                        </div>
                      </div>

                      {/* Ficha editorial compacta junto al dispositivo */}
                      <div className="max-w-sm space-y-5 text-center md:text-left">
                        <div className="space-y-2">
                          <span
                            style={{ color: project.accent.primary }}
                            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider"
                          >
                            <Smartphone size={14} />
                            <span>Vista Previa Móvil · v1.0.0</span>
                          </span>
                          <p className="text-lg sm:text-xl font-display font-bold text-white leading-snug">
                            Diseñada para pantalla vertical Android
                          </p>
                          <p className="text-sm text-slate-300 leading-relaxed">
                            Captura real del módulo Hoy con progreso diario, actividad en
                            foco y barra de navegación inferior en Jetpack Compose.
                          </p>
                        </div>

                        <div className="grid grid-cols-2 gap-2.5 text-left">
                          {[
                            { label: "Hoy", detail: "Timeline & foco" },
                            { label: "Agenda", detail: "Vista semanal" },
                            { label: "Catálogo", detail: "Árbol de rutinas" },
                            { label: "Métricas", detail: "Gráficas Vico" },
                          ].map((space) => (
                            <div
                              key={space.label}
                              className="px-3 py-2.5 rounded-xl bg-black/35 border border-white/10 backdrop-blur-md"
                            >
                              <span
                                style={{ color: project.accent.primary }}
                                className="block font-mono text-[11px] font-semibold"
                              >
                                {space.label}
                              </span>
                              <span className="block text-xs text-slate-300">
                                {space.detail}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : !imgError ? (
                  <>
                    <img
                      src={project.image}
                      alt={`Captura de pantalla de ${project.title}`}
                      referrerPolicy="no-referrer"
                      onError={() => setFailedSrc(project.image)}
                      className="w-full max-h-[380px] object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C12] via-transparent to-transparent pointer-events-none" />
                  </>
                ) : project.platform === "android" ? (
                  <div className="h-60 flex flex-col sm:flex-row items-center justify-center gap-6 px-6 bg-[#070912]">
                    <div
                      style={{ borderColor: `${project.accent.primary}55` }}
                      className="w-24 h-44 rounded-2xl border bg-white/[0.03] flex flex-col items-center justify-between py-3 px-2.5 shrink-0"
                    >
                      <span className="w-8 h-1 rounded-full bg-white/20" />
                      <Smartphone size={28} style={{ color: project.accent.primary }} />
                      <div className="w-full space-y-1.5">
                        <span className="block h-1.5 w-full rounded bg-white/15" />
                        <span className="block h-1.5 w-3/4 rounded bg-white/10" />
                      </div>
                    </div>
                    <div className="text-center sm:text-left max-w-sm space-y-1.5">
                      <span
                        style={{ color: project.accent.primary }}
                        className="inline-block font-mono text-xs uppercase tracking-wider"
                      >
                        Espacio reservado · App Móvil Android
                      </span>
                      <p className="text-sm font-semibold text-white">
                        Captura de RoutineOS pendiente de carga
                      </p>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Al guardar la captura en{" "}
                        <code className="font-mono text-slate-200">
                          public{project.image}
                        </code>{" "}
                        se mostrará automáticamente en este visor y en el Núcleo.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="h-56 flex flex-col items-center justify-center gap-2 text-slate-400">
                    <ImageIcon size={28} />
                    <span className="text-sm">{project.title}</span>
                  </div>
                )}
              </div>

              {/* Título y descripción completa */}
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                <div className="space-y-3 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 font-mono">
                    <span>{project.role}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.deploy}</span>
                    {project.statusTag && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span style={{ color: project.accent.primary }}>
                          {project.statusTag}
                        </span>
                      </>
                    )}
                  </div>
                  <h3
                    id="project-modal-title"
                    className="text-2xl sm:text-3xl font-display font-bold text-white"
                  >
                    {project.title}
                  </h3>
                  <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                    {project.longDesc}
                  </p>
                </div>

                <div className="flex flex-col gap-2.5 shrink-0">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r ${project.accent.gradientClass} shadow-lg hover:brightness-110 transition-all whitespace-nowrap`}
                    >
                      {project.linkLabel ?? "Abrir Live Demo"}
                      <ExternalLink size={15} />
                    </a>
                  )}
                  {project.apkUrl && (
                    <a
                      href={project.apkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                      className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r ${project.accent.gradientClass} shadow-lg hover:brightness-110 transition-all whitespace-nowrap`}
                    >
                      Descargar APK
                      <Download size={15} />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm text-slate-200 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 transition-all whitespace-nowrap"
                    >
                      <GitBranch size={15} style={{ color: project.accent.primary }} />
                      Ver rama develop
                    </a>
                  )}
                  {project.platform === "android" && !project.apkUrl && (
                    <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-300 whitespace-nowrap">
                      <Smartphone size={14} style={{ color: project.accent.primary }} />
                      <span>APK Nativo · Release pendiente</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Características & Stack */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4 border-t border-white/10">
                <div className="md:col-span-7 space-y-4">
                  <h4 className="flex items-center gap-2 text-sm font-semibold text-white">
                    <Layers size={16} style={{ color: project.accent.primary }} />
                    Capacidades e Implementación
                  </h4>
                  <ul className="space-y-2.5">
                    {project.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed"
                      >
                        <CheckCircle2
                          size={16}
                          style={{ color: project.accent.primary }}
                          className="shrink-0 mt-0.5"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-5 space-y-5">
                  <div className="space-y-3">
                    <h4 className="flex items-center gap-2 text-sm font-semibold text-white">
                      <Code2 size={16} style={{ color: project.accent.primary }} />
                      Stack Tecnológico
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1.5 rounded-lg text-xs font-mono text-slate-200 bg-white/[0.04] border border-white/10"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                      <Server size={14} style={{ color: project.accent.secondary }} />
                      <span>Infraestructura: {project.deploy}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
