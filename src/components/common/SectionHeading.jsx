import { motion } from "framer-motion";

function SectionHeading({
  title,
  subtitle,
  align = "center",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: .6 }}
      className={`mb-16 ${
        align === "center" ? "text-center" : "text-left"
      }`}
    >
      <span className="inline-block rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-400">
        {subtitle}
      </span>

      <h2 className="mt-6 text-4xl font-black tracking-tight text-white md:text-5xl">
        {title}
      </h2>
    </motion.div>
  );
}

export default SectionHeading;