import { motion } from "framer-motion";

function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#030712]"
    >
      {/* Background Glow */}
      <div className="absolute h-[500px] w-[500px] rounded-full bg-sky-500/20 blur-[140px]" />

      <div className="relative flex flex-col items-center">
        {/* Animated Logo */}
        <motion.div
          initial={{
            scale: 0.5,
            opacity: 0,
            rotate: -180,
          }}
          animate={{
            scale: 1,
            opacity: 1,
            rotate: 0,
          }}
          transition={{
            duration: 1,
            ease: "easeOut",
          }}
          className="flex h-32 w-32 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-xl"
        >
          <span className="bg-gradient-to-r from-sky-400 to-blue-600 bg-clip-text text-6xl font-black text-transparent">
            M
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{
            opacity: 0,
            y: 25,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.4,
            duration: 0.7,
          }}
          className="mt-10 text-4xl font-bold tracking-wide text-white"
        >
          Mukund Madhav
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 0.7,
          }}
          className="mt-3 text-slate-400"
        >
          Frontend Developer • React Developer
        </motion.p>

        {/* Progress Bar */}
        <div className="mt-12 h-[4px] w-72 overflow-hidden rounded-full bg-white/10">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{
              duration: 2,
              ease: "easeInOut",
            }}
            className="h-full rounded-full bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500"
          />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
          className="mt-5 text-sm tracking-[4px] uppercase text-slate-500"
        >
          Loading Portfolio
        </motion.p>
      </div>
    </motion.div>
  );
}

export default Loader;