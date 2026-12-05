import { motion, useScroll, useSpring } from "framer-motion";

export default function SpatialChapterRail() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: smoothProgress }}
      className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#00F0FF] via-[#7B2CBF] to-[#3B82F6] z-40 pointer-events-none"
    />
  );
}
