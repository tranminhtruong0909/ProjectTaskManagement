import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function SplitText({
  text,
  className = "",
  delay = 50,
  duration = 1,
  ease = "easeOut",
  splitType = "chars",
  from = { opacity: 0, y: 20 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = "-100px",
  textAlign = "left",
  onLetterAnimationComplete,
  showCallback = false,
}) {
  const items = splitType === "words" ? text.split(" ") : text.split("");
  const ref = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (hasAnimated) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasAnimated(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <span
      ref={ref}
      className={`inline-block ${className}`}
      style={{ textAlign }}
    >
      {items.map((char, i) => (
        <motion.span
          key={i}
          initial={from}
          animate={hasAnimated ? to : from}
          transition={{
            delay: (delay / 1000) * i,
            duration,
            ease,
          }}
          onAnimationComplete={() => {
            if (showCallback && i === items.length - 1) {
              onLetterAnimationComplete?.();
            }
          }}
          className="inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}
