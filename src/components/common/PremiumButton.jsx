import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi2";

function PremiumButton({
  children,
  variant = "primary",
}) {
  const primary =
    "group relative overflow-hidden rounded-2xl bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 px-8 py-4 font-semibold text-white";

  const secondary =
    "group rounded-2xl border border-white/10 bg-white/5 px-8 py-4 font-semibold text-white backdrop-blur-xl";

  return (
    <motion.button
      whileHover={{
        y: -4,
        scale: 1.02,
      }}
      whileTap={{
        scale: 0.98,
      }}
      className={variant === "primary" ? primary : secondary}
    >
      <span className="flex items-center gap-3">
        {children}

        <HiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </motion.button>
  );
}

export default PremiumButton;