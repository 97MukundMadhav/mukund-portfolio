import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

import Container from "../common/Container";
import MagneticButton from "../ui/MagneticButton";

import AuroraBackground from "../effects/AuroraBackground";
import HeroBackground from "./HeroBackground";
import HeroBrowser from "./HeroBrowser";
import HeroSocial from "./HeroSocial";

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#030712] pt-24 lg:pt-28"
    >
      {/* Background */}
      <HeroBackground />
      <AuroraBackground />

      <Container>
        <div className="relative z-10 grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-3 rounded-full border border-sky-500/20 bg-sky-500/10 px-5 py-2 backdrop-blur-xl">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />

              <span className="text-sm font-medium tracking-wide text-sky-300">
                Available for Frontend Developer Roles
              </span>
            </div>

            {/* Heading */}
            <h1 className="mt-8 text-5xl font-black leading-tight text-white md:text-6xl lg:text-7xl">
              Hi, I'm
              <br />

              <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
                Mukund Madhav
              </span>
            </h1>

            {/* Typing */}
            <div className="mt-5 text-2xl font-semibold text-slate-300 md:text-3xl">
              <TypeAnimation
                sequence={[
                  "React Developer",
                  2000,
                  "Frontend Developer",
                  2000,
                  "JavaScript Developer",
                  2000,
                  "UI Developer",
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </div>

            {/* Description */}
            <p className="mt-8 max-w-xl text-lg leading-9 text-slate-400">
              I build fast, responsive and high-performance web applications
              using React, JavaScript and Tailwind CSS. Passionate about
              creating scalable products with clean UI and exceptional user
              experiences.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-5">
              <MagneticButton
                type="button"
                href="#projects"
                className="bg-gradient-to-r from-sky-500 to-cyan-500 px-8 py-4 font-semibold text-white shadow-lg shadow-sky-500/30 hover:shadow-sky-500/50"
              >
                View Projects
              </MagneticButton>

              <MagneticButton
                type="button"
                href="/resume.pdf"
                download
                className="border border-white/10 bg-white/5 px-8 py-4 font-semibold text-white backdrop-blur-xl hover:border-sky-400/30 hover:bg-white/10"
              >
                Download Resume
              </MagneticButton>
            </div>

            {/* Social */}
            <HeroSocial />

            {/* Stats */}
            <div className="mt-14 flex flex-wrap gap-12">
              <div className="transition duration-300 hover:-translate-y-1">
                <h3 className="text-4xl font-black text-white">5+</h3>

                <p className="mt-2 text-slate-500">
                  Projects
                </p>
              </div>

              <div className="transition duration-300 hover:-translate-y-1">
                <h3 className="text-4xl font-black text-white">2024</h3>

                <p className="mt-2 text-slate-500">
                  Graduate
                </p>
              </div>

              <div className="transition duration-300 hover:-translate-y-1">
                <h3 className="text-4xl font-black text-white">100%</h3>

                <p className="mt-2 text-slate-500">
                  Responsive
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
            className="flex justify-center lg:justify-end"
          >
            <HeroBrowser />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;