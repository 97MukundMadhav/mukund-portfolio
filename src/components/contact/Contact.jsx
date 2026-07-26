import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";

function Contact() {
  return (
    <section
      id="contact"
      className="relative bg-[#030712] py-32"
    >
      <Container>
        <SectionHeading
          subtitle="Get In Touch"
          title="Let's Build Something Great Together"
        />

        <div className="mt-20 grid gap-12 lg:grid-cols-2">
          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-4xl font-bold text-white">
              Contact Information
            </h3>

            <p className="mt-6 leading-8 text-slate-400">
              I'm currently looking for Frontend Developer and
              React Developer opportunities. Feel free to
              connect with me.
            </p>

            <div className="mt-10 space-y-6">
              <a
                href="mailto:mukundmadhav061@gmail.com"
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-sky-500"
              >
                <FaEnvelope className="text-2xl text-sky-400" />

                <div>
                  <h4 className="font-semibold text-white">
                    Email
                  </h4>

                  <p className="text-slate-400">
                    mukundmadhav061@gmail.com
                  </p>
                </div>
              </a>

              <a
                href="https://github.com/97MukundMadhav/java"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-sky-500"
              >
                <FaGithub className="text-2xl text-white" />

                <div>
                  <h4 className="font-semibold text-white">
                    GitHub
                  </h4>

                  <p className="text-slate-400">
                    github.com/97MukundMadhav/java
                  </p>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/mukund-madhav-1a060b297/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-sky-500"
              >
                <FaLinkedin className="text-2xl text-sky-500" />

                <div>
                  <h4 className="font-semibold text-white">
                    LinkedIn
                  </h4>

                  <p className="text-slate-400">
                    Mukund Madhav
                  </p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right */}

          <motion.form
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >
            <input
              type="text"
              placeholder="Your Name"
              className="w-full rounded-xl border border-white/10 bg-transparent px-5 py-4 text-white outline-none focus:border-sky-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full rounded-xl border border-white/10 bg-transparent px-5 py-4 text-white outline-none focus:border-sky-500"
            />

            <textarea
              rows="6"
              placeholder="Your Message"
              className="w-full rounded-xl border border-white/10 bg-transparent px-5 py-4 text-white outline-none focus:border-sky-500"
            />

            <button
              className="w-full rounded-xl bg-sky-500 py-4 font-semibold text-white transition hover:bg-sky-600"
            >
              Send Message
            </button>
          </motion.form>
        </div>
      </Container>
    </section>
  );
}

export default Contact;