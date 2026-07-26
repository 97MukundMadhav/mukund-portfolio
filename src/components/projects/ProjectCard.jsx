import { FaGithub, FaArrowRight } from "react-icons/fa";

import GlassCard from "../ui/GlassCard";
import MagneticButton from "../ui/MagneticButton";
import TiltCard from "../ui/TiltCard";

function ProjectCard({ project }) {
  return (
    <TiltCard>
      <GlassCard className="group overflow-hidden">
        {/* Browser Header */}
        <div className="flex items-center gap-2 border-b border-white/10 bg-slate-950/90 px-5 py-3">
          <span className="h-3 w-3 rounded-full bg-red-500"></span>
          <span className="h-3 w-3 rounded-full bg-yellow-500"></span>
          <span className="h-3 w-3 rounded-full bg-green-500"></span>

          <div className="ml-4 h-8 flex-1 rounded-lg bg-slate-800"></div>
        </div>

        {/* Image */}
        <div className="relative overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/20 to-transparent opacity-80"></div>

          {/* Category Badge */}
          <span className="absolute left-5 top-5 rounded-full border border-sky-400/20 bg-slate-900/80 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-sky-300 backdrop-blur-xl">
            {project.category}
          </span>
        </div>

        {/* Content */}
        <div className="p-8">
          <h3 className="text-2xl font-bold text-white transition duration-300 group-hover:text-sky-300">
            {project.title}
          </h3>

          <p className="mt-4 leading-7 text-slate-400">
            {project.description}
          </p>

          {/* Tech Stack */}
          <div className="mt-6 flex flex-wrap gap-3">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-sky-500/20 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300 transition duration-300 hover:border-sky-400 hover:bg-sky-500/20 hover:text-white"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <MagneticButton
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 border border-white/10 bg-slate-800 px-5 py-3 font-medium text-white hover:border-sky-400/30 hover:bg-slate-700"
            >
              <FaGithub />
              GitHub
            </MagneticButton>

            <MagneticButton
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 bg-gradient-to-r from-sky-500 to-cyan-500 px-5 py-3 font-medium text-white shadow-lg shadow-sky-500/30 hover:shadow-sky-500/50"
            >
              Live Demo
              <FaArrowRight />
            </MagneticButton>
          </div>
        </div>
      </GlassCard>
    </TiltCard>
  );
}

export default ProjectCard;