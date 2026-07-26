import {
  FaGraduationCap,
  FaLaptopCode,
  FaCertificate,
} from "react-icons/fa";

import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import GlassCard from "../ui/GlassCard";
import Reveal from "../animations/Reveal";

const timeline = [
  {
    icon: <FaGraduationCap />,
    title: "Bachelor of Technology",
    subtitle: "Electronics & Communication Engineering",
    year: "2020 - 2024",
    description:
      "Completed B.Tech while building a strong foundation in programming, problem solving, and modern web development.",
  },
  {
    icon: <FaLaptopCode />,
    title: "Frontend Developer",
    subtitle: "React Projects",
    year: "2024 - Present",
    description:
      "Developed modern React applications including an AML Dashboard, AI SaaS Dashboard and a premium Portfolio using React, Tailwind CSS, Vite and Framer Motion.",
  },
  {
    icon: <FaCertificate />,
    title: "Continuous Learning",
    subtitle: "Frontend Engineering",
    year: "Present",
    description:
      "Continuously improving skills in React, JavaScript, performance optimization, animations, accessibility and scalable frontend architecture.",
  },
];

function Experience() {
  return (
    <section
      id="experience"
      className="bg-[#030712] py-32"
    >
      <Container>
        <Reveal>
          <SectionHeading
            subtitle="Journey"
            title="Education & Experience"
          />
        </Reveal>

        <div className="relative mx-auto mt-20 max-w-5xl">
          {/* Timeline */}
          <div className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-sky-500 via-sky-400/40 to-transparent" />

          {timeline.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 0.15}
            >
              <div className="relative mb-12 flex gap-8">
                {/* Timeline Icon */}
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-sky-400/30 bg-gradient-to-br from-sky-500 to-cyan-500 text-xl text-white shadow-lg shadow-sky-500/30">
                  {item.icon}

                  {/* Glow */}
                  <div className="absolute h-full w-full rounded-full bg-sky-500/30 blur-xl" />
                </div>

                {/* Card */}
                <GlassCard className="flex-1 p-8">
                  <span className="inline-block rounded-full bg-sky-500/10 px-4 py-1 text-sm font-medium text-sky-300">
                    {item.year}
                  </span>

                  <h3 className="mt-5 text-2xl font-bold text-white">
                    {item.title}
                  </h3>

                  <h4 className="mt-2 text-lg text-slate-300">
                    {item.subtitle}
                  </h4>

                  <p className="mt-5 leading-8 text-slate-400">
                    {item.description}
                  </p>
                </GlassCard>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Experience;