export interface ChapterItem {
  id: string;
  index: string;
  label: string;
}

export const PORTFOLIO_CHAPTERS: ChapterItem[] = [
  { id: "hero", index: "01", label: "Inicio" },
  { id: "projects", index: "02", label: "Proyectos" },
  { id: "stack", index: "03", label: "Stack" },
  { id: "contact", index: "04", label: "Contacto" },
];
