import React from "react";
import {
  BarChart3,
  Code2,
  Cpu,
  Database,
  Plug,
  ShieldCheck,
} from "lucide-react";
import type { OrbitalNodeCategory, OrbitalNodeData } from "../../data/projectsData";

interface OrbitalNodeProps {
  node: OrbitalNodeData;
  isSelected: boolean;
  isConnected?: boolean;
  onSelect: () => void;
  onHoverStart?: () => void;
  onHoverEnd?: () => void;
  compact?: boolean;
  className?: string;
}

const categoryIcons: Record<
  OrbitalNodeCategory,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  security: ShieldCheck,
  frontend: Code2,
  database: Database,
  integration: Plug,
  deploy: Cpu,
  analytics: BarChart3,
};

export default function OrbitalNode({
  node,
  isSelected,
  isConnected = false,
  onSelect,
  onHoverStart,
  onHoverEnd,
  compact = false,
  className = "",
}: OrbitalNodeProps) {
  const Icon = categoryIcons[node.category];

  const borderGradient = isSelected
    ? `linear-gradient(135deg, ${node.color}cc, rgba(255,255,255,0.22) 55%, ${node.color}66)`
    : isConnected
      ? `linear-gradient(135deg, ${node.color}70, rgba(255,255,255,0.12) 55%, ${node.color}30)`
      : "linear-gradient(135deg, rgba(255,255,255,0.16), rgba(255,255,255,0.04) 55%, rgba(255,255,255,0.1))";

  const shadowStyle = isSelected
    ? `0 0 28px -4px ${node.color}75, 0 12px 28px -12px rgba(0,0,0,0.85)`
    : isConnected
      ? `0 0 18px -6px ${node.color}45, 0 12px 28px -12px rgba(0,0,0,0.8)`
      : "0 12px 28px -12px rgba(0,0,0,0.8)";

  return (
    <div
      style={{
        background: borderGradient,
        boxShadow: shadowStyle,
      }}
      className={`p-px rounded-xl transition-all duration-300 ${className}`}
    >
      <button
        type="button"
        onClick={onSelect}
        onMouseEnter={onHoverStart}
        onMouseLeave={onHoverEnd}
        onFocus={onHoverStart}
        onBlur={onHoverEnd}
        aria-pressed={isSelected}
        style={{
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.1)",
        }}
        className={`group w-full text-left flex items-center gap-2.5 rounded-[11px] backdrop-blur-xl transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 cursor-pointer ${
          isSelected
            ? "bg-[#0B0E1A]/95"
            : isConnected
              ? "bg-[#090B15]/90"
              : "bg-[#080910]/80 hover:bg-[#0D101B]/95"
        } ${compact ? "px-3 py-2" : "px-3.5 py-2.5"}`}
      >
        <div
          style={{
            backgroundColor: `${node.color}20`,
            color: node.color,
            borderColor: isSelected || isConnected ? `${node.color}65` : `${node.color}40`,
          }}
          className={`${
            compact ? "w-8 h-8 rounded-lg" : "w-9 h-9 rounded-xl"
          } border flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105`}
        >
          <Icon size={compact ? 15 : 17} />
        </div>

        <div className="min-w-0 pr-0.5">
          <span
            style={{ color: isSelected || isConnected ? node.color : "#94A3B8" }}
            className="block font-mono text-[9px] tracking-widest uppercase leading-tight transition-colors duration-200 whitespace-nowrap"
          >
            {node.label}
          </span>
          <span
            className={`block font-semibold text-white leading-snug whitespace-nowrap truncate ${
              compact ? "text-xs" : "text-sm"
            }`}
          >
            {node.title}
          </span>
          <span className="block text-[10px] text-slate-400 truncate leading-tight">
            {node.tech}
          </span>
        </div>
      </button>
    </div>
  );
}
