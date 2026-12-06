import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Check,
  Command,
  Copy,
  Download,
  Github,
  Linkedin,
  Layers,
  Server,
  User,
} from "lucide-react";
import SpotlightCard from "../ui/SpotlightCard";

interface HeroProps {
  onOpenContact: () => void;
  onOpenCommandPalette: () => void;
}

type CardTab = "perfil" | "enfoque" | "accesos";

const Hero: React.FC<HeroProps> = ({
  onOpenContact,
  onOpenCommandPalette,
}) => {
  const [activeTab, setActiveTab] = useState<CardTab>("perfil");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("quintannaalan@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center px-4 sm:px-6 py-14 lg:py-16 overflow-hidden"
    >
      {/* Cuadrícula arquitectónica sutil con máscara radial (misma firma visual que Proyectos) */}
      <div
        aria-hidden="true"
        style={{
          maskImage:
            "radial-gradient(ellipse 75% 70% at 35% 45%, rgba(0,0,0,0.85) 20%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 70% at 35% 45%, rgba(0,0,0,0.85) 20%, transparent 80%)",
        }}
        className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:32px_32px]"
      />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
        {/* COLUMNA IZQUIERDA (7 cols): Tipografía Editorial Limpia */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          {/* Kicker editorial sin puntos parpadeantes ni píldoras */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mb-5 flex flex-wrap items-center gap-2.5 text-xs font-mono text-slate-300"
          >
            <span className="text-[#00F0FF]">Disponible para colaborar</span>
            <span className="text-slate-600" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-400">México (CST)</span>
            <span className="text-slate-600" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-400">Remoto / Híbrido</span>
          </motion.div>

          <motion.h1
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="text-[clamp(2.5rem,5.4vw,4.5rem)] font-display font-extrabold leading-[1.06] tracking-tight mb-6 text-white text-balance"
          >
            Hola, soy{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#60A5FA] to-[#8B5CF6]">
              Alan Quintana
            </span>
          </motion.h1>

          {/* Roles como tipografía limpia con separadores */}
          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="font-mono text-sm sm:text-base text-slate-200 mb-7 flex flex-wrap items-center gap-x-3 gap-y-1"
          >
            <span>Full Stack Developer</span>
            <span className="text-[#00F0FF]" aria-hidden="true">
              /
            </span>
            <span>AI Integrator</span>
            <span className="text-[#8B5CF6]" aria-hidden="true">
              /
            </span>
            <span>Linux & Cloud</span>
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4 max-w-2xl mb-9"
          >
            <p className="text-base sm:text-lg text-slate-200/90 leading-relaxed">
              Desarrollo software full-stack con enfoque en arquitecturas sólidas,
              interfaces interactivas claras y sistemas preparados para escalar sin
              fricción.
            </p>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              Desde servidores Linux y despliegue contenerizado en la nube hasta
              experiencias web modernas en React y Three.js.
            </p>
          </motion.div>

          {/* Acciones Primarias + Acceso Rápido ⌘K */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={scrollToProjects}
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] hover:brightness-110 text-white font-semibold text-sm shadow-[0_12px_30px_-8px_rgba(124,58,237,0.55)] transition-all cursor-pointer whitespace-nowrap"
            >
              Explorar Proyectos
              <ArrowRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </button>

            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/15 hover:border-[#00F0FF]/50 text-slate-100 hover:text-white font-medium text-sm transition-all cursor-pointer whitespace-nowrap"
            >
              Contacto Rápido
            </button>

            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-3 rounded-xl text-xs font-mono text-slate-400 hover:text-white hover:bg-white/[0.04] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Command size={13} className="text-[#00F0FF]" />
              <span>K · Navegación rápida</span>
            </button>
          </motion.div>
        </div>

        {/* COLUMNA DERECHA (5 cols): Escenario superior despejado para el Búho 3D + Tarjeta compacta abajo */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex flex-col justify-end pt-2 lg:pt-[260px]"
        >
          <SpotlightCard
            spotlightColor="rgba(0, 240, 255, 0.16)"
            borderGlowColor="rgba(139, 92, 246, 0.7)"
            innerClassName="p-4 sm:p-5 bg-[#060811]/60 backdrop-blur-xl"
          >
            {/* Tabs reales dentro de la tarjeta interactiva */}
            <div className="flex items-center justify-between gap-2 pb-3.5 mb-3.5 border-b border-white/[0.08]">
              <div
                role="tablist"
                aria-label="Resumen interactivo de perfil"
                className="flex items-center gap-1 p-1 rounded-xl bg-white/[0.03] border border-white/[0.07]"
              >
                {[
                  { id: "perfil" as const, label: "Perfil", icon: User },
                  { id: "enfoque" as const, label: "Enfoque", icon: Layers },
                  { id: "accesos" as const, label: "CV & Redes", icon: Server },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(tab.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? "bg-white/12 text-white"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      <Icon size={12} className={active ? "text-[#00F0FF]" : ""} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Contenido real de cada pestaña con transición fluida */}
            <AnimatePresence mode="wait">
              {activeTab === "perfil" && (
                <motion.div
                  key="perfil"
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4"
                >
                  <div>
                    <p className="font-mono text-[11px] text-[#00F0FF] mb-1">
                      Ingeniería de Producto & Sistemas
                    </p>
                    <h2 className="text-lg font-display font-bold text-white">
                      Construcción Full-Stack de principio a fin
                    </h2>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Combino diseño de interfaces fluidas en React/TypeScript con
                    arquitecturas backend resilientes, bases de datos híbridas y
                    despliegue en contenedores Linux.
                  </p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-slate-400 pt-2 border-t border-white/[0.06]">
                    <span>4 Sistemas en vivo</span>
                    <span aria-hidden="true">·</span>
                    <span>React · Node.js · AWS · Docker</span>
                  </div>
                </motion.div>
              )}

              {activeTab === "enfoque" && (
                <motion.div
                  key="enfoque"
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-3"
                >
                  <p className="font-mono text-[11px] text-[#8B5CF6]">
                    Arquitectura & Flujo de Trabajo
                  </p>
                  <ul className="space-y-2.5 text-sm text-slate-300">
                    <li className="flex items-start gap-2">
                      <span className="text-[#00F0FF] font-mono">01.</span>
                      <span>
                        Frontend reactivo, animaciones GPU y visualización 3D con Three.js.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#00F0FF] font-mono">02.</span>
                      <span>
                        APIs seguras, autenticación por roles y persistencia MySQL/PostgreSQL.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#00F0FF] font-mono">03.</span>
                      <span>
                        Contenerización Docker, proxy inverso Nginx y CI/CD en nube.
                      </span>
                    </li>
                  </ul>
                </motion.div>
              )}

              {activeTab === "accesos" && (
                <motion.div
                  key="accesos"
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-3"
                >
                  <p className="font-mono text-[11px] text-[#00F0FF]">
                    Recursos Directos
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href="/CV_Alan_Quintana.pdf"
                      download="CV_Alan_Quintana.pdf"
                      className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 text-xs font-semibold text-white transition-colors"
                    >
                      <Download size={14} className="text-[#00F0FF]" />
                      Descargar CV
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 text-xs font-semibold text-white transition-colors cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check size={14} className="text-emerald-400" />
                          Correo copiado
                        </>
                      ) : (
                        <>
                          <Copy size={14} className="text-[#8B5CF6]" />
                          Copiar Correo
                        </>
                      )}
                    </button>

                    <a
                      href="https://github.com/alanq549"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-xs text-slate-200 transition-colors"
                    >
                      <Github size={14} />
                      GitHub
                    </a>

                    <a
                      href="https://www.linkedin.com/in/quintana-alan/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-xs text-slate-200 transition-colors"
                    >
                      <Linkedin size={14} />
                      LinkedIn
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </SpotlightCard>
        </motion.div>
      </div>

      {/* Indicador funcional de scroll alineado a la izquierda para dejar libre el centro 3D */}
      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-start">
          <button
            type="button"
            onClick={scrollToProjects}
            aria-label="Desplazar hacia Proyectos"
            className="pointer-events-auto inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.04] transition-colors cursor-pointer"
          >
            <motion.span
              animate={shouldReduceMotion ? undefined : { y: [0, 4, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex"
            >
              <ArrowDown size={14} className="text-[#00F0FF]" />
            </motion.span>
            <span className="text-[11px] font-mono uppercase tracking-widest">
              Explorar proyectos
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
