import { motion } from "framer-motion";

import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";

import ProjectCard from "./ProjectCard";

import projects from "../../data/projects";

function Projects() {
  return (
    <section
      id="projects"
      className="py-32 bg-[#030712]"
    >
      <Container>
        <SectionHeading
          subtitle="Portfolio"
          title="Featured Projects"
        />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 grid gap-10 lg:grid-cols-2"
        >
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

export default Projects;