import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Compass,
  Copy,
  Download,
  FolderGit2,
  Mail,
  Search,
  X,
} from "lucide-react";
import { projectsData } from "../../data/projectsData";
import { PORTFOLIO_CHAPTERS } from "../../data/chapters";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenContact: () => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: React.ReactNode;
  action: () => void;
}

export default function CommandPalette({
  open,
  onClose,
  onOpenContact,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose]);

  const commands = useMemo<CommandItem[]>(() => {
    const chapterCommands: CommandItem[] = PORTFOLIO_CHAPTERS.map((ch) => ({
      id: `chap-${ch.id}`,
      group: "Capítulos",
      label: `${ch.index}. Ir a ${ch.label}`,
      hint: `#${ch.id}`,
      icon: <Compass size={15} className="text-[#00F0FF]" />,
      action: () => {
        onClose();
        document.getElementById(ch.id)?.scrollIntoView({ behavior: "smooth" });
      },
    }));

    const projectCommands: CommandItem[] = projectsData.map((project) => ({
      id: `proj-${project.id}`,
      group: "Proyectos",
      label: project.title,
      hint: project.category,
      icon: <FolderGit2 size={15} style={{ color: project.accent.primary }} />,
      action: () => {
        onClose();
        const targetUrl = project.link || project.apkUrl || project.repoUrl;
        if (targetUrl) {
          const link = document.createElement("a");
          link.href = targetUrl;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.click();
        } else {
          document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
        }
      },
    }));

    const actionCommands: CommandItem[] = [
      {
        id: "act-contact",
        group: "Acciones",
        label: "Abrir tarjeta rápida de contacto",
        hint: "Redes & CV",
        icon: <Mail size={15} className="text-[#8B5CF6]" />,
        action: () => {
          onClose();
          onOpenContact();
        },
      },
      {
        id: "act-copy",
        group: "Acciones",
        label: copied ? "Correo copiado al portapapeles" : "Copiar correo electrónico",
        hint: "quintannaalan@gmail.com",
        icon: copied ? (
          <Check size={15} className="text-emerald-400" />
        ) : (
          <Copy size={15} className="text-slate-300" />
        ),
        action: () => {
          navigator.clipboard.writeText("quintannaalan@gmail.com");
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        },
      },
      {
        id: "act-cv",
        group: "Acciones",
        label: "Descargar CV (PDF)",
        hint: "Alan Quintana",
        icon: <Download size={15} className="text-[#00F0FF]" />,
        action: () => {
          onClose();
          const link = document.createElement("a");
          link.href = "/CV_Alan_Quintana.pdf";
          link.download = "CV_Alan_Quintana.pdf";
          link.click();
        },
      },
    ];

    return [...chapterCommands, ...actionCommands, ...projectCommands];
  }, [copied, onClose, onOpenContact]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[12vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Paleta rápida de navegación"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-xl rounded-2xl p-px bg-gradient-to-br from-white/20 via-white/5 to-[#00F0FF]/35 shadow-[0_30px_90px_-15px_rgba(0,0,0,0.9)]"
          >
            <div className="rounded-[15px] bg-[#080910]/95 backdrop-blur-2xl overflow-hidden">
              {/* Buscador */}
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
                <Search size={16} className="text-slate-400 shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ir a capítulo, proyecto o acción..."
                  className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Cerrar paleta"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X size={15} />
                </button>
              </div>

              {/* Resultados */}
              <div className="max-h-[340px] overflow-y-auto p-2 space-y-1">
                {filtered.length > 0 ? (
                  filtered.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.action}
                      className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left hover:bg-white/[0.06] transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-7 h-7 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0">
                          {item.icon}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-slate-200 group-hover:text-white truncate">
                            {item.label}
                          </p>
                          <p className="text-[11px] font-mono text-slate-500 truncate">
                            {item.group}
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-400 shrink-0">
                        <span className="hidden sm:inline">{item.hint}</span>
                        <ArrowUpRight size={13} className="opacity-60 group-hover:opacity-100" />
                      </span>
                    </button>
                  ))
                ) : (
                  <p className="py-8 text-center text-sm text-slate-500">
                    Sin coincidencias para "{query}"
                  </p>
                )}
              </div>

              <div className="px-4 py-2.5 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>Navegación rápida</span>
                <span>ESC para cerrar</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
