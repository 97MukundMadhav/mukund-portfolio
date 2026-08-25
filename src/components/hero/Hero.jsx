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
      className="
        relative
        flex
        min-h-screen
        w-full
        items-center
        overflow-hidden
        bg-[#030712]
        pt-24
        sm:pt-28
        lg:pt-28
      "
    >
      {/* Background */}
      <HeroBackground />
      <AuroraBackground />

      <Container>
        <div
          className="
            relative
            z-10
            grid
            w-full
            min-w-0
            items-center
            gap-12
            sm:gap-14
            lg:grid-cols-[1.1fr_0.9fr]
            lg:gap-16
          "
        >
          {/* ================= LEFT ================= */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="min-w-0 w-full"
          >
            {/* Badge */}
            <div
              className="
                inline-flex
                max-w-full
                items-center
                gap-2
                rounded-full
                border
                border-sky-500/20
                bg-sky-500/10
                px-3
                py-2
                backdrop-blur-xl
                sm:gap-3
                sm:px-5
              "
            >
              <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-green-400" />

              <span
                className="
                  truncate
                  text-xs
                  font-medium
                  tracking-wide
                  text-sky-300
                  sm:text-sm
                "
              >
                Available for Frontend Developer Roles
              </span>
            </div>

            {/* Heading */}
            <h1
              className="
                mt-7
                max-w-full
                break-words
                text-4xl
                font-black
                leading-[1.05]
                text-white
                sm:mt-8
                sm:text-5xl
                md:text-6xl
                lg:text-7xl
              "
            >
              Hi, I'm
              <br />

              <span
                className="
                  break-words
                  bg-gradient-to-r
                  from-sky-400
                  via-cyan-300
                  to-blue-500
                  bg-clip-text
                  text-transparent
                "
              >
                Mukund Madhav
              </span>
            </h1>

            {/* Typing */}
            <div
              className="
                mt-4
                min-h-[2.5rem]
                max-w-full
                break-words
                text-xl
                font-semibold
                leading-tight
                text-slate-300
                sm:mt-5
                sm:text-2xl
                md:text-3xl
              "
            >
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
            <p
              className="
                mt-6
                w-full
                max-w-xl
                text-base
                leading-7
                text-slate-400
                sm:mt-8
                sm:text-lg
                sm:leading-9
              "
            >
              I build fast, responsive and high-performance web applications
              using React, JavaScript and Tailwind CSS. Passionate about
              creating scalable products with clean UI and exceptional user
              experiences.
            </p>

            {/* Buttons */}
            <div
              className="
                mt-8
                flex
                w-full
                flex-col
                gap-3
                sm:mt-10
                sm:flex-row
                sm:flex-wrap
                sm:gap-5
              "
            >
              <MagneticButton
                type="button"
                href="#projects"
                className="
                  w-full
                  bg-gradient-to-r
                  from-sky-500
                  to-cyan-500
                  px-8
                  py-4
                  text-center
                  font-semibold
                  text-white
                  shadow-lg
                  shadow-sky-500/30
                  hover:shadow-sky-500/50
                  sm:w-auto
                "
              >
                View Projects
              </MagneticButton>

              <MagneticButton
                type="button"
                href="/resume.pdf"
                download
                className="
                  w-full
                  border
                  border-white/10
                  bg-white/5
                  px-8
                  py-4
                  text-center
                  font-semibold
                  text-white
                  backdrop-blur-xl
                  hover:border-sky-400/30
                  hover:bg-white/10
                  sm:w-auto
                "
              >
                Download Resume
              </MagneticButton>
            </div>

            {/* Social */}
            <div className="mt-8 sm:mt-10">
              <HeroSocial />
            </div>

            {/* Stats */}
            <div
              className="
                mt-10
                grid
                grid-cols-3
                gap-4
                sm:mt-14
                sm:flex
                sm:flex-wrap
                sm:gap-12
              "
            >
              <div className="min-w-0 transition duration-300 hover:-translate-y-1">
                <h3
                  className="
                    text-2xl
                    font-black
                    text-white
                    sm:text-4xl
                  "
                >
                  5+
                </h3>

                <p className="mt-1 text-xs text-slate-500 sm:mt-2 sm:text-base">
                  Projects
                </p>
              </div>

              <div className="min-w-0 transition duration-300 hover:-translate-y-1">
                <h3
                  className="
                    text-2xl
                    font-black
                    text-white
                    sm:text-4xl
                  "
                >
                  2024
                </h3>

                <p className="mt-1 text-xs text-slate-500 sm:mt-2 sm:text-base">
                  Graduate
                </p>
              </div>

              <div className="min-w-0 transition duration-300 hover:-translate-y-1">
                <h3
                  className="
                    text-2xl
                    font-black
                    text-white
                    sm:text-4xl
                  "
                >
                  100%
                </h3>

                <p className="mt-1 text-xs text-slate-500 sm:mt-2 sm:text-base">
                  Responsive
                </p>
              </div>
            </div>
          </motion.div>

          {/* ================= RIGHT ================= */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
            className="
              flex
              min-w-0
              w-full
              justify-center
              overflow-visible
              lg:justify-end
            "
          >
            <div className="w-full min-w-0 max-w-xl">
              <HeroBrowser />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;
