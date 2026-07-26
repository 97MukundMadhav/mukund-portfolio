import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

function HeroSocial() {
  const links = [
    {
      icon: <FaGithub />,
      href: "https://github.com/97MukundMadhav/java",
      label: "GitHub",
    },
    {
      icon: <FaLinkedinIn />,
      href: "https://www.linkedin.com/in/mukund-madhav-1a060b297/",
      label: "LinkedIn",
    },
    {
      icon: <HiOutlineMail />,
      href: "mukundmadhav061@gmail.com",
      label: "Email",
    },
  ];

  return (
    <div className="mt-12 flex items-center gap-4">
      {links.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target="_blank"
          rel="noreferrer"
          aria-label={item.label}
          className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-300 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-sky-400 hover:text-sky-400"
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
}

export default HeroSocial;