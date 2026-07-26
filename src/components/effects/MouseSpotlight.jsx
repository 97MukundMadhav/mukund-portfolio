import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

function MouseSpotlight() {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const x = useSpring(mouseX, {
    stiffness: 120,
    damping: 20,
  });

  const y = useSpring(mouseY, {
    stiffness: 120,
    damping: 20,
  });

  useEffect(() => {
    function move(e) {
      mouseX.set(e.clientX - 250);
      mouseY.set(e.clientY - 250);
    }

    window.addEventListener("mousemove", move);

    return () => {
      window.removeEventListener("mousemove", move);
    };
  }, []);

  return (
    <motion.div
      style={{ x, y }}
      className="pointer-events-none fixed left-0 top-0 z-[1] h-[500px] w-[500px] rounded-full bg-sky-500/10 blur-[140px]"
    />
  );
}

export default MouseSpotlight;