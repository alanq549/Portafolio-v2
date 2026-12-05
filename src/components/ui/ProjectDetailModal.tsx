import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Code2,
  ExternalLink,
  Layers,
  Server,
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
                {!imgError ? (
                  <img
                    src={project.image}
                    alt={`Captura de pantalla de ${project.title}`}
                    referrerPolicy="no-referrer"
                    onError={() => setFailedSrc(project.image)}
                    className="w-full max-h-[380px] object-cover object-top"
                  />
                ) : (
                  <div className="h-56 flex flex-col items-center justify-center gap-2 text-slate-400">
                    <ImageIcon size={28} />
                    <span className="text-sm">{project.title}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C12] via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Título y descripción completa */}
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                <div className="space-y-3 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 font-mono">
                    <span>{project.role}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.deploy}</span>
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

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r ${project.accent.gradientClass} shadow-lg hover:brightness-110 transition-all whitespace-nowrap`}
                  >
                    Abrir Live Demo
                    <ExternalLink size={15} />
                  </a>
                )}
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
