import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

function CursorTrail() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const x = useSpring(mouseX, {
    stiffness: 180,
    damping: 20,
  });

  const y = useSpring(mouseY, {
    stiffness: 180,
    damping: 20,
  });

  useEffect(() => {
    function move(e) {
      mouseX.set(e.clientX - 18);
      mouseY.set(e.clientY - 18);
    }

    window.addEventListener("mousemove", move);

    return () => {
      window.removeEventListener("mousemove", move);
    };
  }, []);

  return (
    <motion.div
      style={{
        x,
        y,
      }}
      className="pointer-events-none fixed left-0 top-0 z-[9998] h-9 w-9 rounded-full bg-sky-400/30 blur-xl"
    />
  );
}

export default CursorTrail;