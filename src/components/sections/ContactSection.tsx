import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import SpotlightCard from "../ui/SpotlightCard";

interface ContactSectionProps {
  onOpenQuickModal: () => void;
}

const directChannels = [
  {
    label: "GitHub",
    handle: "@alanq549",
    description: "Código fuente, arquitectura y proyectos recientes.",
    href: "https://github.com/alanq549",
    color: "#E2E8F0",
    glow: "rgba(226, 232, 240, 0.45)",
    icon: Github,
  },
  {
    label: "LinkedIn",
    handle: "/in/quintana-alan",
    description: "Experiencia profesional, formación y trayectoria.",
    href: "https://www.linkedin.com/in/quintana-alan/",
    color: "#38BDF8",
    glow: "rgba(56, 189, 248, 0.6)",
    icon: Linkedin,
  },
  {
    label: "WhatsApp",
    handle: "+52 712 195 3494",
    description: "Contacto directo para propuestas o entrevistas.",
    href: "https://wa.me/527121953494",
    color: "#10B981",
    glow: "rgba(16, 185, 129, 0.6)",
    icon: MessageCircle,
  },
];

export default function ContactSection({
  onOpenQuickModal,
}: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("quintannaalan@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      className="py-24 px-4 sm:px-6 max-w-7xl mx-auto relative z-10"
    >
      {/* Cuadrícula sutil en máscara radial */}
      <div
        aria-hidden="true"
        style={{
          maskImage:
            "radial-gradient(ellipse 75% 70% at 50% 50%, rgba(0,0,0,0.85) 20%, transparent 82%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 70% at 50% 50%, rgba(0,0,0,0.85) 20%, transparent 82%)",
        }}
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:32px_32px]"
      />

      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="mb-10 max-w-2xl"
      >
        <div className="flex items-center gap-3 mb-2">
          <span className="w-1.5 h-8 rounded-full bg-[#8B5CF6] shadow-[0_0_14px_#8B5CF6]" />
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight">
            Contacto & Colaboración
          </h2>
        </div>
        <p className="text-slate-300/85 text-sm sm:text-base ml-4">
          Disponible para proyectos full-stack, integraciones con IA o roles de
          desarrollo donde la calidad técnica sea prioridad.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* COLUMNA IZQUIERDA (7 cols): Invitación principal + Email + CV */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.48, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <SpotlightCard
            spotlightColor="rgba(139, 92, 246, 0.2)"
            borderGlowColor="rgba(0, 240, 255, 0.75)"
            className="h-full"
            innerClassName="p-6 sm:p-8 flex flex-col justify-between gap-7 bg-[#060811]/62 backdrop-blur-xl"
          >
            <div className="space-y-4">
              <p className="font-mono text-xs text-[#00F0FF]">
                México (CST) · Respuesta directa
              </p>
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-white leading-tight text-balance">
                ¿Tienes un producto o reto técnico en puerta? Hablemos.
              </h3>
              <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed max-w-xl">
                Puedo integrarme en equipos de ingeniería o construir soluciones
                completas desde la arquitectura de datos hasta la experiencia final
                del usuario.
              </p>
            </div>

            {/* Bloque de Email Principal */}
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#00F0FF]/12 border border-[#00F0FF]/30 text-[#00F0FF] flex items-center justify-center shrink-0">
                  <Mail size={18} />
                </div>
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Correo Directo
                  </span>
                  <span className="block text-sm sm:text-base font-semibold text-white truncate">
                    quintannaalan@gmail.com
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 text-xs font-medium text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check size={14} className="text-emerald-400" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy size={14} />
                      Copiar
                    </>
                  )}
                </button>

                <a
                  href="mailto:quintannaalan@gmail.com"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] hover:brightness-110 text-xs font-semibold text-white transition-all whitespace-nowrap"
                >
                  <Send size={13} />
                  Escribir
                </a>
              </div>
            </div>

            {/* Acciones inferiores: Descargar CV + Tarjeta Rápida Modal */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <a
                href="/CV_Alan_Quintana.pdf"
                download="CV_Alan_Quintana.pdf"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/15 hover:border-[#00F0FF]/50 text-sm font-semibold text-white transition-all whitespace-nowrap"
              >
                <Download size={16} className="text-[#00F0FF]" />
                Descargar Curriculum (PDF)
              </a>

              <button
                type="button"
                onClick={onOpenQuickModal}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-sm font-medium text-slate-300 hover:text-white transition-all cursor-pointer whitespace-nowrap"
              >
                Ver Tarjeta Compacta
              </button>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* COLUMNA DERECHA (5 cols): Espacio superior despejado para el Búho 3D + Canales Directos */}
        <div className="lg:col-span-5 flex flex-col gap-4 justify-end lg:pt-12">
          {directChannels.map((channel, idx) => {
            const Icon = channel.icon;
            return (
              <motion.a
                key={channel.label}
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.42,
                  delay: shouldReduceMotion ? 0 : 0.1 + idx * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="block flex-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-2xl"
              >
                <SpotlightCard
                  spotlightColor={`${channel.color}18`}
                  borderGlowColor={channel.glow}
                  className="h-full"
                  innerClassName="p-5 flex items-center justify-between gap-4 bg-[#080910]/65"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div
                      style={{
                        backgroundColor: `${channel.color}18`,
                        borderColor: `${channel.color}40`,
                        color: channel.color,
                      }}
                      className="w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
                    >
                      <Icon size={20} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-display font-bold text-base text-white">
                          {channel.label}
                        </span>
                        <span className="font-mono text-xs text-slate-400 truncate">
                          {channel.handle}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">
                        {channel.description}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="text-slate-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                  />
                </SpotlightCard>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
