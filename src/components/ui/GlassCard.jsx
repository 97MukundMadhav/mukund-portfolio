import { motion } from "framer-motion";

function GlassCard({
  children,
  className = "",
  hover = true,
}) {
  return (
    <motion.div
      whileHover={hover ? { y: -8, scale: 1.02 } : {}}
      transition={{
        duration: 0.3,
        ease: "easeOut",
      }}
      className={`
        relative overflow-hidden rounded-3xl
        border border-white/10
        bg-white/5
        backdrop-blur-xl
        shadow-2xl
        ${className}
      `}
    >
      {/* Top Glow */}
      <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-sky-400/50 to-transparent" />

      {/* Side Glow */}
      <div className="absolute -right-20 top-10 h-40 w-40 rounded-full bg-sky-500/10 blur-3xl" />

      {children}
    </motion.div>
  );
}

export default GlassCard;