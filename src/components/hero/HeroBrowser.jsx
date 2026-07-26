import { motion } from "framer-motion";
import { FaGithub, FaReact } from "react-icons/fa";
import { SiTailwindcss, SiJavascript } from "react-icons/si";

import GlassCard from "../ui/GlassCard";
import TiltCard from "../ui/TiltCard";

import profileImage from "../../assets/images/Mukund.png";

function HeroBrowser() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        delay: 0.3,
      }}
      className="relative w-full max-w-xl"
    >
      {/* Background Glow */}
      <div className="absolute -inset-10 rounded-full bg-sky-500/20 blur-[120px]" />

      <TiltCard>
        <GlassCard className="overflow-hidden">
          {/* Browser Header */}
          <div className="flex items-center gap-2 border-b border-white/10 bg-slate-950/80 px-5 py-4">
            <span className="h-3 w-3 rounded-full bg-red-500"></span>
            <span className="h-3 w-3 rounded-full bg-yellow-500"></span>
            <span className="h-3 w-3 rounded-full bg-green-500"></span>

            <div className="ml-4 flex-1 rounded-full bg-slate-800 py-2 text-center text-xs text-slate-400">
              mukund.dev
            </div>
          </div>

          {/* Body */}
          <div className="space-y-8 p-8">
            {/* Profile */}
            <div className="flex items-center gap-5">
             <motion.div
  whileHover={{
    scale: 1.05,
  }}
  transition={{
    type: "spring",
    stiffness: 250,
  }}
  className="relative h-32 w-32 overflow-hidden rounded-full border-2 border-sky-400 bg-slate-900 shadow-[0_0_30px_rgba(56,189,248,0.35)]"
>
  <img
    src={profileImage}
    alt="Mukund Madhav"
    className="h-full w-full object-cover object-top"
  />

  <span className="absolute bottom-2 right-2 h-4 w-4 rounded-full border-2 border-slate-900 bg-green-400"></span>
</motion.div>

              <div>
                <h2 className="text-3xl font-extrabold text-white">
                  Mukund Madhav
                </h2>

                <p className="mt-1 text-slate-400">
                  React Frontend Developer
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs font-medium text-green-400">
                    ● Available for Work
                  </span>

                  <span className="rounded-full bg-sky-500/20 px-3 py-1 text-xs font-medium text-sky-300">
                    India 🇮🇳
                  </span>
                </div>
              </div>
            </div>

            {/* Tech Stack */}
            <div className="grid grid-cols-4 gap-4">
              {[
                {
                  icon: <FaReact />,
                  color: "text-cyan-400",
                },
                {
                  icon: <SiJavascript />,
                  color: "text-yellow-400",
                },
                {
                  icon: <SiTailwindcss />,
                  color: "text-sky-400",
                },
                {
                  icon: <FaGithub />,
                  color: "text-white",
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{
                    y: -8,
                    rotate: 6,
                    scale: 1.1,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                  }}
                  className="flex h-16 items-center justify-center rounded-2xl border border-white/10 bg-slate-800/60 text-3xl backdrop-blur-xl"
                >
                  <span className={item.color}>{item.icon}</span>
                </motion.div>
              ))}
            </div>

            {/* Featured Project */}
            <GlassCard className="p-5">
              <p className="text-sm uppercase tracking-widest text-sky-300">
                Featured Project
              </p>

              <h3 className="mt-3 text-xl font-bold text-white">
                🚀 AML Transaction Monitoring Dashboard
              </h3>

              <p className="mt-3 leading-7 text-slate-400">
                React • Tailwind CSS • Chart.js • Papa Parse • Risk Analysis
              </p>

              <div className="mt-5 h-1 overflow-hidden rounded-full bg-slate-800">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "85%" }}
                  transition={{
                    duration: 1.5,
                    delay: 0.6,
                  }}
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 to-cyan-400"
                />
              </div>
            </GlassCard>
          </div>
        </GlassCard>
      </TiltCard>
    </motion.div>
  );
}

export default HeroBrowser;