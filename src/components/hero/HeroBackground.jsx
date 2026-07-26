import { motion } from "framer-motion";
import {
  FaReact,
  FaGithub,
  FaGitAlt,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiJavascript,
} from "react-icons/si";
import { HiArrowUpRight } from "react-icons/hi2";

function HeroBrowser() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="relative mx-auto w-full max-w-[560px]"
    >
      {/* Glow */}
      <div className="absolute -inset-10 rounded-full bg-sky-500/20 blur-[120px]" />

      {/* Floating Icons */}

      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
        className="absolute -left-8 top-20 z-20 rounded-2xl border border-white/10 bg-slate-900/80 p-4 backdrop-blur-xl"
      >
        <FaReact className="text-4xl text-cyan-400" />
      </motion.div>

      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ repeat: Infinity, duration: 5 }}
        className="absolute -right-6 top-12 z-20 rounded-2xl border border-white/10 bg-slate-900/80 p-4 backdrop-blur-xl"
      >
        <SiTailwindcss className="text-4xl text-sky-400" />
      </motion.div>

      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ repeat: Infinity, duration: 4.5 }}
        className="absolute bottom-10 -left-10 z-20 rounded-2xl border border-white/10 bg-slate-900/80 p-4 backdrop-blur-xl"
      >
        <SiJavascript className="text-4xl text-yellow-400" />
      </motion.div>

      {/* Browser */}

      <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-slate-900/70 shadow-[0_30px_80px_rgba(0,0,0,.45)] backdrop-blur-xl">

        {/* Browser Header */}

        <div className="flex items-center gap-2 border-b border-white/10 bg-slate-950/80 px-6 py-4">
          <span className="h-3 w-3 rounded-full bg-red-500"></span>
          <span className="h-3 w-3 rounded-full bg-yellow-500"></span>
          <span className="h-3 w-3 rounded-full bg-green-500"></span>

          <div className="ml-5 flex-1 rounded-full bg-slate-800 py-2 text-center text-sm text-slate-400">
            mukund.dev
          </div>
        </div>

        {/* Preview */}

        <div className="p-8">

          {/* Card */}

          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">

            {/* Avatar */}

            <div className="flex justify-center">
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-blue-600 text-5xl font-black text-white shadow-xl">
                M
              </div>
            </div>

            <h2 className="mt-6 text-center text-3xl font-bold text-white">
              Mukund Madhav
            </h2>

            <p className="mt-3 text-center text-slate-400">
              Frontend Developer
            </p>

            <div className="mt-6 flex justify-center">
              <span className="rounded-full bg-green-500/20 px-4 py-2 text-sm text-green-400">
                ● Available for Work
              </span>
            </div>

            {/* Tech */}

            <div className="mt-8 flex justify-center gap-5 text-3xl">
              <FaReact className="text-cyan-400" />
              <SiJavascript className="text-yellow-400" />
              <SiTailwindcss className="text-sky-400" />
              <FaGitAlt className="text-orange-500" />
            </div>

            {/* Project */}

            <div className="mt-8 rounded-2xl border border-white/10 bg-slate-950/70 p-5">

              <div className="flex items-center justify-between">

                <div>
                  <h3 className="font-semibold text-white">
                    AML Dashboard
                  </h3>

                  <p className="mt-1 text-sm text-slate-400">
                    React • Tailwind • Charts
                  </p>
                </div>

                <HiArrowUpRight className="text-2xl text-sky-400" />

              </div>

            </div>

            {/* GitHub */}

            <button className="mt-8 flex w-full items-center justify-center gap-3 rounded-2xl border border-white/10 bg-slate-800 py-4 font-semibold text-white transition hover:bg-slate-700">
              <FaGithub />
              View GitHub
            </button>

          </div>

        </div>

      </div>
    </motion.div>
  );
}

export default HeroBrowser;