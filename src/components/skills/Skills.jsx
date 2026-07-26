import { motion } from "framer-motion";
import {
  FaReact,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaNodeJs,
} from "react-icons/fa";
import { SiTailwindcss, SiVite } from "react-icons/si";

import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import GlassCard from "../ui/GlassCard";
import TiltCard from "../ui/TiltCard";
import Reveal from "../animations/Reveal";

const skills = [
  {
    name: "React",
    icon: <FaReact size={42} />,
    color: "text-cyan-400",
  },
  {
    name: "JavaScript",
    icon: <FaJs size={42} />,
    color: "text-yellow-400",
  },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss size={42} />,
    color: "text-sky-400",
  },
  {
    name: "HTML5",
    icon: <FaHtml5 size={42} />,
    color: "text-orange-500",
  },
  {
    name: "CSS3",
    icon: <FaCss3Alt size={42} />,
    color: "text-blue-500",
  },
  {
    name: "Node.js",
    icon: <FaNodeJs size={42} />,
    color: "text-green-500",
  },
  {
    name: "Git",
    icon: <FaGitAlt size={42} />,
    color: "text-red-500",
  },
  {
    name: "GitHub",
    icon: <FaGithub size={42} />,
    color: "text-white",
  },
  {
    name: "Vite",
    icon: <SiVite size={42} />,
    color: "text-violet-400",
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="bg-[#030712] py-32"
    >
      <Container>
        <Reveal>
          <SectionHeading
            subtitle="My Skills"
            title="Technologies I Work With"
          />
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, index) => (
            <Reveal
              key={skill.name}
              delay={index * 0.08}
            >
              <TiltCard>
                <GlassCard className="group h-full p-8">
                  <motion.div
                    whileHover={{
                      rotate: 10,
                      scale: 1.2,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                    }}
                    className={`${skill.color} inline-flex`}
                  >
                    {skill.icon}
                  </motion.div>

                  <h3 className="mt-6 text-2xl font-bold text-white transition duration-300 group-hover:text-sky-300">
                    {skill.name}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-400">
                    Building modern, responsive and scalable web applications
                    using {skill.name}.
                  </p>

                  {/* Progress Bar */}
                  <div className="mt-6 h-1 overflow-hidden rounded-full bg-slate-800">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "90%" }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1,
                        delay: index * 0.08,
                      }}
                      className="h-full rounded-full bg-gradient-to-r from-sky-400 to-cyan-400"
                    />
                  </div>
                </GlassCard>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Skills;