import { motion } from "framer-motion";

export default function ShinyText({
  text,
  speed = 2,
  color = "#9ca3af",
  shineColor = "#ffffff",
}) {
  return (
    <motion.span
      className="relative inline-block font-medium"
      style={{
        background: `linear-gradient(120deg, ${color} 30%, ${shineColor} 50%, ${color} 70%)`,
        backgroundSize: "200% auto",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}
      animate={{ backgroundPosition: ["0% center", "200% center"] }}
      transition={{ repeat: Infinity, duration: speed, ease: "linear" }}
    >
      {text}
    </motion.span>
  );
}
