import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#030712]">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Logo */}
          <div>
            <h2 className="text-3xl font-bold text-white">
              Mukund<span className="text-sky-400">.</span>
            </h2>

            <p className="mt-5 max-w-sm leading-7 text-slate-400">
              Frontend Developer passionate about building modern,
              responsive and high-performance web applications with
              React and Tailwind CSS.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-white">
              Quick Links
            </h3>

            <div className="mt-5 flex flex-col gap-3">
              <Link to="/" className="text-slate-400 hover:text-sky-400">
                Home
              </Link>

              <Link to="/about" className="text-slate-400 hover:text-sky-400">
                About
              </Link>

              <Link
                to="/projects"
                className="text-slate-400 hover:text-sky-400"
              >
                Projects
              </Link>

              <Link
                to="/resume"
                className="text-slate-400 hover:text-sky-400"
              >
                Resume
              </Link>

              <a href="#contact" className="text-slate-400 hover:text-sky-400">
                Contact
              </a>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-xl font-semibold text-white">
              Connect
            </h3>

            <div className="mt-5 flex gap-5">
              <a
                href="https://github.com/97MukundMadhav/java"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-white/5 p-4 text-white transition hover:bg-sky-500"
              >
                <FaGithub size={20} />
              </a>

              <a
                href="https://www.linkedin.com/in/mukund-madhav-1a060b297/"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-white/5 p-4 text-white transition hover:bg-sky-500"
              >
                <FaLinkedin size={20} />
              </a>

              <a
                href="mailto:mukundmadhav061@gmail.com"
                className="rounded-full bg-white/5 p-4 text-white transition hover:bg-sky-500"
              >
                <FaEnvelope size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-slate-500">
            © {year} Mukund Madhav. All Rights Reserved.
          </p>

          <p className="flex items-center gap-2 text-slate-500">
            Made with <FaHeart className="text-red-500" /> using React &
            Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;