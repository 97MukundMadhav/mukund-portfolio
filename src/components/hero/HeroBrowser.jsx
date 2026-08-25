import { motion } from "framer-motion";
import { FaGithub, FaReact } from "react-icons/fa";
import { SiTailwindcss, SiJavascript } from "react-icons/si";

import GlassCard from "../ui/GlassCard";
import TiltCard from "../ui/TiltCard";

import profileImage from "../../assets/images/Mukund.png";

function HeroBrowser() {
  const techStack = [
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
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        delay: 0.3,
      }}
      className="
        relative
        mx-auto
        w-full
        min-w-0
        max-w-xl
      "
    >
      {/* Background Glow */}
      <div
        className="
          pointer-events-none
          absolute
          -inset-6
          rounded-full
          bg-sky-500/20
          blur-[90px]
          sm:-inset-10
          sm:blur-[120px]
        "
      />

      <TiltCard>
        <GlassCard className="w-full min-w-0 overflow-hidden">
          {/* ================= BROWSER HEADER ================= */}
          <div
            className="
              flex
              min-w-0
              items-center
              gap-2
              border-b
              border-white/10
              bg-slate-950/80
              px-4
              py-3
              sm:px-5
              sm:py-4
            "
          >
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-red-500 sm:h-3 sm:w-3" />

            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-yellow-500 sm:h-3 sm:w-3" />

            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-green-500 sm:h-3 sm:w-3" />

            <div
              className="
                ml-2
                min-w-0
                flex-1
                truncate
                rounded-full
                bg-slate-800
                px-3
                py-2
                text-center
                text-[10px]
                text-slate-400
                sm:ml-4
                sm:text-xs
              "
            >
              mukund.dev
            </div>
          </div>

          {/* ================= BODY ================= */}
          <div
            className="
              min-w-0
              space-y-6
              p-4
              sm:space-y-8
              sm:p-6
              lg:p-8
            "
          >
            {/* ================= PROFILE ================= */}
            <div
              className="
                flex
                min-w-0
                flex-col
                items-center
                gap-4
                text-center
                sm:flex-row
                sm:items-center
                sm:gap-5
                sm:text-left
              "
            >
              {/* Profile Image */}
              <motion.div
                whileHover={{
                  scale: 1.05,
                }}
                transition={{
                  type: "spring",
                  stiffness: 250,
                }}
                className="
                  relative
                  h-24
                  w-24
                  shrink-0
                  overflow-hidden
                  rounded-full
                  border-2
                  border-sky-400
                  bg-slate-900
                  shadow-[0_0_30px_rgba(56,189,248,0.35)]
                  sm:h-28
                  sm:w-28
                  lg:h-32
                  lg:w-32
                "
              >
                <img
                  src={profileImage}
                  alt="Mukund Madhav"
                  className="h-full w-full object-cover object-top"
                />

                <span
                  className="
                    absolute
                    bottom-1
                    right-1
                    h-4
                    w-4
                    rounded-full
                    border-2
                    border-slate-900
                    bg-green-400
                    sm:bottom-2
                    sm:right-2
                  "
                />
              </motion.div>

              {/* Profile Information */}
              <div className="min-w-0">
                <h2
                  className="
                    break-words
                    text-2xl
                    font-extrabold
                    leading-tight
                    text-white
                    sm:text-3xl
                  "
                >
                  Mukund Madhav
                </h2>

                <p className="mt-1 text-sm text-slate-400 sm:text-base">
                  React Frontend Developer
                </p>

                {/* Availability */}
                <div
                  className="
                    mt-3
                    flex
                    flex-wrap
                    justify-center
                    gap-2
                    sm:justify-start
                  "
                >
                  <span
                    className="
                      rounded-full
                      bg-green-500/20
                      px-3
                      py-1
                      text-[10px]
                      font-medium
                      text-green-400
                      sm:text-xs
                    "
                  >
                    ● Available for Work
                  </span>

                  <span
                    className="
                      rounded-full
                      bg-sky-500/20
                      px-3
                      py-1
                      text-[10px]
                      font-medium
                      text-sky-300
                      sm:text-xs
                    "
                  >
                    India 🇮🇳
                  </span>
                </div>
              </div>
            </div>

            {/* ================= TECH STACK ================= */}
            <div
              className="
                grid
                grid-cols-2
                gap-3
                sm:grid-cols-4
                sm:gap-4
              "
            >
              {techStack.map((item, index) => (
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
                  className="
                    flex
                    h-14
                    min-w-0
                    items-center
                    justify-center
                    rounded-2xl
                    border
                    border-white/10
                    bg-slate-800/60
                    text-2xl
                    backdrop-blur-xl
                    sm:h-16
                    sm:text-3xl
                  "
                >
                  <span className={item.color}>{item.icon}</span>
                </motion.div>
              ))}
            </div>

            {/* ================= FEATURED PROJECT ================= */}
            <GlassCard className="min-w-0 p-4 sm:p-5">
              <p
                className="
                  text-xs
                  uppercase
                  tracking-[0.2em]
                  text-sky-300
                  sm:text-sm
                  sm:tracking-widest
                "
              >
                Featured Project
              </p>

              <h3
                className="
                  mt-3
                  break-words
                  text-lg
                  font-bold
                  leading-snug
                  text-white
                  sm:text-xl
                "
              >
                🚀 AML Transaction Monitoring Dashboard
              </h3>

              <p
                className="
                  mt-3
                  break-words
                  text-sm
                  leading-6
                  text-slate-400
                  sm:text-base
                  sm:leading-7
                "
              >
                React • Tailwind CSS • Chart.js • Papa Parse • Risk Analysis
              </p>

              {/* Progress */}
              <div className="mt-5 h-1 overflow-hidden rounded-full bg-slate-800">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "85%" }}
                  transition={{
                    duration: 1.5,
                    delay: 0.6,
                  }}
                  className="
                    h-full
                    rounded-full
                    bg-gradient-to-r
                    from-sky-400
                    to-cyan-400
                  "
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
