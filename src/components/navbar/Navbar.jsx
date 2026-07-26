import { useEffect, useState } from "react";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-slate-950/80 backdrop-blur-xl shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Logo */}

        <a
          href="#home"
          className="text-3xl font-black tracking-tight text-white"
        >
          Mukund
          <span className="text-sky-400">.</span>
        </a>

        {/* Desktop Menu */}

        <nav className="hidden items-center gap-10 md:flex">
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="relative font-medium text-slate-300 transition duration-300 hover:text-white"
            >
              {item.name}

              <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-sky-400 transition-all duration-300 hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* Hire Button */}

        <a
          href="#contact"
          className="hidden rounded-full bg-gradient-to-r from-sky-500 to-cyan-500 px-6 py-3 font-semibold text-white shadow-lg shadow-sky-500/30 transition duration-300 hover:scale-105 md:block"
        >
          Hire Me
        </a>

        {/* Mobile */}

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-3xl text-white md:hidden"
        >
          {menuOpen ? <HiX /> : <HiOutlineMenuAlt3 />}
        </button>
      </div>

      {/* Mobile Menu */}

      {menuOpen && (
        <div className="border-t border-white/10 bg-slate-950/95 backdrop-blur-xl md:hidden">
          <div className="flex flex-col p-6">
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-4 text-slate-300 transition hover:text-white"
              >
                {item.name}
              </a>
            ))}

            <a
              href="#contact"
              className="mt-4 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 px-6 py-3 text-center font-semibold text-white"
            >
              Hire Me
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;