import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi2";

import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";

function AboutPreview() {
  return (
    <section id="about" className="relative py-32 bg-[#030712]">
      <Container>
        <SectionHeading
          subtitle="About Me"
          title="Building Modern Web Experiences"
        />

        <div className="mt-20 grid items-center gap-16 lg:grid-cols-2">
          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
              <div className="flex items-center gap-5">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-blue-600 text-4xl font-bold text-white">
                  M
                </div>

                <div>
                  <h3 className="text-3xl font-bold text-white">
                    Mukund Madhav
                  </h3>

                  <p className="mt-2 text-slate-400">
                    Frontend Developer
                  </p>
                </div>
              </div>

              <p className="mt-8 leading-8 text-slate-400">
                I build responsive, modern and interactive web
                applications using React, JavaScript and Tailwind CSS.
                My goal is to create clean UI, smooth user experience,
                and reusable components that scale.
              </p>

              <div className="mt-10 grid grid-cols-3 gap-5">
                <div>
                  <h4 className="text-3xl font-bold text-sky-400">3+</h4>
                  <p className="text-slate-500">Projects</p>
                </div>

                <div>
                  <h4 className="text-3xl font-bold text-sky-400">React</h4>
                  <p className="text-slate-500">Frontend</p>
                </div>

                <div>
                  <h4 className="text-3xl font-bold text-sky-400">100%</h4>
                  <p className="text-slate-500">Responsive</p>
                </div>
              </div>

              <Link
                to="/about"
                className="mt-10 inline-flex items-center gap-2 rounded-xl bg-sky-500 px-6 py-3 font-semibold text-white transition hover:bg-sky-600"
              >
                Read More
                <HiArrowRight />
              </Link>
            </div>
          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-5"
          >
            {[
              "React",
              "JavaScript",
              "Tailwind CSS",
              "HTML5",
              "CSS3",
              "Git",
            ].map((skill) => (
              <div
                key={skill}
                className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-sky-400"
              >
                <h3 className="text-xl font-semibold text-white">
                  {skill}
                </h3>
              </div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default AboutPreview;