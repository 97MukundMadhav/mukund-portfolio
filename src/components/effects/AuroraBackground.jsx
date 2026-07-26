import { motion } from "framer-motion";

function AuroraBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Left Blob */}
      <motion.div
        animate={{
          x: [0, 60, -20, 0],
          y: [0, -40, 40, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-[-180px] top-20 h-[420px] w-[420px] rounded-full bg-sky-500/20 blur-[120px]"
      />

      {/* Right Blob */}
      <motion.div
        animate={{
          x: [0, -50, 20, 0],
          y: [0, 50, -30, 0],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-[-180px] top-40 h-[420px] w-[420px] rounded-full bg-cyan-400/20 blur-[120px]"
      />

      {/* Bottom Blob */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
        }}
        className="absolute bottom-[-150px] left-1/2 h-[350px] w-[350px] -translate-x-1/2 rounded-full bg-blue-600/15 blur-[130px]"
      />
    </div>
  );
}

export default AuroraBackground;