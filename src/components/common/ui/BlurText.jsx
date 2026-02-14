import { motion } from "framer-motion";

export default function BlurText({
  text,
  delay = 100,
  animateBy = "letters",
  direction = "top",
  className = "",
}) {
  const items = animateBy === "words" ? text.split(" ") : text.split("");

  const variants = {
    hidden: {
      opacity: 0,
      filter: "blur(8px)",
      y: direction === "top" ? 10 : direction === "bottom" ? -10 : 0,
      x: direction === "left" ? 10 : direction === "right" ? -10 : 0,
    },
    visible: (i) => ({
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      x: 0,
      transition: {
        delay: i * (delay / 1000),
        duration: 0.4,
      },
    }),
  };

  return (
    <span className={`inline-flex gap-1 ${className}`}>
      {items.map((item, i) => (
        <motion.span
          key={i}
          custom={i}
          initial="hidden"
          animate="visible"
          variants={variants}
          className="inline-block cursor-pointer hover:text-indigo-500 transition-colors"
        >
          {item === " " ? "\u00A0" : item}
        </motion.span>
      ))}
    </span>
  );
}
