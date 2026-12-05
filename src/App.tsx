import { useEffect, useState } from "react";
import Scene3D from "./components/3d/Scene3D";
import Hero from "./components/sections/Hero";
import BentoGrid from "./components/sections/BentoGrid";
import TechStack from "./components/sections/TechStack";
import ContactSection from "./components/sections/ContactSection";
import Footer from "./components/ui/Footer";
import SpatialChapterRail from "./components/ui/SpatialChapterRail";
import CommandPalette from "./components/ui/CommandPalette";
import ContactModal from "./components/ui/ContactModal";

function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <main className="min-h-screen text-white selection:bg-neonPurple selection:text-white overflow-x-hidden">
      <Scene3D />

      <SpatialChapterRail />

      <Hero
        onOpenContact={() => setContactOpen(true)}
        onOpenCommandPalette={() => setPaletteOpen(true)}
      />
      <BentoGrid />
      <TechStack />
      <ContactSection onOpenQuickModal={() => setContactOpen(true)} />
      <Footer onOpenCommandPalette={() => setPaletteOpen(true)} />

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenContact={() => setContactOpen(true)}
      />
    </main>
  );
}

export default App;