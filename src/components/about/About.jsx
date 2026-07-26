import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaGitAlt,
} from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";

import Reveal from "../animations/Reveal";
import GlassCard from "../ui/GlassCard";
import TiltCard from "../ui/TiltCard";

function About() {
  const skills = [
    { icon: <FaReact />, name: "React" },
    { icon: <FaJsSquare />, name: "JavaScript" },
    { icon: <SiTailwindcss />, name: "Tailwind CSS" },
    { icon: <FaHtml5 />, name: "HTML5" },
    { icon: <FaCss3Alt />, name: "CSS3" },
    { icon: <FaGitAlt />, name: "Git" },
  ];

  const stats = [
    {
      value: "3+",
      label: "Projects",
    },
    {
      value: "React",
      label: "Frontend",
    },
    {
      value: "100%",
      label: "Responsive",
    },
  ];

  return (
    <section
      id="about"
      className="relative bg-[#030712] py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <Reveal>
          <div className="text-center">
            <p className="font-semibold uppercase tracking-[0.3em] text-sky-400">
              About Me
            </p>

            <h2 className="mt-4 text-5xl font-black text-white md:text-6xl">
              Passionate Frontend Developer
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
              I build responsive, fast and modern web applications using
              React, JavaScript and Tailwind CSS. My focus is creating
              beautiful interfaces, clean architecture and exceptional
              user experiences.
            </p>
          </div>
        </Reveal>

        <div className="mt-20 grid gap-10 lg:grid-cols-2">
          {/* Left Card */}
          <Reveal>
            <TiltCard>
              <GlassCard className="p-10">
                <div className="flex items-center gap-5">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 text-3xl font-bold text-white shadow-lg shadow-sky-500/30">
                    M
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-white">
                      Mukund Madhav
                    </h3>

                    <p className="text-slate-400">
                      React Frontend Developer
                    </p>
                  </div>
                </div>

                <p className="mt-8 leading-8 text-slate-400">
                  I enjoy transforming ideas into polished digital
                  products. My goal is to build responsive, scalable and
                  modern web applications while continuously learning new
                  technologies.
                </p>

                <div className="mt-10 grid grid-cols-3 gap-5">
                  {stats.map((item) => (
                    <GlassCard
                      key={item.label}
                      hover={false}
                      className="p-5 text-center"
                    >
                      <h4 className="text-3xl font-bold text-sky-400">
                        {item.value}
                      </h4>

                      <p className="mt-2 text-sm text-slate-400">
                        {item.label}
                      </p>
                    </GlassCard>
                  ))}
                </div>
              </GlassCard>
            </TiltCard>
          </Reveal>

          {/* Right Skills */}
          <Reveal delay={0.2}>
            <div className="grid grid-cols-2 gap-6">
              {skills.map((skill) => (
                <TiltCard key={skill.name}>
                  <GlassCard className="group flex h-full flex-col items-center p-8 text-center">
                    <div className="text-5xl text-sky-400 transition duration-300 group-hover:scale-110">
                      {skill.icon}
                    </div>

                    <h3 className="mt-5 text-xl font-semibold text-white">
                      {skill.name}
                    </h3>
                  </GlassCard>
                </TiltCard>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default About;