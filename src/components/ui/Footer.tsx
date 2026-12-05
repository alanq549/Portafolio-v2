import { Command, Download, Github, Linkedin, Mail } from "lucide-react";
import { PORTFOLIO_CHAPTERS } from "../../data/chapters";

interface FooterProps {
  onOpenCommandPalette: () => void;
}

export default function Footer({ onOpenCommandPalette }: FooterProps) {
  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-black/45 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/[0.08]">
          {/* Identidad */}
          <div className="space-y-1.5">
            <span className="block font-display font-bold text-lg text-white">
              Alan Quintana
            </span>
            <p className="text-xs sm:text-sm text-slate-400">
              Full Stack Developer · AI Integrator · Linux & Cloud
            </p>
          </div>

          {/* Capítulos de navegación rápida */}
          <nav
            aria-label="Navegación de pie de página"
            className="flex flex-wrap items-center gap-5 text-sm text-slate-400"
          >
            {PORTFOLIO_CHAPTERS.map((chapter) => (
              <button
                key={chapter.id}
                type="button"
                onClick={() => jumpTo(chapter.id)}
                className="hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                {chapter.label}
              </button>
            ))}
          </nav>

          {/* Acciones finales */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-xs font-mono text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <Command size={12} className="text-[#00F0FF]" />
              <span>K</span>
            </button>

            <a
              href="/CV_Alan_Quintana.pdf"
              download="CV_Alan_Quintana.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-xs font-medium text-slate-200 hover:text-white transition-colors"
            >
              <Download size={13} className="text-[#00F0FF]" />
              <span>CV</span>
            </a>

            <a
              href="https://github.com/alanq549"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-slate-300 hover:text-white transition-colors"
            >
              <Github size={15} />
            </a>

            <a
              href="https://www.linkedin.com/in/quintana-alan/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-slate-300 hover:text-white transition-colors"
            >
              <Linkedin size={15} />
            </a>

            <a
              href="mailto:quintannaalan@gmail.com"
              aria-label="Correo electrónico"
              className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-slate-300 hover:text-white transition-colors"
            >
              <Mail size={15} />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>© 2026 Alan Quintana. Todos los derechos reservados.</span>
          <span className="font-mono text-[11px] text-slate-500">
            México · CST
          </span>
        </div>
      </div>
    </footer>
  );
}