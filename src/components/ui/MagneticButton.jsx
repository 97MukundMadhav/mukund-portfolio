import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";

function MagneticButton({
  children,
  className = "",
  href,
  onClick,
  target,
  rel,
}) {
  const ref = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, {
    stiffness: 150,
    damping: 12,
  });

  const springY = useSpring(y, {
    stiffness: 150,
    damping: 12,
  });

  function handleMouseMove(e) {
    const rect = ref.current.getBoundingClientRect();

    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    const moveX = (mx - rect.width / 2) * 0.25;
    const moveY = (my - rect.height / 2) * 0.25;

    x.set(moveX);
    y.set(moveY);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  const commonProps = {
    ref,
    style: {
      x: springX,
      y: springY,
    },
    onMouseMove: handleMouseMove,
    onMouseLeave: handleLeave,
    whileTap: {
      scale: 0.95,
    },
    className: `
      inline-flex
      items-center
      justify-center
      gap-2
      rounded-xl
      transition-all
      duration-300
      ${className}
    `,
  };

  if (href) {
    return (
      <motion.a
        {...commonProps}
        href={href}
        target={target}
        rel={rel}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      {...commonProps}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
}

export default MagneticButton;