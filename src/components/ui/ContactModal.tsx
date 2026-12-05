import { useState } from "react";
import {
  Download,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Copy,
  Check,
  ExternalLink,
  Terminal,
} from "lucide-react";
import Modal from "./Modal";

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ContactModal({ open, onClose }: ContactModalProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText("quintannaalan@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const contacts = [
    {
      label: "GitHub",
      href: "https://github.com/alanq549",
      icon: <Github size={20} />,
      color:
        "hover:text-white hover:border-white/40 hover:bg-white/[0.08]",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/quintana-alan/",
      icon: <Linkedin size={20} />,
      color:
        "hover:text-[#38BDF8] hover:border-[#38BDF8]/45 hover:bg-[#38BDF8]/10",
    },
    {
      label: "WhatsApp",
      href: "https://wa.me/527121953494",
      icon: <MessageCircle size={20} />,
      color:
        "hover:text-[#10B981] hover:border-[#10B981]/45 hover:bg-[#10B981]/10",
    },
  ];

  return (
    <Modal open={open} onClose={onClose} title="">
      <div className="relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-center gap-5 mb-7 pb-6 border-b border-white/10">
          <div className="relative w-20 h-20 rounded-2xl bg-[#0B0D18] border border-white/15 flex items-center justify-center shrink-0">
            <Terminal size={32} className="text-[#00F0FF]" />
          </div>

          <div className="text-center sm:text-left">
            <h3 className="text-xl font-display font-bold text-white">
              Alan Quintana
            </h3>
            <p className="text-[#00F0FF] font-mono text-xs mb-1.5 tracking-wide">
              Full Stack Developer & AI Integrator
            </p>
            <p className="text-slate-400 text-xs leading-relaxed">
              ¿Tienes un proyecto o desafío técnico? Escríbeme por cualquiera de
              estos canales.
            </p>
          </div>
        </div>

        <div className="space-y-3.5">
          <div className="flex items-center justify-between bg-white/[0.04] border border-white/10 p-3.5 rounded-xl">
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2 bg-white/[0.06] rounded-lg text-slate-300 shrink-0">
                <Mail size={18} />
              </div>
              <div className="min-w-0">
                <span className="block text-[10px] text-[#00F0FF] font-mono uppercase tracking-wider">
                  Correo Principal
                </span>
                <span className="block text-sm text-white font-medium truncate">
                  quintannaalan@gmail.com
                </span>
              </div>
            </div>

            <div className="flex gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer"
                title="Copiar correo"
                aria-label="Copiar correo"
              >
                {copied ? (
                  <Check size={16} className="text-emerald-400" />
                ) : (
                  <Copy size={16} />
                )}
              </button>
              <a
                href="mailto:quintannaalan@gmail.com"
                className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-[#00F0FF] transition-colors"
                title="Enviar correo"
                aria-label="Enviar correo"
              >
                <ExternalLink size={16} />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {contacts.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex flex-col items-center justify-center gap-1.5 p-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-slate-300 transition-all duration-200 ${c.color}`}
              >
                {c.icon}
                <span className="text-xs font-medium">{c.label}</span>
              </a>
            ))}
          </div>

          <a
            href="/CV_Alan_Quintana.pdf"
            download="CV_Alan_Quintana.pdf"
            className="w-full mt-2 flex items-center justify-center gap-2.5 p-3.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] hover:brightness-110 text-white text-sm font-semibold transition-all"
          >
            <Download size={17} />
            <span>Descargar CV (PDF)</span>
          </a>
        </div>
      </div>
    </Modal>
  );
}
