import { motion, useMotionValue } from "framer-motion";
import { useEffect } from "react";

function Spotlight() {
  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);

  useEffect(() => {
    const move = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", move);

    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-0"
      style={{
        background: `radial-gradient(600px at ${mouseX.get()}px ${mouseY.get()}px,
        rgba(56,189,248,0.15),
        transparent 80%)`,
      }}
    />
  );
}

export default Spotlight;